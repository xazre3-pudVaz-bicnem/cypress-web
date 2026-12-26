import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Children, type ReactNode } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FaqSection from "@/components/shared/FaqSection";
import PageContactCTA from "@/components/shared/PageContactCTA";
import RelatedPages from "@/components/shared/RelatedPages";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import { CompareTable, FactRows, GuideHero, GuideSection, LinkRows, MarkList, SourceList, StepList } from "@/components/area/GuideParts";
import CopyButton from "@/components/ui/CopyButton";
import { Phrase } from "@/components/ui/Phrase";
import { Tail } from "@/components/ui/Tail";
import type { BusinessGuide, GuideBlock } from "@/lib/data/industryGuides/types";
import { pageMetadata } from "@/lib/pageMetadata";

const SITE_URL = "https://www.cypress-all.co.jp";
const LINK = /(\[[^\]]+\]\([^)\s]+\))/g;

/** 文章の中の [文字](/リンク先)・[文字](#同じページの場所) だけをリンクにする。表の欄など短い文では short を付けて、語の途中で折り返さないようにする */
function Rich({ text, short = false }: { text: string; short?: boolean }) {
  const parts = text.split(LINK);
  const plain = (s: string, key: number) => (short ? <Phrase key={key}>{s}</Phrase> : key === parts.length - 1 ? <Tail key={key}>{s}</Tail> : s);
  return (
    <>
      {parts.map((part, i) => {
        const m = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(part);
        if (!m) return plain(part, i);
        // 「くわしく」のような短いリンクは、途中で折り返さない。塊（.ib）には、リンクの下線が届かないので、塊にも引く
        const wrap = m[1].length <= 10 ? " whitespace-nowrap" : short ? " [&_.ib]:underline [&_.ib]:underline-offset-4 hover:[&_.ib]:no-underline" : "";
        const className = `font-bold text-[var(--v2-blue)] underline underline-offset-4 hover:no-underline${wrap}`;
        const label = short && m[1].length > 10 ? <Phrase>{m[1]}</Phrase> : m[1];
        return m[2].startsWith("/") || m[2].startsWith("#") ? (
          <Link key={i} href={m[2]} className={className}>
            {label}
          </Link>
        ) : (
          <a key={i} href={m[2]} target="_blank" rel="noopener noreferrer" className={className}>
            {label}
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
          rows={block.rows.map((r) => r.map((c) => (c.includes("](") ? <Rich key={c} text={c} short /> : c)))}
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
    case "samples":
      return (
        <ul className="space-y-4">
          {block.items.map((s) => (
            <li key={s.title} className="rounded-[14px] border border-[var(--v2-line)] bg-white p-5 md:p-6">
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                <h3 className="text-[15px] font-bold leading-[1.7]">
                  <Phrase>{s.title}</Phrase>
                </h3>
                <CopyButton text={s.text} label={`「${s.title}」の例文をコピー`} />
              </div>
              <p className="mt-3 whitespace-pre-line rounded-[10px] bg-[var(--v2-bg)] px-4 py-4 text-[14px] leading-[2] md:px-5">{s.text}</p>
              {s.note && (
                <p className="mt-3 text-[13px] leading-[1.9] text-[var(--v2-ink-sub)]">
                  <Rich text={s.note} />
                </p>
              )}
            </li>
          ))}
        </ul>
      );
    case "box":
      return (
        <div className="rounded-[14px] bg-[var(--v2-blue-pale)] p-6 md:p-8 [&_a]:text-[var(--v2-blue-deep)]">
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

type Crumb = { name: string; href: string };

export function guideMetadata(guide: BusinessGuide): Metadata {
  return pageMetadata({ path: guide.path, title: guide.title, description: guide.description, keywords: guide.keywords, image: guide.image });
}

function faqHeading(guide: BusinessGuide): string {
  if (guide.faqHeading) return guide.faqHeading;
  return guide.path.startsWith("/meo") ? `${guide.label}の、よくある質問` : `${guide.label}の集客の、よくある質問`;
}

/**
 * 手引きのページ。中身は lib/data/industryGuides/（業種ごと）と lib/data/meoGuides/（Googleマップ）。
 * parent はパンくずの上のページ（2つ以上あるときは、上から順に並べる。いちばん上のページでは省く）。
 * before は要点のすぐ後にはさむ区画（道具・金額と期限など。1つめの地はうすい灰色にして、2つ以上はさむときは beforeSections に数を渡す）、
 * children はよくある質問の前にはさむ区画。
 */
export default function GuidePage({
  guide,
  parent,
  before,
  beforeSections = 1,
  children,
}: {
  guide: BusinessGuide;
  parent?: Crumb | Crumb[];
  before?: ReactNode;
  beforeSections?: number;
  children?: ReactNode;
}) {
  // 区画の地の色は、うすい灰色と白を交互にする（children の区画の色は、はさむ側のページで合わせる）
  const gray = (i: number) => (i + (before ? beforeSections : 0)) % 2 === 0;
  const faqAt = guide.sections.length + Children.toArray(children).length;
  const crumbs = [{ name: "ホーム", href: "/" }, ...(parent ? [parent].flat() : []), { name: guide.label }];
  const url = `${SITE_URL}${guide.path}`;
  const pageJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: guide.h1,
        description: guide.description,
        url,
        inLanguage: "ja",
        dateModified: guide.checkedAt,
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      ...(guide.service
        ? [
            {
              "@type": "Service",
              name: guide.service.name,
              serviceType: guide.service.serviceType,
              description: guide.description,
              url,
              provider: { "@id": `${SITE_URL}/#organization` },
              areaServed: guide.service.area ? { "@type": "AdministrativeArea", name: guide.service.area } : { "@type": "Country", name: "Japan" },
            },
          ]
        : []),
    ],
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

        {before}

        {guide.sections.map((s, i) => (
          <GuideSection
            key={s.id}
            id={s.id}
            en={s.en}
            title={s.title}
            wide={s.wide}
            tone={gray(i) ? "gray" : "white"}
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

        {children}

        <FaqSection structuredData items={guide.faq} heading={faqHeading(guide)} bgColor={gray(faqAt) ? "var(--v2-bg)" : "#FFFFFF"} />

        {guide.sources.length > 0 && (
          <SourceList
            sources={guide.sources}
            checkedAt={guide.checkedAt}
            note={guide.sourceNote ?? "法律や業界のきまりは変わることがあります。看板や広告に出す前に、最新の案内と、保健所などの窓口で確かめてください。"}
          />
        )}

        <PageContactCTA heading={guide.cta.heading} body={guide.cta.body} href={guide.cta.href} ctaLabel={guide.cta.label} note={guide.cta.note} />

        <RelatedPages links={guide.related} />
      </main>
      <Footer />
    </>
  );
}
