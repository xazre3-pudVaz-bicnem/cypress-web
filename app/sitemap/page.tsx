import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import { Phrase } from "@/components/ui/Phrase";
import { INDUSTRY_GUIDES, MEO_GUIDES } from "@/lib/data/industryGuides";
import { ALL_MEO_GUIDES } from "@/lib/data/meoGuides";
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
export const metadata: Metadata = {
  title: "サイトマップ｜株式会社サイプレス",
  alternates: { canonical: "https://www.cypress-all.co.jp/sitemap" },
  description: "株式会社サイプレスのサイトマップ。MEO対策・SEO対策・AIO対策・ホームページ制作・SNS運用・AI活用支援の全ページ一覧です。",
};

interface SitemapSection {
  heading: string;
  headingEn: string;
  links: { href: string; label: string }[];
}

/** 1つの入口（/problems など）の中のページを、題名で並べる（まとめたページは、データの側で外れている） */
const family = (hub: string, pages: { slug: string; title: string }[]) => pages.map((p) => ({ href: `${hub}/${p.slug}`, label: p.title }));

const sections: SitemapSection[] = [
  {
    heading: "会社情報",
    headingEn: "Company",
    links: [
      { href: "/company", label: "会社概要" },
      { href: "/company/message", label: "代表挨拶" },
      { href: "/company/philosophy", label: "企業理念" },
      { href: "/company/profile", label: "会社情報" },
      { href: "/company/history", label: "沿革" },
      { href: "/business", label: "事業内容" },
      { href: "/company/value", label: "サービスの価値" },
      { href: "/company/support-policy", label: "サポートポリシー" },
      { href: "/company/area", label: "アクセス" },
    ],
  },
  {
    heading: "事業内容",
    headingEn: "Services",
    links: [
      { href: "/services/meo", label: "MEO対策" },
      { href: "/services/seo", label: "SEO対策" },
      { href: "/services/aio", label: "AIO対策" },
      { href: "/services/web-design", label: "ホームページ制作" },
      { href: "/services/sns", label: "SNS運用" },
      { href: "/services/ai", label: "AI活用支援" },
    ],
  },
  {
    heading: "SEO対策",
    headingEn: "SEO",
    links: [
      { href: "/seo", label: "SEO対策とは" },
      { href: "/seo/internal-seo", label: "内部SEO" },
      { href: "/seo/content-seo", label: "コンテンツSEO" },
      { href: "/seo/technical-seo", label: "テクニカルSEO" },
      { href: "/seo/local-seo", label: "地域SEO" },
      { href: "/seo/keyword-research", label: "キーワード調査" },
      { href: "/seo/blog-strategy", label: "ブログ戦略" },
      { href: "/knowledge/eeat", label: "E-E-A-T対策" },
      { href: "/seo/external-seo", label: "被リンク対策" },
      { href: "/seo/structured-data", label: "構造化データ" },
      { href: "/seo/page-speed", label: "ページ速度改善" },
      { href: "/seo/mobile-seo", label: "モバイルSEO" },
      { href: "/seo/seo-audit", label: "SEO分析・レポート" },
      { href: "/guide/competitor-analysis-method", label: "競合分析" },
      { href: "/aio", label: "AI時代のSEO" },
    ],
  },
  {
    heading: "Googleマップ（MEO）",
    headingEn: "MEO",
    links: ALL_MEO_GUIDES.map((g) => ({ href: g.path, label: g.label })),
  },
  {
    heading: "AIO対策",
    headingEn: "AIO",
    links: [
      { href: "/aio", label: "AIO対策とは" },
      { href: "/aio/chatgpt", label: "ChatGPT対策" },
      { href: "/aio/ai-overview", label: "AI Overview" },
      { href: "/seo/structured-data", label: "構造化データの種類と書き方" },
      { href: "/aio/llms-txt", label: "LLMS.txt" },
      { href: "/aio/faq-optimization", label: "FAQ最適化" },
      { href: "/knowledge/eeat", label: "E-E-A-T" },
      { href: "/aio/entity-optimization", label: "会社情報のそろえ方" },
    ],
  },
  {
    heading: "Web制作",
    headingEn: "Web Design",
    links: [
      { href: "/web-design", label: "ホームページ制作" },
      { href: "/web-design/corporate-site", label: "コーポレートサイト" },
      { href: "/web-design/seo-site", label: "SEO対応サイト" },
      { href: "/web-design/nextjs", label: "Next.js制作" },
      { href: "/web-design/vercel", label: "Vercelホスティング" },
      { href: "/web-design/headless-wordpress", label: "ヘッドレスWP" },
      { href: "/web-design/landing-page", label: "LP制作" },
      { href: "/web-design/mobile-friendly", label: "スマホ対応" },
      { href: "/web-design/page-speed", label: "速度改善" },
      { href: "/web-design/contact-form", label: "フォーム最適化" },
      { href: "/web-design/maintenance", label: "保守管理" },
    ],
  },
  {
    heading: "SNS運用",
    headingEn: "SNS",
    links: [
      { href: "/sns", label: "SNS運用代行" },
      { href: "/sns/instagram", label: "Instagram運用" },
      { href: "/sns/post-planning", label: "投稿企画" },
      { href: "/sns/hashtag", label: "ハッシュタグ戦略" },
      { href: "/sns/local-sns", label: "地域SNS活用" },
      { href: "/sns/content-calendar", label: "コンテンツカレンダー" },
      { href: "/sns/photo-direction", label: "写真ディレクション" },
    ],
  },
  {
    heading: "AI活用",
    headingEn: "AI",
    links: [
      { href: "/ai", label: "AI活用支援" },
      { href: "/ai/automation", label: "業務自動化" },
      { href: "/knowledge/ai-business", label: "ChatGPT活用" },
      { href: "/ai/content", label: "AI記事生成" },
      { href: "/ai/internal-tools", label: "AIツール活用" },
      { href: "/ai/workflow", label: "AIワークフロー" },
    ],
  },
  {
    heading: "業種別の集客",
    headingEn: "Industries",
    links: [
      { href: "/industries", label: "業種別の集客ときまり" },
      ...INDUSTRY_GUIDES.map(({ guide }) => ({ href: guide.path, label: guide.label })),
      ...MEO_GUIDES.map((guide) => ({ href: guide.path, label: guide.label })),
    ],
  },
  {
    heading: "対応エリア",
    headingEn: "Area",
    links: [
      { href: "/area", label: "対応エリア一覧" },
      { href: "/area/tokyo", label: "東京都" },
      { href: "/area/katsushika", label: "葛飾区" },
      { href: "/area/chiba", label: "千葉県" },
      { href: "/area/saitama", label: "埼玉県" },
      { href: "/area/adachi", label: "足立区" },
      { href: "/area/edogawa", label: "江戸川区" },
      { href: "/area/sumida", label: "墨田区" },
      { href: "/area/kanagawa", label: "神奈川県" },
      { href: "/area/nationwide", label: "全国対応" },
    ],
  },
  {
    heading: "お悩み別",
    headingEn: "Problems",
    links: [{ href: "/problems", label: "お悩み一覧" }, ...family("/problems", problemPages)],
  },
  {
    heading: "目的別",
    headingEn: "Goals",
    links: [{ href: "/goals", label: "目的別一覧" }, ...family("/goals", goalPages)],
  },
  {
    heading: "組み合わせプラン",
    headingEn: "Solutions",
    links: [{ href: "/solutions", label: "組み合わせの一覧" }, ...family("/solutions", solutionPages)],
  },
  {
    heading: "ガイド・ナレッジ",
    headingEn: "Guide",
    links: [
      { href: "/guide", label: "ガイド一覧" },
      ...family("/guide", guidePages),
      { href: "/knowledge", label: "ナレッジ一覧" },
      ...family("/knowledge", knowledgePages),
    ],
  },
  {
    heading: "用語集",
    headingEn: "Glossary",
    links: [{ href: "/glossary", label: "用語集一覧" }, ...glossaryPages.map((p) => ({ href: `/glossary/${p.slug}`, label: p.term }))],
  },
  {
    heading: "チェックリスト",
    headingEn: "Checklist",
    links: [{ href: "/checklist", label: "チェックリスト一覧" }, ...family("/checklist", checklistPages)],
  },
  {
    heading: "ご利用の流れ",
    headingEn: "Process",
    links: [{ href: "/process", label: "ご利用の流れ" }, ...family("/process", processPages)],
  },
  {
    heading: "サポート",
    headingEn: "Support",
    links: [{ href: "/support", label: "サポート一覧" }, ...family("/support", supportPages)],
  },
  {
    heading: "よくある質問",
    headingEn: "FAQ",
    links: [{ href: "/faq", label: "よくある質問の一覧" }, ...family("/faq", faqPages)],
  },
  {
    heading: "コラム",
    headingEn: "Column",
    links: [
      { href: "/column", label: "専門コラム一覧" },
      { href: "/meo", label: "MEO対策とは" },
      { href: "/aio/chatgpt", label: "ChatGPTに引用されるサイト" },
      { href: "/seo/seo-writing", label: "SEOライティング" },
    ],
  },
  {
    heading: "ブログ",
    headingEn: "Blog",
    links: [
      { href: "/blog", label: "ブログ一覧" },
    ],
  },
  {
    heading: "採用情報",
    headingEn: "Recruit",
    links: [
      { href: "/recruit", label: "採用情報トップ" },
      { href: "/recruit/job-description", label: "募集要項" },
      { href: "/recruit/message", label: "代表メッセージ" },
      { href: "/recruit/career", label: "キャリアパス" },
      { href: "/recruit/environment", label: "職場環境・福利厚生" },
      { href: "/recruit/remote-work", label: "リモートワーク制度" },
      { href: "/recruit/faq", label: "採用FAQ" },
      { href: "/recruit/entry", label: "応募エントリー" },
    ],
  },
  {
    heading: "その他",
    headingEn: "Other",
    links: [
      { href: "/contact", label: "お問い合わせ" },
      { href: "/news", label: "お知らせ" },
      { href: "/privacy-policy", label: "プライバシーポリシー" },
    ],
  },
];

export default function SitemapPage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section data-page-hero style={{ background: "#f0f1f2", paddingTop: "128px", paddingBottom: "48px" }}>
          <div style={{ maxWidth: "72rem", margin: "0 auto", padding: "0 24px" }}>
            <BreadcrumbJsonLd items={[{ name: "ホーム", href: "/" }, { name: "サイトマップ" }]} />
            <nav style={{ fontSize: "12px", color: "#9ca3af", marginBottom: "24px" }}>
              <Link href="/">ホーム</Link>
              <span style={{ margin: "0 8px" }}>/</span>
              サイトマップ
            </nav>
            <p style={{ fontFamily: "var(--font-display)", letterSpacing: "0.25em", color: "#9ca3af", fontSize: "11px", marginBottom: "12px" }}>Sitemap</p>
            <h1 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(28px,4vw,44px)", color: "#333333", fontWeight: 700, lineHeight: 1.3 }}>
              <Phrase>サイトマップ</Phrase>
            </h1>
            <p style={{ fontSize: "15px", lineHeight: "1.9", color: "#374151", marginTop: "16px" }}>
              株式会社サイプレスの全ページ一覧です。
            </p>
          </div>
        </section>

        {/* Sitemap grid */}
        <section style={{ background: "#ffffff", padding: "80px 0" }}>
          <div style={{ maxWidth: "72rem", margin: "0 auto", padding: "0 24px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(260px,100%), 1fr))", gap: "48px" }}>
              {sections.map((section) => (
                <div key={section.heading}>
                  <p style={{ fontFamily: "var(--font-display)", letterSpacing: "0.2em", fontSize: "10px", color: "#9ca3af", marginBottom: "8px" }}>
                    {section.headingEn}
                  </p>
                  <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "15px", color: "#333333", fontWeight: 700, marginBottom: "16px", paddingBottom: "8px", borderBottom: "1px solid #dde0e4" }}>
                    <Phrase>{section.heading}</Phrase>
                  </h2>
                  <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                    {section.links.map((link) => (
                      <li key={link.href} style={{ marginBottom: "4px" }}>
                        <Link
                          href={link.href}
                          style={{ fontSize: "13px", color: "#374151", textDecoration: "none", display: "flex", alignItems: "center", gap: "6px", padding: "3px 0" }}
                        >
                          <span style={{ color: "#dde0e4", fontSize: "10px" }}>›</span>
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
