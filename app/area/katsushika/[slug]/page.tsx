import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FaqSection from "@/components/shared/FaqSection";
import RelatedPages from "@/components/shared/RelatedPages";
import PageContactCTA from "@/components/shared/PageContactCTA";
import { getAreaSubPagesByArea, getAreaSubPage } from "@/lib/data/areaSubPages";
import { Phrase } from "@/components/ui/Phrase";

const AREA = "katsushika";
const AREA_LABEL = "葛飾区";
const AREA_HREF = "/area/katsushika";
const BASE = "https://www.cypress-all.co.jp";

// 専用ページ（静的ルート）を持つslugは除外する
const STATIC_ROUTE_SLUGS = ["web-design"];

export async function generateStaticParams() {
  return getAreaSubPagesByArea(AREA)
    .filter((p) => !STATIC_ROUTE_SLUGS.includes(p.slug))
    .map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = getAreaSubPage(AREA, slug);
  if (!page) return {};
  return {
    title: `${page.title}｜地域密着の集客支援｜株式会社サイプレス`,
    description: page.metaDescription,
    openGraph: {
      title: `${page.title}｜地域密着の集客支援｜株式会社サイプレス`,
      description: page.metaDescription,
      images: [{ url: "/hero.jpg", width: 1200, height: 630 }],
      locale: "ja_JP",
      type: "website",
    },
    twitter: { card: "summary_large_image" },
    alternates: { canonical: `${BASE}${AREA_HREF}/${slug}` },
  };
}

export default async function AreaSubPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = getAreaSubPage(AREA, slug);
  if (!page) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "ホーム", item: `${BASE}/` },
          { "@type": "ListItem", position: 2, name: "対応エリア", item: `${BASE}/area` },
          { "@type": "ListItem", position: 3, name: AREA_LABEL, item: `${BASE}${AREA_HREF}` },
          { "@type": "ListItem", position: 4, name: page.title, item: `${BASE}${AREA_HREF}/${slug}` },
        ],
      },
      {
        "@type": "LocalBusiness",
        "@id": `${BASE}${AREA_HREF}/${slug}#localbusiness`,
        name: "株式会社サイプレス",
        alternateName: "Cypress",
        url: `${BASE}${AREA_HREF}/${slug}`,
        description: page.metaDescription,
        address: {
          "@type": "PostalAddress",
          addressCountry: "JP",
          postalCode: "125-0061",
          addressRegion: "東京都",
          addressLocality: "葛飾区",
          streetAddress: "亀有3-16-14-201",
        },
        email: "info@cypress-all.co.jp",
        areaServed: [
          { "@type": "AdministrativeArea", name: "東京都葛飾区" },
          { "@type": "AdministrativeArea", name: "東京都足立区" },
          { "@type": "AdministrativeArea", name: "東京都江戸川区" },
          { "@type": "AdministrativeArea", name: "東京都墨田区" },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: page.faqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main>
        <section data-page-hero style={{ background: "#f0f1f2", paddingTop: "128px", paddingBottom: "64px" }}>
          <div style={{ maxWidth: "72rem", margin: "0 auto", padding: "0 24px" }}>
            <nav style={{ fontSize: "12px", color: "#9ca3af", marginBottom: "24px" }}>
              <Link href="/" style={{ color: "#6B7280" }}>ホーム</Link>
              <span style={{ margin: "0 8px" }}>/</span>
              <Link href="/area" style={{ color: "#6B7280" }}>エリア別</Link>
              <span style={{ margin: "0 8px" }}>/</span>
              <Link href={AREA_HREF} style={{ color: "#6B7280" }}>{AREA_LABEL}</Link>
              <span style={{ margin: "0 8px" }}>/</span>
              <span style={{ color: "#333333" }}>{page.title}</span>
            </nav>
            <span style={{ display: "inline-block", fontSize: "11px", color: "#9ca3af", background: "#dde0e4", padding: "3px 10px", marginBottom: "16px", fontFamily: "var(--font-display)", letterSpacing: "0.1em" }}>
              {AREA_LABEL}
            </span>
            <p style={{ fontFamily: "var(--font-display)", letterSpacing: "0.25em", color: "#9ca3af", fontSize: "11px", marginBottom: "12px" }}>{page.titleEn}</p>
            <h1 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(24px,3.5vw,42px)", color: "#333333", fontWeight: 700, lineHeight: 1.3 }}>
              <Phrase>{page.title}</Phrase>
            </h1>
            <p style={{ fontSize: "15px", lineHeight: "1.9", color: "#374151", marginTop: "20px", maxWidth: "680px" }}>
              {page.intro}
            </p>
          </div>
        </section>

        <section style={{ background: "#ffffff", padding: "80px 0" }}>
          <div style={{ maxWidth: "72rem", margin: "0 auto", padding: "0 24px" }}>
            <p style={{ fontFamily: "var(--font-display)", letterSpacing: "0.25em", color: "#9ca3af", fontSize: "11px", marginBottom: "12px" }}>Our Approach</p>
            <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(20px,2.8vw,28px)", color: "#333333", fontWeight: 700, marginBottom: "48px" }}>
              <Phrase>{AREA_LABEL}ならではの対策ポイント</Phrase>
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(300px,100%), 1fr))", gap: "1px", background: "#dde0e4" }}>
              {page.points.map((pt) => (
                <div key={pt.num} style={{ background: "#ffffff", padding: "32px" }}>
                  <p style={{ fontFamily: "var(--font-display)", letterSpacing: "0.2em", fontSize: "11px", color: "#9ca3af", marginBottom: "12px" }}>{pt.num}</p>
                  <p style={{ fontFamily: "var(--font-serif)", fontSize: "16px", color: "#333333", fontWeight: 700, marginBottom: "10px", lineHeight: 1.5 }}>{pt.title}</p>
                  <p style={{ fontSize: "14px", color: "#374151", lineHeight: "1.9" }}>{pt.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 葛飾区の関連専門ページへの導線 */}
        <section style={{ background: "#f0f1f2", padding: "64px 0" }}>
          <div style={{ maxWidth: "72rem", margin: "0 auto", padding: "0 24px" }}>
            <p style={{ fontFamily: "var(--font-display)", letterSpacing: "0.25em", color: "#9ca3af", fontSize: "11px", marginBottom: "12px" }}>Katsushika Services</p>
            <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(18px,2.4vw,24px)", color: "#333333", fontWeight: 700, marginBottom: "24px" }}>
              <Phrase>葛飾区のWeb集客 — 専門ページ</Phrase>
            </h2>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
              {[
                { label: "葛飾区のホームページ制作", href: "/area/katsushika/web-design" },
                { label: "葛飾区のSEO対策", href: "/area/katsushika/seo" },
                { label: "葛飾区のMEO対策", href: "/area/katsushika/meo" },
                { label: "葛飾区のHP制作・補助金活用", href: "/area/katsushika/web-design-subsidy" },
                { label: "葛飾区の集客支援トップ", href: "/area/katsushika" },
              ].map((l) => (
                <Link key={l.href} href={l.href} style={{
                  fontSize: "13px", color: "#374151", textDecoration: "none",
                  padding: "8px 16px", border: "1px solid #dde0e4", background: "#FFFFFF",
                  letterSpacing: "0.02em",
                }}>
                  {l.label} →
                </Link>
              ))}
            </div>
          </div>
        </section>

        <FaqSection items={page.faqs} bgColor="#ffffff" />
        <RelatedPages links={page.related} />
        <PageContactCTA
          heading={`${AREA_LABEL}での集客はサイプレスへ`}
          body={`${AREA_LABEL}拠点のサイプレスが、地域特性を踏まえた集客支援を提供します。訪問相談・お見積もりは無料です。お気軽にご相談ください。`}
        />
      </main>
      <Footer />
    </>
  );
}
