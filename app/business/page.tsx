import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { BUSINESSES } from "@/lib/company";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import { Phrase } from "@/components/ui/Phrase";
export const metadata: Metadata = {
  title: "事業内容｜中小企業のWeb集客・AI活用支援｜株式会社サイプレス",
  description:
    "株式会社サイプレスの事業内容。MEO対策・SEO対策・AIO対策・ホームページ制作・SNS運用・AI活用支援の6事業で中小企業の集客を総合支援します。あわせて軽貨物事業・太陽光事業（SOLAR SHIFT）・給湯器交換事業（葛飾給湯サービス）・畳と和室の事業（葛飾畳店）を運営しています。",
  keywords: ["事業内容", "MEO対策", "SEO対策", "AIO対策", "ホームページ制作", "SNS運用", "AI活用支援"],
  openGraph: {
    title: "事業内容｜中小企業のWeb集客・AI活用支援｜株式会社サイプレス",
    description: "MEO・SEO・AIO・Web制作・SNS・AIの6事業で中小企業の集客を総合支援する株式会社サイプレスの事業内容。軽貨物・太陽光・給湯器交換・畳と和室の事業も運営。",
    locale: "ja_JP",
    type: "website",
    images: [{ url: "/hero.jpg", width: 1774, height: 887, alt: "株式会社サイプレス" }],
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "https://www.cypress-all.co.jp/business" },
};

const SERVICES = [
  {
    num: "01",
    title: "MEO対策",
    slug: "meo",
    description:
      "Googleマップでの上位表示を実現し、地域の検索ユーザーへの集客を支援します。Googleビジネスプロフィール（GBP）の最適化・口コミ管理・競合分析など、MEOに必要な施策を一貫して提供します。",
    points: [
      "Googleビジネスプロフィール最適化",
      "口コミ管理・返信代行",
      "競合分析・順位モニタリング",
      "写真・投稿コンテンツ制作",
      "月次レポート提供",
    ],
    target: "店舗ビジネス・飲食・美容・医療・士業など地域密着型ビジネス",
  },
  {
    num: "02",
    title: "SEO対策",
    slug: "seo",
    description:
      "Google検索での自然流入を増やすための施策を総合的に提供します。キーワード分析・コンテンツ制作・技術的SEO・内部リンク最適化まで、持続的な集客基盤を構築します。",
    points: [
      "キーワード調査・競合分析",
      "SEOコンテンツ制作・ライティング",
      "内部SEO・サイト構造最適化",
      "被リンク獲得支援",
      "Search Console・Analytics分析",
    ],
    target: "Webからの問い合わせ・採用・認知拡大を目的とする全業種の企業",
  },
  {
    num: "03",
    title: "AIO対策",
    slug: "aio",
    description:
      "ChatGPT・Gemini・Perplexityなど、AI検索エンジンからの引用・回答表示を最適化します。E-E-A-T強化・構造化データ・FAQ最適化など、次世代の検索に対応したコンテンツ設計を行います。",
    points: [
      "E-E-A-T（経験・専門性・権威性・信頼性）強化",
      "構造化データ・Schema.org実装",
      "FAQ・Q&Aコンテンツ最適化",
      "著者情報・会社情報の構造化",
      "AI検索での回答表示モニタリング",
    ],
    target: "専門性の高いサービス・士業・医療・コンサルティング業",
  },
  {
    num: "04",
    title: "ホームページ制作",
    slug: "web-design",
    description:
      "成果にこだわったWebサイトを制作します。デザイン・SEO・コンバージョン率・パフォーマンスをすべて高水準で実現し、集客から問い合わせまでの導線を構築します。最新技術（Next.js等）を用いた高速・高品質なサイトを提供します。",
    points: [
      "コーポレートサイト・LPの制作",
      "SEO・AIO対応のコンテンツ設計",
      "モバイルファーストのレスポンシブデザイン",
      "Core Web Vitals最適化",
      "制作後の運用・改善サポート",
    ],
    target: "ホームページの新規制作・リニューアルを検討している全業種の企業",
  },
  {
    num: "05",
    title: "SNS運用",
    slug: "sns",
    description:
      "Instagram・X（旧Twitter）・LINEなどのSNS運用を代行します。投稿企画・制作・分析・改善まで一貫して対応し、ブランドの認知拡大と顧客獲得を継続的に支援します。",
    points: [
      "SNS戦略立案・アカウント設計",
      "投稿コンテンツ企画・制作",
      "ハッシュタグ戦略・エンゲージメント向上",
      "月次分析レポート提供",
      "広告運用との連携",
    ],
    target: "認知拡大・ファン獲得・採用強化を目指す企業・店舗",
  },
  {
    num: "06",
    title: "AI活用支援",
    slug: "ai",
    description:
      "業務効率化・チャットボット構築・自動化ツール導入など、AIを活用した経営改善を支援します。現場の課題に合わせたAIソリューションを設計し、中小企業のDX推進をサポートします。",
    points: [
      "AI業務効率化コンサルティング",
      "チャットボット・FAQ自動化構築",
      "コンテンツ制作へのAI活用",
      "社内AIリテラシー向上支援",
      "AIツール選定・導入サポート",
    ],
    target: "業務効率化・DX推進を目指す中小企業・スタートアップ",
  },
];

/** Webマーケティング以外の事業（専用サイトで運営） */
const OTHER_BUSINESSES = BUSINESSES.filter((b) => b.external);

export default function BusinessPage() {
  return (
    <>
      <Header />
      <main style={{ background: "#FFFFFF", minHeight: "100vh" }}>
        {/* Hero */}
        <section data-page-hero className="pt-32 pb-16" style={{ background: "#FFFFFF" }}>
          <div className="max-w-6xl mx-auto px-6">
            <BreadcrumbJsonLd items={[{ name: "ホーム", href: "/" }, { name: "事業内容" }]} />
            <nav className="flex items-center gap-2 text-[12px] text-[#6B7280] mb-8">
              <Link href="/" className="hover:text-[#333333] transition-colors">
                ホーム
              </Link>
              <span style={{ color: "#9CA3AF" }}>/</span>
              <span style={{ color: "#333333" }}>事業内容</span>
            </nav>
            <p>Business</p>
            <h1
              className="font-black text-[#333333] leading-tight tracking-tight mb-5"
              style={{ fontSize: "clamp(28px, 4vw, 52px)" }}
            >
              <Phrase>事業内容</Phrase>
            </h1>
            <p className="text-[#374151] text-base leading-relaxed max-w-2xl">
              MEO・SEO・AIO・ホームページ制作・SNS運用・AI活用支援の6事業で、
              中小企業の集客を根本から変えます。あわせて、軽貨物・太陽光・給湯器交換・畳と和室の事業も運営しています。
            </p>
          </div>
        </section>

        {/* ===== Hero Image ===== */}
        <div className="relative w-full overflow-hidden" style={{ height: "420px" }}>
          <Image
            src="/images/v2/b-company.jpg"
            alt="小さなオフィスビルの立体イラスト（株式会社サイプレスのイメージ）"
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0" style={{ background: "rgba(15,23,42,0.2)" }} />
        </div>

        {/* Services */}
        <section className="pb-24 max-w-6xl mx-auto px-6">
          <div>
            {SERVICES.map((s, i) => (
              <ScrollReveal key={s.num} delay={i * 0.05}>
                {i === 3 && (
                  <div className="relative w-full my-6 overflow-hidden" style={{ height: "240px" }}>
                    <Image src="/images/v2/b-partner.jpg" alt="かみ合う2つのパズルの立体イラスト（パートナーシップのイメージ）" fill className="object-cover" sizes="100vw" />
                    <div className="absolute inset-0" style={{ background: "rgba(15,23,42,0.2)" }} />
                  </div>
                )}
                <div
                  className="py-12"
                  style={{
                    borderTop: "1px solid #dde0e4",
                  }}
                >
                  <div className="grid lg:grid-cols-[auto_1fr_1fr] gap-8 lg:gap-12">
                    {/* Number */}
                    <div className="lg:w-16">
                      <span
                        className="font-mono text-xs"
                        style={{ color: "#9CA3AF" }}
                      >
                        {s.num}
                      </span>
                    </div>

                    {/* Left: Title + Description */}
                    <div>
                      <h2
                        className="font-black text-[#333333] leading-tight mb-5"
                        style={{ fontSize: "clamp(20px, 2.5vw, 28px)" }}
                      >
                        <Phrase>{s.title}</Phrase>
                      </h2>
                      <p className="text-[#374151] text-sm leading-relaxed mb-5">
                        {s.description}
                      </p>
                      <p className="text-[#6B7280] text-xs leading-relaxed mb-6">
                        対象：{s.target}
                      </p>
                      <Link
                        href={`/services/${s.slug}`}
                        className="inline-flex items-center gap-2 text-xs font-medium transition-colors"
                        style={{ color: "#333333" }}
                      >
                        詳しく見る
                        <svg
                          width="12"
                          height="12"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                          />
                        </svg>
                      </Link>
                    </div>

                    {/* Right: Key Points */}
                    <div>
                      <p
                        className="text-[10px] font-mono tracking-widest text-[#9CA3AF] mb-4 uppercase"
                      >
                        主なサービス内容
                      </p>
                      <ul className="space-y-3">
                        {s.points.map((pt) => (
                          <li
                            key={pt}
                            className="flex items-start gap-3 text-[#374151] text-sm"
                          >
                            <span
                              className="mt-2 shrink-0 block w-1 h-1 rounded-full"
                              style={{ background: "#293540" }}
                            />
                            {pt}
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

        {/* そのほかの事業（軽貨物・太陽光・給湯器・畳）— それぞれ専用サイトで運営 */}
        <section className="pb-24 max-w-6xl mx-auto px-6">
          <ScrollReveal>
            <p
              className="text-[11px] font-semibold tracking-[0.22em] uppercase mb-4"
              style={{ color: "#6B7280" }}
            >
              Other Business
            </p>
            <h2
              className="font-black text-[#333333] leading-tight mb-4"
              style={{ fontSize: "clamp(22px, 2.8vw, 32px)" }}
            >
              <Phrase>そのほかの事業</Phrase>
            </h2>
            <p className="text-[#374151] text-sm leading-relaxed max-w-2xl mb-10">
              Webマーケティングに加えて、軽貨物配送、住宅用太陽光発電の導入サポート、葛飾区の給湯器交換、畳と和室の工事を、それぞれ専用サイトで運営しています。
            </p>
          </ScrollReveal>
          <div className="grid md:grid-cols-2 gap-6">
            {OTHER_BUSINESSES.map((b, i) => (
              <ScrollReveal key={b.key} delay={i * 0.05}>
                <a
                  href={b.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block h-full transition-colors hover:bg-[#f0f1f2]"
                  style={{ border: "1px solid #dde0e4" }}
                >
                  <div className="relative w-full overflow-hidden" style={{ height: "220px" }}>
                    <Image
                      src={b.image}
                      alt={b.imageAlt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0" style={{ background: "rgba(15,23,42,0.15)" }} />
                  </div>
                  <div className="p-7">
                    <span className="font-mono text-xs" style={{ color: "#9CA3AF" }}>
                      {String(SERVICES.length + i + 1).padStart(2, "0")}
                    </span>
                    <h3
                      className="font-black text-[#333333] leading-tight mt-3 mb-3"
                      style={{ fontSize: "clamp(18px, 2vw, 22px)" }}
                    >
                      <Phrase>{b.name}</Phrase>
                    </h3>
                    <p className="text-[#374151] text-sm leading-relaxed mb-5">{b.description}</p>
                    <ul className="flex flex-wrap gap-2 mb-6">
                      {b.tags.map((t) => (
                        <li
                          key={t}
                          className="text-[11px] px-2.5 py-1"
                          style={{ background: "#f0f1f2", border: "1px solid #dde0e4", color: "#374151" }}
                        >
                          {t}
                        </li>
                      ))}
                    </ul>
                    <span className="inline-flex items-center gap-2 text-xs font-medium" style={{ color: "#333333" }}>
                      {b.siteLabel} ↗
                    </span>
                  </div>
                </a>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* Support Overview */}
        <section
          className="py-20"
          style={{ background: "#f0f1f2", borderTop: "1px solid #dde0e4" }}
        >
          <div className="max-w-6xl mx-auto px-6">
            <ScrollReveal>
              <h2
                className="font-bold text-[#333333] text-xl mb-6"
              >
                <Phrase>総合的な支援体制</Phrase>
              </h2>
              <p className="text-[#374151] text-sm leading-relaxed max-w-2xl mb-8">
                6つのサービスは独立した施策としてではなく、相互に連携することでより大きな効果を発揮します。
                MEOとSEOで集客基盤を構築し、AIOで次世代の検索に対応。ホームページ制作でCV率を高め、SNS運用とAI活用で業務を効率化する。
                これが私たちの一気通貫支援です。
              </p>
              <ul className="space-y-3 mb-10">
                {[
                  "集客 → MEO・SEO・AIOで検索全方位をカバー",
                  "制作 → ホームページ制作でCV率を最大化",
                  "拡散 → SNS運用でブランド認知を継続的に積み上げる",
                  "効率化 → AI活用支援で業務コストを削減",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#374151]">
                    <span
                      className="mt-2 shrink-0 block w-1 h-1 rounded-full"
                      style={{ background: "#293540" }}
                    />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium transition-all hover:bg-[#293540] hover:text-white"
                style={{
                  border: "1px solid #333333",
                  color: "#333333",
                }}
              >
                お問い合わせ・ご相談
                <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                </svg>
              </Link>
            </ScrollReveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
