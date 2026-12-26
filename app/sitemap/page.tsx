import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import { Phrase } from "@/components/ui/Phrase";
import { INDUSTRY_GUIDES, MEO_GUIDES } from "@/lib/data/industryGuides";
import { AREA_PAGES } from "@/lib/data/areaGuides";
import { ALL_MEO_GUIDES } from "@/lib/data/meoGuides";
import { COLUMN_CATEGORIES } from "@/lib/data/columnCategories";
import { HELP_GUIDES, PROBLEM_GUIDES, SEO_GUIDES, SERVICE_GUIDES, SNS_GUIDES, WEB_GUIDES } from "@/lib/data/serviceGuides";
export const metadata: Metadata = {
  title: "サイトマップ｜株式会社サイプレス",
  alternates: { canonical: "https://www.cypress-all.co.jp/sitemap" },
  description: "株式会社サイプレスのサイトの、ページの一覧です。サービス、Googleマップ・検索・AI検索の手引き、業種や地域ごとの案内、よくある質問、会社の情報を、まとまりごとに探せます。",
};

interface SitemapSection {
  heading: string;
  headingEn: string;
  links: { href: string; label: string }[];
}

/** 手引きのページを、短い名前で並べる */
const guideLinks = (guides: { path: string; label: string }[]) => guides.map((g) => ({ href: g.path, label: g.label }));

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
      { href: "/area", label: "対応エリアと事務所の場所" },
    ],
  },
  {
    heading: "サービス",
    headingEn: "Services",
    links: [
      { href: "/services", label: "サービスの一覧" },
      ...guideLinks(SERVICE_GUIDES),
      { href: "/services/meo", label: "MEO対策の代行・相談" },
      { href: "/services/aio", label: "AI検索対策（AIO）の依頼・相談" },
    ],
  },
  {
    heading: "SEO対策",
    headingEn: "SEO",
    links: [{ href: "/seo", label: "SEOの始め方" }, ...guideLinks(SEO_GUIDES), { href: "/seo/structured-data", label: "構造化データの種類と書き方" }],
  },
  {
    heading: "Googleマップ（MEO）",
    headingEn: "MEO",
    links: ALL_MEO_GUIDES.map((g) => ({ href: g.path, label: g.label })),
  },
  {
    heading: "AIの検索（AIO）",
    headingEn: "AIO",
    links: [
      { href: "/aio", label: "AI検索対策（AIO）とは" },
      { href: "/aio/google-ai-optimization-guide", label: "Googleの公式ガイドの要点" },
      { href: "/aio/chatgpt", label: "ChatGPTの検索に載る条件" },
      { href: "/aio/ai-overview", label: "AIによる概要とAIモード" },
      { href: "/aio/search-console-ai-report", label: "AIの表示回数の調べ方" },
      { href: "/aio/answer-engine-optimization", label: "AIOとAEO・GEO・LLMOの違い" },
      { href: "/aio/faq-optimization", label: "よくある質問の作り方" },
      { href: "/aio/entity-optimization", label: "会社の情報のそろえ方" },
      { href: "/aio/llms-txt", label: "llms.txtは要るか" },
    ],
  },
  {
    heading: "ホームページ制作",
    headingEn: "Web Design",
    links: [{ href: "/web-design", label: "ホームページの作り方" }, ...guideLinks(WEB_GUIDES)],
  },
  {
    heading: "SNS",
    headingEn: "SNS",
    links: [
      { href: "/sns", label: "SNS集客の始め方" },
      ...guideLinks(SNS_GUIDES),
      { href: "/sns/instagram", label: "Instagram" },
      { href: "/sns/post-planning", label: "投稿の企画" },
      { href: "/sns/hashtag", label: "ハッシュタグ" },
      { href: "/sns/local-sns", label: "地域での使い方" },
      { href: "/sns/content-calendar", label: "投稿の予定表" },
      { href: "/sns/photo-direction", label: "写真の撮り方" },
    ],
  },
  {
    heading: "AI活用",
    headingEn: "AI",
    links: [
      { href: "/ai", label: "AI活用の始め方" },
      { href: "/ai/automation", label: "業務の自動化" },
      { href: "/ai/workflow", label: "仕事の流れの見直し" },
      { href: "/ai/internal-tools", label: "社内の道具" },
      { href: "/ai/chatbot", label: "チャットボット" },
      { href: "/ai/customer-support", label: "お客様への対応" },
      { href: "/ai/content", label: "文章の下書き" },
      { href: "/ai/blog-automation", label: "ブログの下書き" },
      { href: "/ai/sns-automation", label: "SNSの下書き" },
      { href: "/ai/prompt-design", label: "AIへの頼み方" },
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
    heading: "地域ごとの案内",
    headingEn: "Area",
    links: [
      ...AREA_PAGES.filter((p) => p.path !== "/area").map((p) => ({ href: p.path, label: p.label })),
    ],
  },
  {
    heading: "お悩みから探す",
    headingEn: "Problems",
    links: guideLinks(PROBLEM_GUIDES),
  },
  {
    heading: "相談の前後に見るページ",
    headingEn: "Help",
    links: [...guideLinks(HELP_GUIDES), { href: "/faq", label: "よくある質問" }],
  },
  {
    heading: "コラム",
    headingEn: "Column",
    links: [
      { href: "/column", label: "専門コラム一覧" },
      ...COLUMN_CATEGORIES.map((c) => ({ href: `/column/category/${c.slug}`, label: c.name })),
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
