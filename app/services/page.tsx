import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import RelatedPages from "@/components/shared/RelatedPages";
import { SERVICES } from "@/lib/data/services";
import { Phrase } from "@/components/ui/Phrase";

export const metadata: Metadata = {
  title: "サービス一覧｜MEO・SEO・AIO・Web制作・SNS・AI｜株式会社サイプレス",
  description:
    "MEO対策・SEO対策・AIO対策・ホームページ制作・SNS運用・AI導入支援の6サービスを一気通貫で提供。中小企業のWeb集客を根本から改善します。",
  keywords: ["サービス一覧", "MEO対策", "SEO対策", "AIO対策", "ホームページ制作", "SNS運用", "AI活用支援", "株式会社サイプレス"],
  alternates: { canonical: "https://www.cypress-all.co.jp/services" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "ホーム", item: "https://www.cypress-all.co.jp" },
        { "@type": "ListItem", position: 2, name: "サービス一覧", item: "https://www.cypress-all.co.jp/services" },
      ],
    },
    {
      "@type": "ItemList",
      name: "株式会社サイプレス サービス一覧",
      description: "MEO対策・SEO対策・AIO対策・ホームページ制作・SNS運用・AI導入支援",
      numberOfItems: 6,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "MEO対策", url: "https://www.cypress-all.co.jp/services/meo", description: "Googleマップ上位表示・Googleビジネスプロフィール最適化" },
        { "@type": "ListItem", position: 2, name: "SEO対策", url: "https://www.cypress-all.co.jp/services/seo", description: "検索上位表示・コンテンツSEO・テクニカルSEO" },
        { "@type": "ListItem", position: 3, name: "AIO対策", url: "https://www.cypress-all.co.jp/services/aio", description: "生成AI検索引用最適化・AI Overview対策" },
        { "@type": "ListItem", position: 4, name: "ホームページ制作", url: "https://www.cypress-all.co.jp/services/web-design", description: "SEO対応Webサイト制作・Next.js・WordPress" },
        { "@type": "ListItem", position: 5, name: "SNS運用", url: "https://www.cypress-all.co.jp/services/sns", description: "Instagram・X運用代行・ブランド認知拡大" },
        { "@type": "ListItem", position: 6, name: "AI活用支援", url: "https://www.cypress-all.co.jp/services/ai", description: "業務自動化・AI導入コンサルティング" },
      ],
    },
  ],
};

const SERVICE_GUIDANCE = [
  {
    num: "1",
    label: "まず集客基盤を作りたい",
    text: "MEO対策（地域ビジネス）またはSEO対策（全業種）から始めるのが最もROIが高い方法です。",
  },
  {
    num: "2",
    label: "ホームページが古い・成果が出ない",
    text: "ホームページ制作のリニューアルで、デザイン・速度・SEO・CV率をまとめて改善します。",
  },
  {
    num: "3",
    label: "AI検索（ChatGPT等）にも表示されたい",
    text: "AIO対策で、AI検索エンジンからの引用・回答表示を最適化します。SEOとの同時対応が効果的です。",
  },
  {
    num: "4",
    label: "SNSでブランド認知を広げたい",
    text: "SNS運用代行で、投稿企画から分析まで一貫して対応します。採用強化にも有効です。",
  },
  {
    num: "5",
    label: "業務効率化・DXを進めたい",
    text: "AI活用支援で、現場に合わせたAIツール導入・業務自動化をサポートします。",
  },
];

export default function ServicesIndexPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main style={{ background: "#FFFFFF", minHeight: "100vh" }}>
        {/* Hero */}
        <section data-page-hero className="pt-32 pb-16" style={{ background: "#FFFFFF" }}>
          <div className="max-w-6xl mx-auto px-6">
            <nav className="flex items-center gap-2 text-[12px] text-[#6B7280] mb-8">
              <Link href="/" className="hover:text-[#333333] transition-colors">ホーム</Link>
              <span style={{ color: "#9CA3AF" }}>/</span>
              <span style={{ color: "#333333" }}>サービス一覧</span>
            </nav>
            <p>Services</p>
            <h1
              className="font-black text-[#333333] leading-tight tracking-tight mb-5"
              style={{ fontSize: "clamp(28px, 4vw, 52px)" }}
            >
              <Phrase>サービス一覧</Phrase>
            </h1>
            <p className="text-[#374151] text-base leading-relaxed max-w-2xl">
              MEO・SEO・AIO・ホームページ制作・SNS運用・AI導入支援の6サービスを一気通貫で提供。
              集客から収益改善まで、トータルで支援します。
            </p>
          </div>
        </section>

        {/* Services List */}
        <section className="pb-24 max-w-6xl mx-auto px-6">
          <div>
            {SERVICES.map((s, i) => (
              <ScrollReveal key={s.slug} delay={i * 0.05}>
                <div
                  className="py-10"
                  style={{ borderTop: "1px solid #dde0e4" }}
                >
                  <div className="grid lg:grid-cols-[1fr_1fr] gap-8">
                    {/* Left */}
                    <div>
                      <p
                        className="text-[10px] font-mono tracking-widest uppercase mb-3"
                        style={{ color: "#9CA3AF" }}
                      >
                        {s.tagline}
                      </p>
                      <h2
                        className="font-black text-[#333333] leading-tight mb-4"
                        style={{ fontSize: "clamp(18px, 2.5vw, 26px)" }}
                      >
                        <Phrase>{s.name}</Phrase>
                      </h2>
                      <p className="text-[#374151] text-sm leading-relaxed mb-6">
                        {s.description}
                      </p>
                      <div className="flex flex-wrap gap-3">
                        <Link
                          href={`/services/${s.slug}`}
                          className="inline-flex items-center gap-2 text-xs font-medium transition-colors"
                          style={{ color: "#333333" }}
                        >
                          サービス詳細を見る
                          <svg width="10" height="10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                          </svg>
                        </Link>
                      </div>
                    </div>

                    {/* Right: Key Points */}
                    <div>
                      <ul className="space-y-2.5">
                        {s.features?.slice(0, 5).map((f) => (
                          <li
                            key={f.title}
                            className="flex items-start gap-3 text-sm text-[#374151]"
                          >
                            <span
                              className="mt-2 shrink-0 block w-1 h-1 rounded-full"
                              style={{ background: "#293540" }}
                            />
                            {f.title}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
            <div style={{ borderTop: "1px solid #dde0e4" }} />
          </div>
        </section>

        {/* Service Guidance */}
        <section
          className="py-20"
          style={{ background: "#f0f1f2", borderTop: "1px solid #dde0e4" }}
        >
          <div className="max-w-6xl mx-auto px-6">
            <ScrollReveal>
              <h2 className="font-bold text-[#333333] text-xl mb-3">
                <Phrase>どのサービスから始めればよいか</Phrase>
              </h2>
              <p className="text-[#374151] text-sm leading-relaxed mb-10 max-w-2xl">
                目的によって最適な入口は異なります。以下を参考に、まずはお問い合わせください。
              </p>
              <div className="space-y-0">
                {SERVICE_GUIDANCE.map((item, i) => (
                  <div
                    key={item.num}
                    className="py-6"
                    style={{
                      borderBottom: i < SERVICE_GUIDANCE.length - 1 ? "1px solid #dde0e4" : "none",
                    }}
                  >
                    <div className="flex gap-5">
                      <span
                        className="font-mono text-xs shrink-0 mt-0.5"
                        style={{ color: "#9CA3AF" }}
                      >
                        0{item.num}
                      </span>
                      <div>
                        <p className="font-medium text-[#333333] text-sm mb-2">{item.label}</p>
                        <p className="text-[#374151] text-sm leading-relaxed">{item.text}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <div
                className="mt-10 pt-10"
                style={{ borderTop: "1px solid #dde0e4" }}
              >
                <p className="text-[#374151] text-sm leading-relaxed mb-6">
                  「自社に合うサービスがわからない」という方こそ、まずはご相談ください。現状の課題をお聞きし、最適なサービスの組み合わせをご提案します。
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium transition-all"
                  style={{
                    border: "1px solid #333333",
                    color: "#333333",
                    background: "transparent",
                  }}
                >
                  お問い合わせ・ご相談
                  <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                  </svg>
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </section>

        <RelatedPages
          heading="関連ページ"
          links={[
            { href: "/seo", label: "SEO対策", desc: "検索流入を増やす施策" },
            { href: "/meo", label: "MEO対策とは", desc: "順位の決まり方と、自分でできる始め方" },
            { href: "/aio", label: "AIO対策", desc: "AI検索での引用獲得" },
            { href: "/ai", label: "AI活用支援", desc: "業務自動化・AI導入支援" },
            { href: "/web-design", label: "ホームページ制作", desc: "集客できるサイト設計" },
            { href: "/training", label: "法人研修の導入相談", desc: "AI・DX・Web研修の紹介窓口" },
            { href: "/training/reskilling-subsidy", label: "リスキリング研修相談", desc: "助成金活用を検討する企業向け" },
            { href: "/contact", label: "無料相談・お見積り", desc: "ご予算と目的に合わせてご提案" },
          ]}
        />
      </main>
      <Footer />
    </>
  );
}
