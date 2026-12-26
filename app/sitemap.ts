import type { MetadataRoute } from "next";
import { unstable_cache } from "next/cache";
import { ALL_COLUMN_TOPICS } from "@/lib/data/column";
import { COLUMN_CATEGORIES } from "@/lib/data/columnCategories";
import { CASES } from "@/lib/data/cases";
import { OWN_CASES } from "@/lib/data/ownCases";
import { getAllPosts, lastUpdated } from "@/lib/blog";
import { BLOB_TAG } from "@/lib/blog-blob";
import { NEWS } from "@/lib/data/news";
import { CONSOLIDATED_PAGES } from "@/lib/data/consolidatedPages";
import { INDUSTRY_GUIDES, MEO_GUIDES } from "@/lib/data/industryGuides";
import { INDUSTRY_CHECKED_AT } from "@/lib/data/industryGuides/common";
import { ALL_MEO_GUIDES } from "@/lib/data/meoGuides";
import { MEO_CHECKED_AT } from "@/lib/data/meoGuides/common";
import { problemPages } from "@/lib/data/problemPages";
import { goalPages } from "@/lib/data/goalPages";
import { solutionPages } from "@/lib/data/solutionPages";
import { guidePages } from "@/lib/data/guidePages";
import { knowledgePages } from "@/lib/data/knowledgePages";
import { glossaryPages } from "@/lib/data/glossaryPages";
import { checklistPages } from "@/lib/data/checklistPages";
import { processPages } from "@/lib/data/processPages";
import { supportPages } from "@/lib/data/supportPages";
import { faqPages } from "@/lib/data/faqPages";

const BASE = "https://www.cypress-all.co.jp";

// ビルド時刻を毎回lastModifiedにすると、更新していないページまで
// 「今日更新した」とGoogleに伝えてしまい、鮮度シグナルの信頼性を損なう。
// サイト全体の基準日（このファイルを最後に手動更新した日）のみ固定値で使う。
// 2026-12-26: 重なっていたページをまとめ、全ページの内部リンク・見出し・本文の見やすさを直したため基準日を更新。
const SITE_BASE_DATE = new Date("2026-12-26");

/** 1つの入口（/problems など）と、その中のページ。まとめたページは、データの側で外れている */
const family = (hub: string, pages: { slug: string }[]) => [hub, ...pages.map((p) => `${hub}/${p.slug}`)];

function urls(paths: string[], opts: Partial<MetadataRoute.Sitemap[0]> = {}): MetadataRoute.Sitemap {
  return paths.map((p) => ({ url: `${BASE}${p}`, lastModified: SITE_BASE_DATE, ...opts }));
}

/**
 * 2026-12-07 から毎日の記事は Vercel Blob に入る（再デプロイなし）→ **要求ごとに関数で返す（force-dynamic）**。
 * 中身は Next.js のキャッシュに1時間置き（デプロイごとに別の鍵）、Cron が記事を公開したら revalidateTag(BLOB_TAG) で捨てる
 * → 次の要求から新しい記事が載る。
 * ISR（revalidate）にしない理由：Next.js 16.2 のビルドアダプター（Vercel のビルドが使う）は、ビルドで作った /sitemap.xml を
 * 「静的なメタデータのファイル」としてただの静的ファイルにする（next/dist/build/adapter/build-complete.js の
 * isStaticMetadataFile(route)）。revalidate も revalidateTag も効かず、次のデプロイまで新しい記事が載らない（2026-12-07 にほかのサイトの本番で確認）
 */
export const dynamic = "force-dynamic";

const cachedSitemap = unstable_cache(buildSitemap, ["cypress-sitemap-v1", process.env.VERCEL_DEPLOYMENT_ID ?? "local"], {
  tags: [BLOB_TAG],
  revalidate: 3600,
});

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // キャッシュから戻ると日付は文字列（JSON）になるが、lastModified は文字列でも同じ <lastmod> になる
  return cachedSitemap();
}

async function buildSitemap(): Promise<MetadataRoute.Sitemap> {
  // ほかのページへまとめたページ（転送だけになったもの）は、下の一覧に残っていても載せない
  return (await allEntries()).filter((e) => !CONSOLIDATED_PAGES[e.url.slice(BASE.length)]);
}

async function allEntries(): Promise<MetadataRoute.Sitemap> {
  const posts = await getAllPosts();
  return [
    // トップ
    ...urls([""], { changeFrequency: "weekly", priority: 1.0 }),

    // お問い合わせ
    ...urls(["/contact"], { changeFrequency: "monthly", priority: 0.9 }),

    // 会社情報
    ...urls([
      "/company/about-cypress",
    ], { changeFrequency: "monthly", priority: 0.85 }),
    ...urls([
      "/company", "/company/message", "/company/philosophy", "/company/profile",
      "/company/history", "/company/value", "/company/support-policy", "/company/area",
    ], { changeFrequency: "monthly", priority: 0.7 }),

    // サービス
    ...urls([
      "/services",
    ], { changeFrequency: "monthly", priority: 0.9 }),
    ...urls([
      "/services/seo", "/services/aio",
      "/services/web-design", "/services/sns", "/services/ai",
    ], { changeFrequency: "monthly", priority: 0.8 }),

    // SEO・AIO・制作のいちばん上のページ（優先度高）
    ...urls([
      "/seo", "/aio", "/web-design",
    ], { changeFrequency: "weekly", priority: 0.9 }),

    // SEO専門
    ...urls([
      "/seo/internal-seo", "/seo/content-seo", "/seo/technical-seo",
      "/seo/local-seo", "/seo/keyword-research", "/seo/blog-strategy",
      "/seo/page-speed", "/seo/mobile-seo", "/seo/search-console",
      "/seo/seo-audit", "/seo/seo-writing", "/seo/structured-data",
      "/seo/site-structure", "/seo/external-seo",
    ], { changeFrequency: "monthly", priority: 0.8 }),

    // Googleマップ（MEO）。更新日は、公式のヘルプで確かめ直した日
    ...urls(ALL_MEO_GUIDES.map((g) => g.path), { changeFrequency: "monthly", priority: 0.9, lastModified: new Date(MEO_CHECKED_AT) }),

    // AIO専門
    ...urls([
      "/aio/google-ai-optimization-guide", "/aio/search-console-ai-report",
      "/aio/chatgpt", "/aio/ai-overview", "/aio/llms-txt", "/aio/faq-optimization",
      "/aio/answer-engine-optimization", "/aio/entity-optimization",
    ], { changeFrequency: "monthly", priority: 0.8 }),

    // AI活用
    ...urls([
      "/ai", "/ai/automation", "/ai/chatbot", "/ai/content", "/ai/workflow",
      "/ai/blog-automation", "/ai/customer-support", "/ai/internal-tools",
      "/ai/prompt-design", "/ai/sns-automation",
    ], { changeFrequency: "monthly", priority: 0.7 }),

    // Web制作
    ...urls([
      "/web-design/corporate-site", "/web-design/seo-site",
      "/web-design/nextjs", "/web-design/vercel", "/web-design/headless-wordpress",
      "/web-design/landing-page", "/web-design/mobile-friendly",
      "/web-design/page-speed", "/web-design/contact-form", "/web-design/maintenance",
      "/web-design/recruit-site", "/web-design/service-site", "/web-design/wordpress",
    ], { changeFrequency: "monthly", priority: 0.8 }),

    // SNS
    ...urls([
      "/sns", "/sns/instagram", "/sns/post-planning", "/sns/hashtag",
      "/sns/local-sns",
      "/sns/content-calendar", "/sns/photo-direction",
    ], { changeFrequency: "monthly", priority: 0.7 }),

    // 業種別
    ...urls([
      "/industries", ...INDUSTRY_GUIDES.map(({ guide }) => guide.path), ...MEO_GUIDES.map((guide) => guide.path),
    ], { changeFrequency: "monthly", priority: 0.8, lastModified: new Date(INDUSTRY_CHECKED_AT) }),

    // 対応エリア
    ...urls([
      "/area", "/area/tokyo", "/area/katsushika", "/area/chiba",
      "/area/saitama", "/area/adachi", "/area/edogawa",
      "/area/sumida", "/area/kanagawa", "/area/nationwide",
      "/area/arakawa", "/area/koto", "/area/taito",
      "/area/kita", "/area/toshima",
    ], { changeFrequency: "monthly", priority: 0.7 }),

    // エリア × サービス sub-pages
    ...urls([
      "/area/tokyo/meo", "/area/tokyo/seo", "/area/tokyo/web-design", "/area/tokyo/aio",
      "/area/katsushika/meo", "/area/katsushika/seo", "/area/katsushika/web-design",
      "/area/katsushika/web-design-subsidy",
      "/area/katsushika/start-business",
      "/area/katsushika/startup-web-marketing",
      "/area/adachi/meo", "/area/adachi/seo", "/area/adachi/web-design",
      "/area/edogawa/meo", "/area/edogawa/seo",
      "/area/sumida/meo", "/area/sumida/seo",
      "/area/chiba/meo", "/area/chiba/seo",
      "/area/saitama/meo", "/area/saitama/seo",
      "/area/kanagawa/meo", "/area/kanagawa/seo",
      "/area/nationwide/meo", "/area/nationwide/seo", "/area/nationwide/web-design",
    ], { changeFrequency: "monthly", priority: 0.7 }),

    // ナレッジ
    ...urls(family("/knowledge", knowledgePages), { changeFrequency: "monthly", priority: 0.8 }),

    // お悩み別・目的別・組み合わせ・ガイド
    ...urls(
      [...family("/problems", problemPages), ...family("/goals", goalPages), ...family("/solutions", solutionPages), ...family("/guide", guidePages)],
      { changeFrequency: "monthly", priority: 0.7 },
    ),

    // 用語集・チェックリスト・ご利用の流れ・サポート
    ...urls(
      [...family("/glossary", glossaryPages), ...family("/checklist", checklistPages), ...family("/process", processPages), ...family("/support", supportPages)],
      { changeFrequency: "monthly", priority: 0.6 },
    ),

    // FAQ
    ...urls(family("/faq", faqPages), { changeFrequency: "monthly", priority: 0.7 }),

    // 支援事例（自社で運営しているサイト・お客様のサイト）
    ...urls(["/cases"], { changeFrequency: "monthly", priority: 0.9 }),
    ...[...OWN_CASES.map((c) => ({ slug: c.slug, date: c.checkedAt })), ...CASES.map((c) => ({ slug: c.slug, date: c.updatedAt }))].map((c) => ({
      url: `${BASE}/cases/${c.slug}`,
      lastModified: new Date(c.date),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),

    // コラムの一覧と、分類ごとの一覧
    ...urls(["/column", ...COLUMN_CATEGORIES.map((c) => `/column/category/${c.slug}`)], { changeFrequency: "weekly", priority: 0.7 }),

    // コラム（各記事の実際の公開日・更新日を反映）
    ...ALL_COLUMN_TOPICS.map((t) => ({
      url: `${BASE}/column/${t.slug}`,
      lastModified: new Date(t.updatedAt ?? t.publishedAt ?? SITE_BASE_DATE),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),

    // ブログ index・カテゴリページ
    ...urls([
      "/blog",
      "/blog/category/meo", "/blog/category/seo",
      "/blog/category/aio", "/blog/category/web-design",
      "/blog/category/sns", "/blog/category/ai",
    ], { changeFrequency: "daily", priority: 0.7 }),

    // ブログ個別記事（日次cronで自動追加される記事を含む。実際の公開日を反映）
    ...posts.map((p) => ({
      url: `${BASE}/blog/${p.slug}`,
      lastModified: new Date(lastUpdated(p) || SITE_BASE_DATE),
      changeFrequency: "monthly" as const,
      priority: 0.65,
    })),

    // 採用
    ...urls([
      "/recruit", "/recruit/sales", "/recruit/message", "/recruit/job-description",
      "/recruit/career", "/recruit/environment", "/recruit/remote-work", "/recruit/faq", "/recruit/entry",
    ], { changeFrequency: "monthly", priority: 0.8 }),

    // パートナー・代理店
    ...urls([
      "/agent", "/agent/web-design", "/agent/meo", "/agent/seo", "/agent/aio", "/agent/faq",
      "/partner", "/partner/referral", "/partner/local-sales-agent", "/partner/katsushika-startup",
      "/partner/training-company-referral",
    ], { changeFrequency: "monthly", priority: 0.8 }),

    // リスキリング研修・人材開発支援助成金（ハブと中心ページを最優先）
    ...urls([
      "/training", "/training/reskilling-subsidy",
    ], { changeFrequency: "weekly", priority: 0.9 }),
    ...urls([
      "/training/ai-dx-reskilling", "/training/chatgpt-ai-training",
      "/training/web-marketing-training", "/training/hr-development-subsidy-guide",
      "/training/reskilling-training-company-referral",
    ], { changeFrequency: "monthly", priority: 0.85 }),

    // お知らせ（実際の公開日を反映）
    ...NEWS.map((n) => ({
      url: `${BASE}/news/${n.slug}`,
      lastModified: new Date(n.publishedAt),
      changeFrequency: "yearly" as const,
      priority: 0.4,
    })),

    // その他（お問い合わせは noindex のため載せない）
    ...urls([
      "/business", "/news", "/sitemap", "/privacy-policy",
    ], { changeFrequency: "monthly", priority: 0.5 }),
  ];
}
