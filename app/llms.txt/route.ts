import fs from "fs";
import path from "path";
import { getAllPosts, lastUpdated } from "@/lib/blog";

const SITE_URL = "https://www.cypress-all.co.jp";

// ビルドのたびに作り直す。手書きの本文（content/llms.md）の後ろに最新のブログ記事を足すので、
// 日次で記事が増えても AI 向けの案内が古くならない。
// 2026-12-07 から毎日の記事は Vercel Blob に入る（再デプロイなし）→ 1時間ごとと、公開の直後（Cron の描き直しの指示）にも作り直す。
export const dynamic = "force-static";
export const revalidate = 3600;

export async function GET() {
  const base = fs.readFileSync(path.join(process.cwd(), "content/llms.md"), "utf8").trimEnd();
  const posts = (await getAllPosts()).slice(0, 30);
  const blog = [
    "",
    "### ブログ（最新30件・記事の追加に合わせて自動で更新）",
    ...posts.map((p) => `- ${SITE_URL}/blog/${p.slug} — ${p.title}（${lastUpdated(p)}）`),
  ].join("\n");
  return new Response(`${base}\n${blog}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
