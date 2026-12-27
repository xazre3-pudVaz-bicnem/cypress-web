import fs from "fs";
import path from "path";
import { getAllPosts, lastUpdated } from "@/lib/blog";
import { AREA_PAGES } from "@/lib/data/areaGuides";
import { CASES } from "@/lib/data/cases";
import { COLUMN_CATEGORIES } from "@/lib/data/columnCategories";
import { INDUSTRY_GUIDES, MEO_GUIDES } from "@/lib/data/industryGuides";
import { ALL_MEO_GUIDES } from "@/lib/data/meoGuides";
import { OWN_CASES } from "@/lib/data/ownCases";
import { AI_GUIDES, HELP_GUIDES, PROBLEM_GUIDES, SEO_GUIDES, SERVICE_HUBS, SNS_GUIDES, TRAINING_GUIDES, WEB_GUIDES } from "@/lib/data/serviceGuides";

const SITE_URL = "https://www.cypress-all.co.jp";

// 会社とサービスの説明は手書き（content/llms.md）。ページの一覧と最新の記事は、サイトのデータから作る
// → ページをまとめたり足したりしても、AI 向けの案内だけが古いまま残らない。
// 2026-12-07 から毎日の記事は Vercel Blob に入る（再デプロイなし）→ 1時間ごとと、公開の直後（Cron の描き直しの指示）にも作り直す。
export const dynamic = "force-static";
export const revalidate = 3600;

const list = (heading: string, items: { path: string; label: string; note?: string }[]) =>
  [`## ${heading}`, "", ...items.map((i) => `- [${i.label}](${SITE_URL}${i.path})${i.note ? `: ${i.note}` : ""}`), ""].join("\n");

export async function GET() {
  const base = fs.readFileSync(path.join(process.cwd(), "content/llms.md"), "utf8").replace(/\r\n/g, "\n").trimEnd();
  const posts = (await getAllPosts()).slice(0, 30);
  const body = [
    base,
    "",
    list("自分で進めるときの手引き（制作・検索・SNS・AIの活用）", SERVICE_HUBS.filter((g) => g.path !== "/services")),
    list("ホームページの作り方・直し方", WEB_GUIDES),
    list("検索（SEO）の手引き", [...SEO_GUIDES, { path: "/seo/structured-data", label: "構造化データの種類と書き方" }]),
    list("SNSの手引き", SNS_GUIDES),
    list("AI活用の手引き", AI_GUIDES),
    list("研修の計画と題材（サイプレスは、研修会社を紹介する窓口）", TRAINING_GUIDES),
    list("お悩みから探す", PROBLEM_GUIDES),
    list("相談の前後に見るページ", [...HELP_GUIDES, { path: "/faq", label: "よくある質問" }]),
    list("地域ごとの案内（区や市の補助金と、葛飾区の集客）", AREA_PAGES),
    list("Googleマップ（MEO）の手引き", ALL_MEO_GUIDES),
    list("業種ごとの集客と、広告のきまり", [...INDUSTRY_GUIDES.map(({ guide }) => guide), ...MEO_GUIDES]),
    list("制作と集客の事例", [
      ...OWN_CASES.map((c) => ({ path: `/cases/${c.slug}`, label: c.title, note: "自社で運営しているサイト" })),
      ...CASES.map((c) => ({ path: `/cases/${c.slug}`, label: c.title, note: "名前を伏せて載せている、お客様の事例" })),
    ]),
    list("コラム", [
      { path: "/column", label: "コラムの一覧" },
      ...COLUMN_CATEGORIES.map((c) => ({ path: `/column/category/${c.slug}`, label: c.name })),
    ]),
    list("ブログ（新しい順に30件）", posts.map((p) => ({ path: `/blog/${p.slug}`, label: p.title, note: lastUpdated(p) }))),
    list("Optional", [
      { path: "/sitemap", label: "サイト内のページの一覧" },
      { path: "/sitemap.xml", label: "XMLサイトマップ" },
    ]),
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
