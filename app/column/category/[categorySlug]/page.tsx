import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import PageContactCTA from "@/components/shared/PageContactCTA";
import { GuideHero, LinkRows } from "@/components/area/GuideParts";
import { ArticleDates } from "@/components/shared/ArticleParts";
import { ALL_COLUMN_TOPICS, getColumnTopicBySlugAll, type ColumnTopicPage } from "@/lib/data/column";
import { COLUMN_CATEGORIES, columnCategory } from "@/lib/data/columnCategories";
import { withSiteName } from "@/lib/pageTitle";
import { Phrase } from "@/components/ui/Phrase";

const SITE = "https://www.cypress-all.co.jp";

export const dynamicParams = false;

export function generateStaticParams() {
  return COLUMN_CATEGORIES.map((c) => ({ categorySlug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ categorySlug: string }> }): Promise<Metadata> {
  const { categorySlug } = await params;
  const cat = COLUMN_CATEGORIES.find((c) => c.slug === categorySlug);
  if (!cat) return {};
  const title = withSiteName(cat.title);
  return {
    title,
    description: cat.description,
    keywords: [cat.name, "Web集客", "株式会社サイプレス"],
    alternates: { canonical: `${SITE}/column/category/${cat.slug}` },
    openGraph: {
      title,
      description: cat.description,
      url: `${SITE}/column/category/${cat.slug}`,
      locale: "ja_JP",
      type: "website",
      images: [{ url: "/hero.jpg", width: 1774, height: 887, alt: "株式会社サイプレス" }],
    },
    twitter: { card: "summary_large_image" },
  };
}

/** 一覧に添える説明（文の途中で切らず、はじめの1〜2文にする） */
function summary(topic: ColumnTopicPage): string {
  const s = topic.metaDescription.split(/(?<=。)/);
  let out = s[0] ?? "";
  for (const next of s.slice(1)) {
    if (out.length + next.length > 110) break;
    out += next;
  }
  return out;
}

export default async function ColumnCategoryPage({ params }: { params: Promise<{ categorySlug: string }> }) {
  const { categorySlug } = await params;
  const cat = COLUMN_CATEGORIES.find((c) => c.slug === categorySlug);
  if (!cat) notFound();

  const topics = ALL_COLUMN_TOPICS.filter((t) => columnCategory(t.category).slug === cat.slug).sort((a, b) =>
    (b.updatedAt || b.publishedAt || "").localeCompare(a.updatedAt || a.publishedAt || ""),
  );
  const start = cat.start.flatMap((s) => {
    if ("href" in s) return [s];
    const topic = getColumnTopicBySlugAll(s.slug);
    return topic ? [{ href: `/column/${topic.slug}`, title: topic.title, why: s.why }] : [];
  });

  return (
    <>
      <Header />
      <main style={{ background: "#FFFFFF", minHeight: "100vh" }}>
        <BreadcrumbJsonLd items={[{ name: "ホーム", href: "/" }, { name: "専門コラム", href: "/column" }, { name: cat.name }]} />
        <GuideHero
          en={cat.en}
          title={`${cat.name}のコラム`}
          lead={`${cat.lead}全${topics.length}本です。`}
          crumbs={[{ name: "ホーム", href: "/" }, { name: "専門コラム", href: "/column" }, { name: cat.name }]}
        />

        <div className="mx-auto max-w-[1180px] px-6 pt-10 md:pt-14">
          <nav aria-label="コラムの分類">
            <ul className="flex flex-wrap gap-2.5">
              {COLUMN_CATEGORIES.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/column/category/${c.slug}`}
                    aria-current={c.slug === cat.slug ? "page" : undefined}
                    className="inline-flex min-h-[44px] items-center rounded-full border border-[var(--v2-line)] bg-white px-5 text-[14px] font-bold transition-colors hover:border-[var(--v2-blue)] hover:text-[var(--v2-blue)] aria-[current=page]:border-[var(--v2-blue)] aria-[current=page]:bg-[var(--v2-blue)] aria-[current=page]:text-white"
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <h2 className="mt-14 text-[20px] font-bold leading-[1.6] md:mt-20 md:text-[24px]">
            <Phrase>{`はじめに読む${start.length}本`}</Phrase>
          </h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {start.map(({ href, title, why }) => (
              <li key={href}>
                <Link href={href} className="group flex h-full flex-col rounded-[14px] bg-[var(--v2-blue-pale)] px-6 py-6">
                  <span className="text-[13px] font-bold leading-[1.7] text-[var(--v2-blue-deep)]">
                    <Phrase>{why}</Phrase>
                  </span>
                  <span className="mt-2 text-[17px] font-bold leading-[1.7] transition-colors group-hover:text-[var(--v2-blue)]">
                    <Phrase>{title}</Phrase>
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <h2 className="mt-14 text-[20px] font-bold leading-[1.6] md:mt-20 md:text-[24px]">
            <Phrase>{`「${cat.name}」のコラム 全${topics.length}本`}</Phrase>
          </h2>
          <ul className="mt-6 border-t border-[var(--v2-line)]">
            {topics.map((t) => (
              <li key={t.slug} className="border-b border-[var(--v2-line)] py-7">
                <h3 className="text-[17px] font-bold leading-[1.7] md:text-[19px]">
                  <Link href={`/column/${t.slug}`} prefetch={false} className="transition-colors hover:text-[var(--v2-blue)]">
                    <Phrase>{t.title}</Phrase>
                  </Link>
                </h3>
                <p className="mt-2 max-w-[52em] text-[14px] leading-[1.95] text-[var(--v2-ink-sub)] md:text-[15px]">{summary(t)}</p>
                <div className="mt-2 text-[var(--v2-ink-sub)]">
                  <ArticleDates published={t.publishedAt} updated={t.updatedAt} />
                </div>
              </li>
            ))}
          </ul>

          <div className="mb-20 mt-14 md:mb-28">
            <LinkRows
              links={[
                { href: cat.service.href, title: cat.service.label, body: "サイプレスで承っている内容と、進め方をまとめたページです。" },
                { href: "/column", title: "すべてのコラム", body: "ほかの分類のコラムも、題名の一覧から探せます。" },
              ]}
            />
          </div>
        </div>

        <PageContactCTA
          heading="読んで気になったことは、そのままご相談ください"
          body="「自分のお店の場合はどうか」「何から始めるとよいか」のようなご質問だけでも大丈夫です。いまの状況をお聞きして、必要なことだけをお伝えします。"
          href={cat.contact === "general" ? "/contact" : `/contact?type=${cat.contact}`}
          ctaLabel="無料で相談する"
        />
      </main>
      <Footer />
    </>
  );
}
