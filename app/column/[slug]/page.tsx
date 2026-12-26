import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import FaqSection from "@/components/shared/FaqSection";
import PageContactCTA from "@/components/shared/PageContactCTA";
import RelatedPages from "@/components/shared/RelatedPages";
import { ArticleDates, ArticleToc, AuthorNote } from "@/components/shared/ArticleParts";
import { CompareTable } from "@/components/area/GuideParts";
import { ColumnBlocks } from "@/components/column/ColumnBlocks";
import { ALL_COLUMN_TOPICS, getColumnTopicBySlugAll, getAllColumnTopicSlugsAll, type ColumnTopicPage } from "@/lib/data/column";
import { columnCategory } from "@/lib/data/columnCategories";
import { COLUMN_TABLES } from "@/lib/data/columnTables";
import { columnContactType } from "@/lib/columnContact";
import { withSiteName } from "@/lib/pageTitle";
import { Phrase } from "@/components/ui/Phrase";

const SITE = "https://www.cypress-all.co.jp";
const AUTHOR = { "@type": "Organization", "@id": `${SITE}/#organization`, name: "株式会社サイプレス", url: SITE };

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllColumnTopicSlugsAll();
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const topic = getColumnTopicBySlugAll(slug);
  if (!topic) return {};
  return {
    title: withSiteName(topic.title),
    description: topic.metaDescription,
    keywords: [...(topic.primaryKeyword ? [topic.primaryKeyword] : []), columnCategory(topic.category).name, "株式会社サイプレス"],
    authors: [{ name: "株式会社サイプレス", url: `${SITE}/company` }],
    openGraph: {
      title: topic.title,
      description: topic.metaDescription,
      url: `${SITE}/column/${slug}`,
      locale: "ja_JP",
      type: "article",
      publishedTime: topic.publishedAt,
      modifiedTime: topic.updatedAt ?? topic.publishedAt,
      authors: [`${SITE}/company`],
      // アイキャッチのない記事は共有用の標準画像を使う（無いとSNSで画像なしのカードになる）
      images: topic.eyecatchImage
        ? [{ url: topic.eyecatchImage, width: 1200, height: 630, alt: topic.eyecatchAlt }]
        : [{ url: "/hero.jpg", width: 1774, height: 887, alt: "株式会社サイプレス" }],
    },
    twitter: { card: "summary_large_image" },
    alternates: { canonical: `${SITE}/column/${slug}` },
  };
}

/** 検索される言葉の例（1つずつ、枠で囲んで並べる。途中で折り返さない） */
function SearchWords({ words }: { words: string[] }) {
  return (
    <span className="flex flex-wrap gap-x-1.5 gap-y-1.5">
      {words.map((w) => (
        <span key={w} className="rounded-[6px] bg-[var(--v2-bg)] px-2 py-0.5 text-[13px] leading-[1.7]">
          {w}
        </span>
      ))}
    </span>
  );
}

/** 同じ分類のコラムを、自分の次から順に取る（どの記事からも、どこかの記事へ、かたよらずにつながる） */
function sameField(topic: ColumnTopicPage, limit: number): ColumnTopicPage[] {
  const field = columnCategory(topic.category).slug;
  const linked = new Set(topic.related.map((r) => r.href));
  const all = ALL_COLUMN_TOPICS.filter((t) => columnCategory(t.category).slug === field);
  const at = all.findIndex((t) => t.slug === topic.slug);
  return [...all.slice(at + 1), ...all.slice(0, at)].filter((t) => !linked.has(`/column/${t.slug}`)).slice(0, limit);
}

export default async function ColumnArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const topic = getColumnTopicBySlugAll(slug);
  if (!topic) notFound();

  const url = `${SITE}/column/${slug}`;
  const category = columnCategory(topic.category);
  const table = COLUMN_TABLES[slug];
  const modified = topic.updatedAt ?? topic.publishedAt;
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    headline: topic.title,
    description: topic.metaDescription,
    ...(topic.publishedAt && { datePublished: topic.publishedAt }),
    ...(modified && { dateModified: modified }),
    inLanguage: "ja",
    image: `${SITE}${topic.eyecatchImage ?? "/hero.jpg"}`,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    articleSection: category.name,
    author: AUTHOR,
    publisher: AUTHOR,
    url,
    isPartOf: { "@type": "WebSite", "@id": `${SITE}/#website`, url: SITE },
  };

  const toc = [
    ...(table ? [{ id: "table", label: table.heading }] : []),
    ...topic.sections.map((s, i) => ({ id: `sec-${i + 1}`, label: s.heading })),
    ...(topic.faqs.length ? [{ id: "faq", label: "よくある質問" }] : []),
  ];
  const others = sameField(topic, 8);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <BreadcrumbJsonLd
        items={[
          { name: "ホーム", href: "/" },
          { name: "専門コラム", href: "/column" },
          { name: category.name, href: `/column/category/${category.slug}` },
          { name: topic.title },
        ]}
      />
      <Header />
      <main style={{ background: "#FFFFFF", minHeight: "100vh" }}>
        <section data-page-hero="article">
          <div className="mx-auto max-w-[1180px] px-6">
            <nav aria-label="パンくず" className="mb-8 flex flex-wrap items-center gap-2 text-[12px]">
              <Link href="/">ホーム</Link>
              <span aria-hidden>/</span>
              <Link href="/column">専門コラム</Link>
              <span aria-hidden>/</span>
              <Link href={`/column/category/${category.slug}`}>{category.name}</Link>
            </nav>
            <div className="mb-5 flex flex-wrap items-center gap-x-5 gap-y-2">
              <span className="rounded-full border border-white/50 px-3.5 py-1 text-[12px] font-bold">{category.name}</span>
              <ArticleDates published={topic.publishedAt} updated={topic.updatedAt} />
            </div>
            <h1>
              <Phrase>{topic.title}</Phrase>
            </h1>
            <p className="mt-6 max-w-[46em] text-[15px] leading-[2]">{topic.intro}</p>
          </div>
        </section>

        <div className="mx-auto grid max-w-[1180px] gap-10 px-6 pb-20 pt-12 md:pt-16 lg:grid-cols-[minmax(0,1fr)_290px] lg:gap-16">
          <ArticleToc items={toc} />

          {/* min-w-0: 本文に長い URL などの分けられない文字列があっても、列の幅を押し広げない */}
          <article className="min-w-0 lg:col-start-1 lg:row-start-1">
            {table && (
              <div className="mb-14">
                <h2 id="table" className="scroll-mt-24 text-[20px] font-bold leading-[1.6] md:text-[24px]">
                  <Phrase>{table.heading}</Phrase>
                </h2>
                <p className="mb-6 mt-3 text-[15px] leading-[2] md:text-[16px]">{table.intro}</p>
                <CompareTable head={table.head} rows={table.rows.map((r) => r.map((c, i) => (table.head[i] === "探される言葉の例" ? <SearchWords key={i} words={c.split("／")} /> : c)))} caption={table.heading} />
              </div>
            )}
            <div className="space-y-14">
              {topic.sections.map((sec, i) => (
                <div key={sec.heading}>
                  <h2 id={`sec-${i + 1}`} className="mb-5 scroll-mt-24 border-b border-[var(--v2-line)] pb-3 text-[20px] font-bold leading-[1.6] md:text-[24px]">
                    <Phrase>{sec.heading}</Phrase>
                  </h2>
                  <ColumnBlocks body={sec.body} />
                </div>
              ))}
            </div>
            <AuthorNote />
          </article>
        </div>

        {topic.faqs.length > 0 && (
          <div id="faq" className="scroll-mt-16">
            <FaqSection items={topic.faqs} bgColor="var(--v2-bg)" structuredData />
          </div>
        )}

        {topic.related.length > 0 && <RelatedPages heading="この記事とあわせて読むページ" links={topic.related} />}

        <PageContactCTA
          heading="自社の場合はどうか、そのままお聞きください"
          body="記事を読んで気になったことだけでも大丈夫です。いまの状況をお聞きして、何から始めるとよいかを無料でお答えします。"
          href={`/contact?type=${columnContactType(slug, category)}`}
          ctaLabel="無料で相談する"
        />

        {others.length > 0 && (
          <section aria-labelledby="same-field" className="px-[var(--v2-gutter)] py-16 md:py-24">
            <div className="mx-auto max-w-[1180px]">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <h2 id="same-field" className="text-[18px] font-bold leading-[1.6] md:text-[21px]">
                  <Phrase>{`「${category.name}」のほかのコラム`}</Phrase>
                </h2>
                <Link href={`/column/category/${category.slug}`} className="py-2 text-[14px] font-bold text-[var(--v2-blue)] underline underline-offset-4 hover:no-underline">
                  一覧を見る
                </Link>
              </div>
              <ul className="mt-6 grid gap-x-10 border-t border-[var(--v2-line)] md:grid-cols-2">
                {others.map((t) => (
                  <li key={t.slug} className="border-b border-[var(--v2-line)]">
                    <Link href={`/column/${t.slug}`} prefetch={false} className="block py-4 text-[15px] font-bold leading-[1.7] transition-colors hover:text-[var(--v2-blue)]">
                      <Phrase>{t.title}</Phrase>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
