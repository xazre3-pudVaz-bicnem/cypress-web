import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FaqSection from "@/components/shared/FaqSection";
import PageContactCTA from "@/components/shared/PageContactCTA";
import RelatedPages from "@/components/shared/RelatedPages";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import { CompareTable, FactRows, GuideHero, GuideSection, LinkRows, MarkList, SourceList, StepList } from "@/components/area/GuideParts";
import { Phrase } from "@/components/ui/Phrase";
import type { BusinessGuide, GuideBlock } from "@/lib/data/industryGuides/types";
import { pageMetadata } from "@/lib/pageMetadata";

const SITE_URL = "https://www.cypress-all.co.jp";
const LINK = /(\[[^\]]+\]\([^)\s]+\))/g;

/** 文章の中の [文字](/リンク先) だけをリンクにする */
function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(LINK).map((part, i) => {
        const m = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(part);
        if (!m) return part;
        const className = "font-bold text-[var(--v2-blue)] underline underline-offset-4 hover:no-underline";
        return m[2].startsWith("/") ? (
          <Link key={i} href={m[2]} className={className}>
            {m[1]}
          </Link>
        ) : (
          <a key={i} href={m[2]} target="_blank" rel="noopener noreferrer" className={className}>
            {m[1]}
          </a>
        );
      })}
    </>
  );
}

function Block({ block }: { block: GuideBlock }) {
  switch (block.kind) {
    case "text":
      return (
        <div className="max-w-[46em] space-y-4 text-[15px] leading-[2]">
          {block.paras.map((p) => (
            <p key={p}>
              <Rich text={p} />
            </p>
          ))}
        </div>
      );
    case "table":
      return (
        <CompareTable
          caption={block.caption}
          head={block.head}
          // リンクの無い欄は、文字のまま渡す（部品の側で、語の途中で折り返さないようにしている）
          rows={block.rows.map((r) => r.map((c) => (c.includes("](") ? <Rich key={c} text={c} /> : c)))}
        />
      );
    case "marks":
      return (
        <div className="grid items-start gap-4 lg:grid-cols-2">
          <MarkList kind="yes" title={block.yes.title} items={block.yes.items.map((t) => <Rich key={t} text={t} />)} />
          <MarkList kind="no" title={block.no.title} items={block.no.items.map((t) => <Rich key={t} text={t} />)} />
        </div>
      );
    case "facts":
      return <FactRows rows={block.rows.map((r) => ({ label: r.label, value: <Rich text={r.value} />, note: r.note ? <Rich text={r.note} /> : undefined }))} />;
    case "steps":
      return <StepList steps={block.steps.map((s) => ({ title: s.title, when: s.when, body: <Rich text={s.body} /> }))} />;
    case "links":
      return <LinkRows links={block.links} />;
    case "box":
      return (
        <div className="rounded-[14px] bg-[var(--v2-blue-pale)] p-6 md:p-8">
          <p className="text-[16px] font-bold leading-[1.7]">
            <Phrase>{block.title}</Phrase>
          </p>
          <p className="mt-2 text-[14px] leading-[2]">
            <Rich text={block.body} />
          </p>
        </div>
      );
  }
}

export function guideMetadata(guide: BusinessGuide): Metadata {
  return pageMetadata({ path: guide.path, title: guide.title, description: guide.description, keywords: guide.keywords, image: guide.image });
}

/** 業種ごとの手引きのページ。中身は lib/data/industryGuides/ */
export default function GuidePage({ guide, parent }: { guide: BusinessGuide; parent: { name: string; href: string } }) {
  const crumbs = [{ name: "ホーム", href: "/" }, parent, { name: guide.label }];
  const pageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: guide.h1,
    description: guide.description,
    url: `${SITE_URL}${guide.path}`,
    inLanguage: "ja",
    dateModified: guide.checkedAt,
    publisher: { "@id": `${SITE_URL}/#organization` },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageJsonLd) }} />
      <BreadcrumbJsonLd items={crumbs} />
      <Header />
      <main>
        <GuideHero en={guide.en} title={guide.h1} lead={guide.lead} crumbs={crumbs} />

        <section aria-labelledby="points" className="bg-white py-14 md:py-20">
          <div className="mx-auto grid max-w-[1180px] gap-8 px-6 md:grid-cols-[1fr_1.15fr] md:items-center md:gap-14">
            <Image
              src={`/images/v2/${guide.image}.jpg`}
              alt={guide.imageAlt}
              width={1200}
              height={800}
              sizes="(min-width: 768px) 520px, 100vw"
              className="aspect-[3/2] w-full rounded-[14px] object-cover"
            />
            <div>
              <h2 id="points" className="text-[17px] font-bold leading-[1.6] md:text-[20px]">
                <Phrase>このページの要点</Phrase>
              </h2>
              <ul className="mt-5 border-t border-[var(--v2-line)]">
                {guide.points.map((p) => (
                  <li key={p} className="flex gap-4 border-b border-[var(--v2-line)] py-4 text-[15px] leading-[1.9]">
                    <span aria-hidden className="mt-[0.55em] h-2 w-2 shrink-0 rounded-full bg-[var(--v2-blue)]" />
                    <span>
                      <Rich text={p} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {guide.sections.map((s, i) => (
          <GuideSection
            key={s.id}
            id={s.id}
            en={s.en}
            title={s.title}
            wide={s.wide}
            tone={i % 2 === 0 ? "gray" : "white"}
            intro={
              s.intro && (
                <>
                  {s.intro.map((p) => (
                    <p key={p}>
                      <Rich text={p} />
                    </p>
                  ))}
                </>
              )
            }
          >
            <div className="space-y-6">
              {s.blocks.map((b, j) => (
                <Block key={j} block={b} />
              ))}
            </div>
          </GuideSection>
        ))}

        <FaqSection structuredData items={guide.faq} heading={guide.path.startsWith("/meo/") ? `${guide.label}の、よくある質問` : `${guide.label}の集客の、よくある質問`} bgColor={guide.sections.length % 2 === 0 ? "var(--v2-bg)" : "#FFFFFF"} />

        <SourceList
          sources={guide.sources}
          checkedAt={guide.checkedAt}
          note="法律や業界のきまりは変わることがあります。看板や広告に出す前に、最新の案内と、保健所などの窓口で確かめてください。"
        />

        <PageContactCTA heading={guide.cta.heading} body={guide.cta.body} />

        <RelatedPages links={guide.related} />
      </main>
      <Footer />
    </>
  );
}
