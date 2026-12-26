import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { cache } from "react";
import { unstable_cache } from "next/cache";
import { CONSOLIDATED_PAGES } from "./data/consolidatedPages";
import { BLOB_TAG, POSTS_PREFIX, dateFromPath, isBlobConfigured, mapLimit, slugFromPath, vercelBlobOps, type BlobEntry } from "./blog-blob";

const POSTS_DIR = path.join(process.cwd(), "content/blog");

export const CATEGORY_NAMES: Record<string, string> = {
  seo: "SEO対策",
  meo: "MEO対策",
  aio: "AIO対策",
  "web-design": "Web制作",
  sns: "SNS運用",
  ai: "AI活用",
};

export interface BlogPostMeta {
  slug: string;
  title: string;
  description: string;
  date: string;
  /** 本文を書き直した日（同じテーマの記事を1本にまとめたときなど）。無ければ公開日のまま */
  updated?: string;
  category: string;
  tags: string[];
}

/** 一覧の並び・サイトマップ・構造化データで使う「最終更新日」 */
export function lastUpdated(post: BlogPostMeta): string {
  return post.updated || post.date;
}

export interface BlogPost extends BlogPostMeta {
  content: string;
}

/** 記事と並び順の鍵（content/blog のファイル名「YYYY-MM-DD-<slug>.md」。Blob の記事も同じ形の名前で並べる） */
type Entry = { post: BlogPost; sortKey: string };

/**
 * 記事のファイル（前付けつき Markdown）を読む。content/blog の記事と Vercel Blob の記事で同じ読み方。
 * fileSlug は前付けに slug が無いときの代わり（ファイル名から日付を外したもの）
 */
export function parsePostFile(raw: string, fileSlug: string): BlogPost {
  const { data, content } = matter(raw);
  return {
    slug: (data.slug as string) || fileSlug,
    title: (data.title as string) || "",
    description: (data.description as string) || "",
    date: (data.date as string) || "",
    updated: (data.updated as string) || undefined,
    category: (data.category as string) || "",
    tags: (data.tags as string[]) || [],
    content,
  };
}

/**
 * content/blog の記事。フォルダは定数の POSTS_DIR のまま読む（引数にすると、Next.js 16.4 の Turbopack が
 * 「Dynamic filesystem access」としてプロジェクト全体を関数に同梱する：2026-12-07 に 8.67 MB → 48.51 MB になった）
 */
function readGitEntries(): Entry[] {
  if (!fs.existsSync(POSTS_DIR)) return [];
  const entries: Entry[] = [];
  for (const file of fs.readdirSync(POSTS_DIR).filter((f) => f.endsWith(".md"))) {
    try {
      const raw = fs.readFileSync(path.join(POSTS_DIR, file), "utf-8");
      const fileSlug = file.replace(/\.md$/, "").replace(/^\d{4}-\d{2}-\d{2}-/, "");
      entries.push({ post: parsePostFile(raw, fileSlug), sortKey: file });
    } catch {
      // skip malformed files
    }
  }
  return entries;
}

/** content/blog の記事（12/5 までの記事。毎日の自動投稿の重複チェックでも使う） */
export function readLocalPosts(): BlogPost[] {
  return readGitEntries().map((e) => e.post);
}

async function readBlobEntries(entries: BlobEntry[], read: (e: BlobEntry) => Promise<string | null>): Promise<Entry[]> {
  const files = entries.filter((e) => e.pathname.startsWith(POSTS_PREFIX) && e.pathname.endsWith(".md"));
  const texts = await mapLimit(files, 8, read);
  const out: Entry[] = [];
  files.forEach((e, k) => {
    const raw = texts[k];
    if (raw === null) return; // 一覧と読み出しの間に消された
    try {
      const slug = slugFromPath(e.pathname);
      out.push({ post: parsePostFile(raw, slug), sortKey: `${dateFromPath(e.pathname)}-${slug}.md` });
    } catch (err) {
      // 読めない記事は、その1本だけ外して記録に残す（一覧全体は止めない）
      console.error(`[blog] Blob の記事を読めませんでした（${e.pathname}）`, err);
    }
  });
  return out;
}

/** Vercel Blob の記事を読む（自動投稿の重複チェック・試験から。ページは下の allEntries を通す） */
export async function readBlobPosts(entries: BlobEntry[], read: (e: BlobEntry) => Promise<string | null>): Promise<BlogPost[]> {
  return (await readBlobEntries(entries, read)).map((e) => e.post);
}

/**
 * Vercel Blob の記事（2026-12-07 から）。Next.js のキャッシュで包む：
 * - 一覧（list）はタグ BLOB_TAG・1時間。Cron が公開したら revalidateTag(BLOB_TAG) ですぐ捨てる（app/api/cron/daily-post）
 * - 本文は pathname と ETag を鍵に持ちつづける（記事は上書きしない。変われば ETag が変わる＝別の鍵）
 */
const cachedBlobList = unstable_cache(async (): Promise<BlobEntry[]> => vercelBlobOps().list(POSTS_PREFIX), ["cypress-blob-list-v1"], {
  tags: [BLOB_TAG],
  revalidate: 3600,
});
const cachedBlobText = unstable_cache(async (pathname: string, etag: string): Promise<string | null> => {
  void etag; // 鍵にだけ使う
  return vercelBlobOps().read(pathname);
}, ["cypress-blob-text-v1"]);

async function blobEntries(): Promise<Entry[]> {
  if (!isBlobConfigured()) return [];
  try {
    return await readBlobEntries(await cachedBlobList(), (e) => cachedBlobText(e.pathname, e.etag));
  } catch (e) {
    // Next.js の外（tsx のスクリプト）では unstable_cache が使えない → そのまま読む
    if (String(e).includes("incrementalCache missing")) {
      const ops = vercelBlobOps();
      return readBlobEntries(await ops.list(POSTS_PREFIX), (x) => ops.read(x.pathname));
    }
    // 読めないときは投げる：実行時は ISR が前のページを出しつづけ、ビルド時は公開が止まる（前の本番がそのまま）。
    // 「記事が消えた一覧」を作って配らないため
    console.error("[blog] Vercel Blob の記事を読めませんでした", e);
    throw e;
  }
}

/**
 * 記事の読み出し口（ブログの一覧・カテゴリ・記事・トップの新着・sitemap.xml・llms.txt はここだけを使う）。
 * content/blog（12/5 までの記事）＋ Vercel Blob（12/7 からの毎日の自動投稿）。同じ slug は content/blog を優先
 * （Blob の記事を content/blog に移したときに二重にならないように）。1回の描画の中では1回だけ読む（react の cache）。
 * 固定ページへまとめた記事（lib/data/consolidatedPages.ts）は出さない。ファイルは残してあり、題材の重複チェック（readLocalPosts）には使う
 */
const allEntries = cache(async (): Promise<Entry[]> => {
  const git = readGitEntries();
  const gitSlugs = new Set(git.map((e) => e.post.slug));
  const blob = (await blobEntries()).filter((e) => !gitSlugs.has(e.post.slug));
  return [...git, ...blob].filter((e) => !CONSOLIDATED_PAGES[`/blog/${e.post.slug}`]);
});

function toMeta(post: BlogPost): BlogPostMeta {
  return {
    slug: post.slug,
    title: post.title,
    description: post.description,
    date: post.date,
    updated: post.updated,
    category: post.category,
    tags: post.tags,
  };
}

export async function getAllPosts(): Promise<BlogPostMeta[]> {
  // ファイル名の新しい順に並べてから、最終更新日の新しい順に並べ直す（同じ日はファイル名の新しい順のまま）
  const posts = (await allEntries())
    .filter((e) => e.post.slug && e.post.title)
    .sort((a, b) => (a.sortKey < b.sortKey ? 1 : a.sortKey > b.sortKey ? -1 : 0))
    .map((e) => toMeta(e.post));

  return posts.sort(
    (a, b) => new Date(lastUpdated(b)).getTime() - new Date(lastUpdated(a)).getTime()
  );
}

export async function getAllSlugs(): Promise<string[]> {
  return (await getAllPosts()).map((p) => p.slug);
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  return (await allEntries()).find((e) => e.post.slug === slug)?.post ?? null;
}

export async function getPostsByCategory(category: string): Promise<BlogPostMeta[]> {
  return (await getAllPosts()).filter((p) => p.category === category);
}

export async function getCategories(): Promise<{
  slug: string;
  name: string;
  count: number;
}[]> {
  const posts = await getAllPosts();
  const counts: Record<string, number> = {};

  for (const post of posts) {
    if (post.category) {
      counts[post.category] = (counts[post.category] || 0) + 1;
    }
  }

  return Object.entries(counts)
    .map(([slug, count]) => ({
      slug,
      name: CATEGORY_NAMES[slug] || slug,
      count,
    }))
    .sort((a, b) => b.count - a.count);
}

export async function getRecentPosts(n = 5, excludeSlug?: string): Promise<BlogPostMeta[]> {
  return (await getAllPosts())
    .filter((p) => p.slug !== excludeSlug)
    .slice(0, n);
}

export function formatDate(dateStr: string): string {
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return dateStr;
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, "0")}.${String(d.getDate()).padStart(2, "0")}`;
}
