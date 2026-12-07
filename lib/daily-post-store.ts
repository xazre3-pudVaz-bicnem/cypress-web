import { randomUUID } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { parsePostFile } from "./blog";
import { POSTS_PREFIX, lockPath, postPath, slugFromPath, vercelBlobOps, type BlobOps } from "./blog-blob";
import type { ExistingPost, LockResult, PostStore } from "./daily-post";

/**
 * 毎日の記事の保存先（lib/daily-post.ts の runDailyPost が使う）。
 * - BlobStore：Vercel Blob（**2026-12-07 から本番**。Vercel Cron が書く。置き方は lib/blog-blob.ts）
 * - FileStore：content/blog に Markdown を書く（12/5 までの本番。GitHub Actions が書いて main へ push → Vercel が公開。
 *   GitHub のアカウントの制限で止まった。.github/workflows/daily-blog.yml を legacy=yes で手で動かしたときだけ使う）
 */

const POSTS_DIR = path.join(process.cwd(), "content/blog");
// 同じテーマの重複としてまとめた記事の退避先（next.config.ts が元の記事へ転送する）。新しい記事の重複チェックにも使う
const ARCHIVE_DIR = path.join(process.cwd(), "content/blog-archive");

/** フォルダの記事の slug・タイトル・カテゴリ（読めないファイルも、ファイル名の slug で数える） */
function existingInDir(dir: string): ExistingPost[] {
  const posts: ExistingPost[] = [];
  if (!fs.existsSync(dir)) return posts;
  for (const f of fs.readdirSync(dir).filter((f) => f.endsWith(".md"))) {
    const fallbackSlug = f.replace(/\.md$/, "").replace(/^\d{4}-\d{2}-\d{2}-/, "");
    try {
      const { data } = matter(fs.readFileSync(path.join(dir, f), "utf-8"));
      posts.push({
        slug: (data.slug as string) || fallbackSlug,
        title: (data.title as string) || "",
        category: (data.category as string) || "",
      });
    } catch {
      posts.push({ slug: fallbackSlug, title: "", category: "" });
    }
  }
  return posts;
}

/**
 * content/blog に書く（GitHub の方式。予備）。
 * その日（日本時間）の記事（ファイル名が「YYYY-MM-DD-」で始まる）がすでにあれば書かない。dir・archiveDir は試験用
 */
export class FileStore implements PostStore {
  kind = "file" as const;
  constructor(
    readonly dir = POSTS_DIR,
    readonly archiveDir = ARCHIVE_DIR,
  ) {}

  /** その日の記事（あれば slug と題名） */
  todaysPost(today: string): { slug: string; title: string } | null {
    if (!fs.existsSync(this.dir)) return null;
    const file = fs.readdirSync(this.dir).find((f) => f.startsWith(`${today}-`) && f.endsWith(".md"));
    if (!file) return null;
    const fileSlug = file.replace(/\.md$/, "").slice(today.length + 1);
    try {
      const post = parsePostFile(fs.readFileSync(path.join(this.dir, file), "utf-8"), fileSlug);
      return { slug: post.slug, title: post.title };
    } catch {
      return { slug: fileSlug, title: "" };
    }
  }

  async acquireLock(today: string): Promise<LockResult> {
    const done = this.todaysPost(today);
    if (done) return { ok: false, reason: `今日の記事は公開済みです（${done.slug}）` };
    return { ok: true, ref: "file" };
  }

  async listExisting(): Promise<ExistingPost[]> {
    return [...existingInDir(this.dir), ...existingInDir(this.archiveDir)];
  }

  async save(_ref: string, today: string, slug: string, file: string) {
    fs.mkdirSync(this.dir, { recursive: true });
    const filepath = path.join(this.dir, `${today}-${slug}.md`);
    if (fs.existsSync(filepath)) throw new Error(`同じ名前の記事がすでにあります（${filepath}）`);
    fs.writeFileSync(filepath, file, "utf-8");
    return { slug, location: filepath };
  }

  async release() {
    // ファイルの方式に鍵は無い（GitHub Actions は1日1回だけ動く）
  }
}

/** 鍵がこれより古ければ、止まった実行の残りとみなす（関数の上限 maxDuration 800 秒より長く） */
export const LOCK_STALE_MS = 15 * 60 * 1000;

/**
 * Vercel Blob に書く（**2026-12-07 から本番**。Vercel Cron → app/api/cron/daily-post/route.ts → runDailyPost → ここ）。
 * 二重投稿の防止（Vercel Cron は「同じ回を2回呼ぶことがある」「失敗しても再試行しない」と公式の説明にある）：
 *   1. その日（日本時間）の記事が Blob か content/blog にあれば、何もしない
 *   2. その日の鍵（blog/locks/<日付>.json）を「無いときだけ作る」。あれば、15分以内は実行中として何もしない。
 *      15分より古い鍵（関数の上限で止まった実行の残り）は、ETag が同じときだけ書き換えて引き継ぐ（2つが同時に引き継がない）
 *   3. 鍵を取ったあとと、保存の直前に、もう一度その日の記事を探す。記事は「無いときだけ作る」（上書きしない）
 * 終わったら（公開・失敗のどちらでも）鍵を消す → 予備の回がすぐやり直せる。
 */
export class BlobStore implements PostStore {
  kind = "blob" as const;
  private readonly runId = randomUUID();
  private readonly files: FileStore;
  /** ops・localDir・archiveDir は試験用（既定は本物の Vercel Blob と content/blog・content/blog-archive） */
  constructor(
    private readonly ops: BlobOps = vercelBlobOps(),
    localDir?: string,
    archiveDir?: string,
  ) {
    this.files = new FileStore(localDir, archiveDir);
  }

  /** その日の記事（Blob → content/blog の順に探す）。公開の確認と二重投稿の防止に使う */
  async todaysPost(today: string): Promise<{ slug: string; title: string; source: "blob" | "local" } | null> {
    const entries = (await this.ops.list(`${POSTS_PREFIX}${today}/`)).filter((e) => e.pathname.endsWith(".md"));
    for (const e of entries) {
      const raw = await this.ops.read(e.pathname);
      let title = "";
      let slug = slugFromPath(e.pathname);
      try {
        if (raw) ({ title, slug } = parsePostFile(raw, slug));
      } catch {
        // 読めない記事でも「その日の記事がある」には数える（二重投稿にしない）
      }
      return { slug, title, source: "blob" };
    }
    const local = this.files.todaysPost(today);
    return local ? { ...local, source: "local" } : null;
  }

  async acquireLock(today: string): Promise<LockResult> {
    const done = await this.todaysPost(today);
    if (done) return { ok: false, reason: `今日の記事は公開済みです（${done.slug}）` };
    const lock = await this.takeLock(today);
    if (!lock.ok) return lock;
    // 鍵を取る間に、ほかの実行が公開を終えて鍵を消していた場合
    const again = await this.todaysPost(today);
    if (again) {
      await this.release(lock.ref);
      return { ok: false, reason: `今日の記事は公開済みです（${again.slug}）` };
    }
    return lock;
  }

  private async takeLock(today: string): Promise<LockResult> {
    const p = lockPath(today);
    const body = JSON.stringify({ runId: this.runId, startedAt: new Date().toISOString() });
    if ((await this.ops.create(p, body, "application/json")) === "created") return { ok: true, ref: p };
    const held = await this.ops.head(p);
    if (!held) {
      // ちょうど前の実行が終わって消した
      if ((await this.ops.create(p, body, "application/json")) === "created") return { ok: true, ref: p };
      return { ok: false, reason: "同じ時刻に別の実行が始まったため、こちらは止めました" };
    }
    if (Date.now() - Date.parse(held.uploadedAt) < LOCK_STALE_MS) {
      // 自分が置いた鍵が、送り直しで「すでにある」と返った場合は、自分の鍵
      const raw = await this.ops.read(p, { fresh: true }).catch(() => null);
      if (raw?.includes(this.runId)) return { ok: true, ref: p };
      return { ok: false, reason: "今日の記事を書く実行が、ほかで動いています" };
    }
    if ((await this.ops.replace(p, body, "application/json", held.etag)) === "replaced") return { ok: true, ref: p };
    return { ok: false, reason: "同じ時刻に別の実行が始まったため、こちらは止めました" };
  }

  /** 既存の記事：content/blog・content/blog-archive（Git）＋ Blob の記事 */
  async listExisting(): Promise<ExistingPost[]> {
    const fromGit = await this.files.listExisting();
    if (fromGit.length === 0) {
      // content/blog が関数に同梱されていない（next.config.ts の outputFileTracingIncludes）と、書いたテーマをまた選んでしまう
      throw new Error("content/blog の記事を読めませんでした。重複記事を作らないよう、今日は投稿しません");
    }
    const seen = new Set(fromGit.map((p) => p.slug));
    const fromBlob: ExistingPost[] = [];
    for (const e of (await this.ops.list(POSTS_PREFIX)).filter((x) => x.pathname.endsWith(".md"))) {
      const fileSlug = slugFromPath(e.pathname);
      let post: ExistingPost = { slug: fileSlug, title: "", category: "" };
      try {
        const raw = await this.ops.read(e.pathname);
        if (raw === null) continue; // 一覧と読み出しの間に消された
        const p = parsePostFile(raw, fileSlug);
        post = { slug: p.slug, title: p.title, category: p.category };
      } catch {
        // 読めない記事も、ファイル名の slug で数える（同じテーマを書かない）
      }
      if (!seen.has(post.slug)) fromBlob.push(post);
    }
    return [...fromGit, ...fromBlob];
  }

  async save(ref: string, today: string, slug: string, file: string) {
    try {
      const done = await this.todaysPost(today);
      if (done) throw new Error(`保存の直前に、同じ日の記事が見つかりました（${done.slug}）。ほかの実行が先に公開したため、こちらは保存しません`);
      // サイトと同じ読み方で読み戻せることを確かめてから置く
      const back = parsePostFile(file, slug);
      if (back.slug !== slug || !back.title) throw new Error("記事のファイルをサイトと同じ形で読み戻せませんでした");
      const pathname = postPath(today, slug);
      if ((await this.ops.create(pathname, file, "text/markdown; charset=utf-8")) === "exists") {
        throw new Error(`同じ名前の記事がすでにあります（${pathname}）`);
      }
      return { slug, location: pathname };
    } finally {
      await this.release(ref);
    }
  }

  async release(ref: string) {
    if (!ref.startsWith("blog/locks/")) return;
    await this.ops.remove(ref).catch((e) => console.warn("[blog] 鍵を消せませんでした（15分たつと、次の実行が古い鍵として引き継ぎます）", e));
  }
}
