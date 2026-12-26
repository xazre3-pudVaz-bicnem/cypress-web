import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import PageContactCTA from "@/components/shared/PageContactCTA";
import { CaseHeading } from "@/components/cases/CaseParts";
import { Phrase } from "@/components/ui/Phrase";
import { ALL_COLUMN_TOPICS } from "@/lib/data/column";
import { COLUMN_CATEGORIES, columnCategory } from "@/lib/data/columnCategories";

/**
 * 専門コラムの一覧。
 * サーバー側だけで組み立てる（"use client" にしない）。コラムの本文は全部で 3MB 近くあり、画面側の部品から読み込むと、
 * このページだけでなく、メニューからリンクしている全ページで 866KB の JS を先読みしてしまう（2026-12-26 まで起きていた）。
 */

/** 一覧に、はじめから出しておく本数（残りは「ほかの◯本」を開くと出る。HTML にははじめから入っている） */
const FIRST = 10;

/** 題材ごとの、くわしい解説のページ（コラムより先に読んでほしいもの） */
const GUIDES = [
  { href: "/meo", label: "Googleマップ（MEO）" },
  { href: "/seo", label: "検索（SEO）" },
  { href: "/aio", label: "AI検索（AIO）" },
  { href: "/web-design", label: "ホームページ制作" },
  { href: "/sns", label: "SNSの運用" },
  { href: "/industries", label: "業種ごとの進め方" },
];

const OTHER_WAYS = [
  { href: "/problems", label: "お悩みから探す" },
  { href: "/goals", label: "目的から探す" },
  { href: "/checklist", label: "チェックリスト" },
  { href: "/glossary", label: "用語集" },
  { href: "/blog", label: "ブログ（毎日更新）" },
];

type Item = { slug: string; title: string; category: string; date: string };

const ITEMS: Item[] = [
  ...ALL_COLUMN_TOPICS.map((t) => ({ slug: t.slug, title: t.title, category: columnCategory(t.category).slug, date: t.updatedAt || t.publishedAt || "" })),
].sort((a, b) => b.date.localeCompare(a.date));

const SECTIONS = COLUMN_CATEGORIES.map((c) => ({ ...c, items: ITEMS.filter((i) => i.category === c.slug) }));

function ColumnLinks({ items }: { items: Item[] }) {
  return (
    <ul className="grid gap-x-10 md:grid-cols-2">
      {items.map((i) => (
        <li key={i.slug} className="border-b border-[var(--v2-line)]">
          {/* 数百本のリンクを先読みしない */}
          <Link href={`/column/${i.slug}`} prefetch={false} className="group flex items-start justify-between gap-4 py-4 text-[15px] font-bold leading-[1.7] transition-colors hover:text-[var(--v2-blue)]">
            <span>
              <Phrase>{i.title}</Phrase>
            </span>
            <span aria-hidden className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[var(--v2-blue-pale)] text-[var(--v2-blue)] transition-transform duration-500 group-hover:translate-x-1">
              <svg width="8" height="8" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M1.5 5h7M5.5 2l3 3-3 3" />
              </svg>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function ColumnPage() {
  return (
    <>
      <Header />
      <main style={{ background: "#FFFFFF", minHeight: "100vh" }}>
        <section data-page-hero className="pt-32 pb-12">
          <div className="max-w-6xl mx-auto px-6">
            <BreadcrumbJsonLd items={[{ name: "ホーム", href: "/" }, { name: "専門コラム" }]} />
            <nav className="flex items-center gap-2 text-[12px] mb-8">
              <Link href="/" className="transition-colors">
                ホーム
              </Link>
              <span>/</span>
              <span>専門コラム</span>
            </nav>
            <p>Expert Column</p>
            <h1><Phrase>専門コラム</Phrase></h1>
            <p className="max-w-xl">
              Googleマップ・検索・ホームページ・SNSの集客について、自社で取り組むときの手順と考え方をまとめています。全{ITEMS.length}本です。
            </p>
          </div>
        </section>

        <section className="px-[var(--v2-gutter)] pt-14 md:pt-20">
          <div className="mx-auto max-w-[1180px]">
            <nav aria-label="コラムの題材">
              <ul className="flex flex-wrap gap-2.5">
                {SECTIONS.map((s) => (
                  <li key={s.slug}>
                    <a href={`#${s.slug}`} className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--v2-line)] bg-white px-5 text-[14px] font-bold transition-colors hover:border-[var(--v2-blue)] hover:text-[var(--v2-blue)]">
                      {s.name}
                      <span className="text-[12px] font-medium text-[var(--v2-ink-sub)]">{s.items.length}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            {[
              { name: "題材ごとの解説のページ", links: GUIDES },
              { name: "ほかの探し方", links: OTHER_WAYS },
            ].map((row) => (
              <div key={row.name} className="mt-8">
                <p className="text-[13px] font-bold text-[var(--v2-ink-sub)]">{row.name}</p>
                <ul className="mt-2 flex flex-wrap gap-x-6 gap-y-2">
                  {row.links.map((o) => (
                    <li key={o.href}>
                      <Link href={o.href} className="inline-block py-1.5 text-[14px] font-bold text-[var(--v2-blue)] underline underline-offset-4">
                        {o.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {SECTIONS.map((s) => (
          <section key={s.slug} id={s.slug} className="scroll-mt-20 px-[var(--v2-gutter)] pt-16 md:pt-24">
            <div className="mx-auto max-w-[1180px]">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <CaseHeading en={s.en}>{s.name}</CaseHeading>
                <Link href={`/column/category/${s.slug}`} className="py-2 text-[14px] font-bold text-[var(--v2-blue)] underline underline-offset-4">
                  説明つきの一覧を見る
                </Link>
              </div>
              <div className="mt-6 border-t border-[var(--v2-line)]">
                <ColumnLinks items={s.items.slice(0, FIRST)} />
                {s.items.length > FIRST && (
                  <details className="group/more">
                    <summary className="mt-5 inline-flex min-h-[44px] cursor-pointer list-none items-center rounded-full border border-[var(--v2-blue)] px-6 text-[14px] font-bold text-[var(--v2-blue)] transition-colors hover:bg-[var(--v2-blue)] hover:text-white [&::-webkit-details-marker]:hidden">
                      <span className="group-open/more:hidden">ほかの{s.items.length - FIRST}本を見る</span>
                      <span className="hidden group-open/more:inline">閉じる</span>
                    </summary>
                    <div className="mt-5 border-t border-[var(--v2-line)]">
                      <ColumnLinks items={s.items.slice(FIRST)} />
                    </div>
                  </details>
                )}
              </div>
            </div>
          </section>
        ))}

        <div className="pt-20 md:pt-28">
          <PageContactCTA
            heading="読んで気になったことは、そのままご相談ください"
            body="「自分のお店の場合はどうか」「何から始めるとよいか」のようなご質問だけでも大丈夫です。いまの状況をお聞きして、必要なことだけをお伝えします。"
            ctaLabel="無料で相談する"
          />
        </div>
      </main>
      <Footer />
    </>
  );
}
