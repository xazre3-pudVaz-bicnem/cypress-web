import type { ReactNode } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FaqSection from "@/components/shared/FaqSection";
import PageContactCTA from "@/components/shared/PageContactCTA";
import RelatedPages from "@/components/shared/RelatedPages";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import { GuideHero, SourceList } from "@/components/area/GuideParts";
import { AI_SEARCH_CHECKED_AT } from "@/lib/data/aiSearch";
import type { Source } from "@/lib/data/katsushikaPrograms";

interface Props {
  /** /aio/◯◯ のような、このページのパス */
  path: string;
  en: string;
  title: string;
  lead: string;
  description: string;
  /** パンくず（ホームと、このページの間に入るページ） */
  parents?: { name: string; href: string }[];
  /** パンくずの最後に出す、短い名前 */
  crumb: string;
  faq: { q: string; a: string }[];
  sources: Source[];
  related: { href: string; label: string; desc?: string }[];
  /** お問い合わせの帯。type は、フォームで最初に選んでおく用件（lib/contact.ts） */
  cta: { heading: string; body: string; type?: "aio" | "seo"; label?: string };
  /** 出典の前に置く区画（事例など） */
  before?: ReactNode;
  children: ReactNode;
}

/** AI 検索・構造化データの案内ページの共通の枠（冒頭・よくある質問・関連ページ・お問い合わせ・出典） */
export default function AiPage({
  path,
  en,
  title,
  lead,
  description,
  parents = [{ name: "AI検索対策（AIO）", href: "/aio" }],
  crumb,
  faq,
  sources,
  related,
  cta,
  before,
  children,
}: Props) {
  const url = `https://www.cypress-all.co.jp${path}`;
  const crumbs = [{ name: "ホーム", href: "/" }, ...parents, { name: crumb }];
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: title,
            description,
            url,
            inLanguage: "ja",
            dateModified: AI_SEARCH_CHECKED_AT,
            publisher: { "@id": "https://www.cypress-all.co.jp/#organization" },
          }),
        }}
      />
      <BreadcrumbJsonLd items={crumbs} />
      <Header />
      <main>
        <GuideHero en={en} title={title} lead={lead} crumbs={crumbs} />
        {children}
        {before}
        <FaqSection items={faq} bgColor="#FFFFFF" />
        <RelatedPages links={related} />
        <PageContactCTA heading={cta.heading} body={cta.body} href={`/contact?type=${cta.type ?? "aio"}`} ctaLabel={cta.label ?? "AI検索について相談する"} />
        <SourceList sources={sources} checkedAt={AI_SEARCH_CHECKED_AT} note="各社の仕様は変わることがあります。設定を変える前に、最新の案内をご覧ください。" />
      </main>
      <Footer />
    </>
  );
}
