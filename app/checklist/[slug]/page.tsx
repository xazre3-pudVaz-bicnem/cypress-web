import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FaqSection from "@/components/shared/FaqSection";
import RelatedPages from "@/components/shared/RelatedPages";
import PageContactCTA from "@/components/shared/PageContactCTA";
import { checklistPages } from "@/lib/data/checklistPages";

import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import { Phrase } from "@/components/ui/Phrase";
export async function generateStaticParams() {
  return checklistPages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = checklistPages.find((p) => p.slug === slug);
  if (!page) return {};
  return {
    title: `${page.title}｜チェックリスト｜株式会社サイプレス`,
    description: page.metaDescription,
    openGraph: {
      title: `${page.title}｜チェックリスト`,
      description: page.metaDescription,
      locale: "ja_JP",
      type: "website",
      images: [{ url: "/hero.jpg", width: 1774, height: 887, alt: "株式会社サイプレス" }],
    },
    twitter: { card: "summary_large_image" },
    alternates: { canonical: `https://www.cypress-all.co.jp/checklist/${slug}` },
  };
}

export default async function ChecklistSlugPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = checklistPages.find((p) => p.slug === slug);
  if (!page) notFound();

  const totalItems = page.sections.reduce((acc, s) => acc + s.items.length, 0);

  const faqJsonLd = page.faqs.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: page.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  } : null;

  return (
    <>
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}
      <Header />
      <main>
        {/* Hero */}
        <section data-page-hero style={{ background: "#f0f1f2", paddingTop: "128px", paddingBottom: "64px" }}>
          <div style={{ maxWidth: "72rem", margin: "0 auto", padding: "0 24px" }}>
            <BreadcrumbJsonLd items={[{ name: "ホーム", href: "/" }, { name: "チェックリスト", href: "/checklist" }, { name: page.title }]} />
            <nav style={{ fontSize: "12px", color: "#9ca3af", marginBottom: "24px" }}>
              <Link href="/" style={{ color: "#6B7280" }}>ホーム</Link>
              <span style={{ margin: "0 8px" }}>/</span>
              <Link href="/checklist" style={{ color: "#6B7280" }}>チェックリスト</Link>
              <span style={{ margin: "0 8px" }}>/</span>
              <span style={{ color: "#333333" }}>{page.title}</span>
            </nav>
            <p style={{ fontFamily: "var(--font-display)", letterSpacing: "0.25em", color: "#9ca3af", fontSize: "11px", marginBottom: "12px" }}>{page.titleEn}</p>
            <h1 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(24px,3.5vw,42px)", color: "#333333", fontWeight: 700, lineHeight: 1.3 }}>
              <Phrase>{page.title}</Phrase>
            </h1>
            <p style={{ fontSize: "15px", lineHeight: "1.9", color: "#374151", marginTop: "20px", maxWidth: "680px" }}>
              {page.intro}
            </p>
            <p style={{ fontSize: "13px", color: "#9ca3af", marginTop: "16px" }}>
              全 {totalItems} 項目
            </p>
          </div>
        </section>

        {/* Checklist Sections */}
        <section style={{ background: "#ffffff", padding: "80px 0" }}>
          <div style={{ maxWidth: "72rem", margin: "0 auto", padding: "0 24px" }}>
            <div style={{ maxWidth: "800px" }}>
              {page.sections.map((section, si) => (
                <div key={si} style={{ marginBottom: "48px" }}>
                  <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(16px,2vw,20px)", color: "#333333", fontWeight: 700, marginBottom: "16px", paddingBottom: "12px", borderBottom: "2px solid #333333" }}>
                    <Phrase>{section.heading}</Phrase>
                  </h2>
                  <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                    {section.items.map((item, ii) => (
                      <li key={ii} style={{ display: "flex", alignItems: "flex-start", gap: "12px", padding: "14px 0", borderBottom: "1px solid #dde0e4" }}>
                        <span style={{
                          flexShrink: 0,
                          width: "20px",
                          height: "20px",
                          border: "1.5px solid #dde0e4",
                          marginTop: "2px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }} aria-hidden="true">
                          <svg width="10" height="10" fill="none" viewBox="0 0 24 24" stroke="#dde0e4" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                          </svg>
                        </span>
                        <div>
                          <p style={{ fontSize: "14px", color: "#333333", lineHeight: "1.7", fontWeight: 500 }}>{item.text}</p>
                          {item.note && (
                            <p style={{ fontSize: "12px", color: "#9ca3af", marginTop: "4px" }}>{item.note}</p>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <FaqSection items={page.faqs} bgColor="#f0f1f2" />
        <RelatedPages links={page.related} />
        <PageContactCTA
          heading="チェックリストの実施を支援します"
          body="自社での実施が難しい項目はサイプレスにお任せください。専門家が対応します。"
        />
      </main>
      <Footer />
    </>
  );
}
