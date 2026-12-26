import Link from "next/link";
import type { ReactNode } from "react";
import { Phrase } from "@/components/ui/Phrase";
import { Tail } from "@/components/ui/Tail";
import { jaDate, type ProgramStatus, type Source } from "@/lib/data/katsushikaPrograms";

/**
 * 手引きのページ（葛飾区の補助・創業、AI検索、構造化データ）の部品。
 * 見た目は、事例のページ（components/cases/CaseParts.tsx）や FAQ と同じ：英字の大見出し＋日本語の h2、細い線の表、角丸の白い箱。
 */

/** 冒頭（パンくず・英字・h1・はじめの文） */
export function GuideHero({ en, title, lead, crumbs }: { en: string; title: string; lead: string; crumbs: { name: string; href?: string }[] }) {
  return (
    <section data-page-hero>
      <div className="mx-auto max-w-[1180px] px-6">
        <nav aria-label="パンくず" className="mb-8 flex flex-wrap items-center gap-2 text-[12px]">
          {crumbs.map((c, i) => (
            <span key={c.name} className="flex items-center gap-2">
              {i > 0 && <span aria-hidden>/</span>}
              {c.href ? <Link href={c.href}>{c.name}</Link> : <span>{c.name}</span>}
            </span>
          ))}
        </nav>
        <p>{en}</p>
        <h1>
          <Phrase>{title}</Phrase>
        </h1>
        <p className="max-w-[42em] text-[15px] leading-[2]">
          <Tail>{lead}</Tail>
        </p>
      </div>
    </section>
  );
}

/** 区画（左に見出し、右に中身。スマホでは縦に並ぶ） */
export function GuideSection({
  id,
  en,
  title,
  intro,
  tone = "white",
  wide = false,
  children,
}: {
  id: string;
  en: string;
  title: string;
  intro?: ReactNode;
  tone?: "white" | "gray";
  /** 見出しを上に置いて、中身を全幅にする（表・比較のとき） */
  wide?: boolean;
  children: ReactNode;
}) {
  const heading = (
    <div>
      <p className="v2-display text-[clamp(36px,4.4vw,64px)] leading-[0.95] text-[var(--v2-blue)]" aria-hidden>
        {en}
      </p>
      <h2 id={id} className="mt-3 scroll-mt-24 text-[19px] font-bold leading-[1.6] tracking-[0.02em] md:text-[23px]">
        <Phrase>{title}</Phrase>
      </h2>
      {intro && <div className="mt-4 max-w-[46em] space-y-3 text-[14px] leading-[2] text-[var(--v2-ink-sub)] md:text-[15px]">{intro}</div>}
    </div>
  );
  return (
    <section aria-labelledby={id} className="py-16 md:py-24" style={{ background: tone === "gray" ? "var(--v2-bg)" : "#FFFFFF" }}>
      {wide ? (
        <div className="mx-auto max-w-[1180px] px-6">
          {heading}
          <div className="mt-8 md:mt-10">{children}</div>
        </div>
      ) : (
        <div className="mx-auto grid max-w-[1180px] gap-8 px-6 md:grid-cols-[1fr_1.7fr] md:gap-14">
          {heading}
          <div className="min-w-0">{children}</div>
        </div>
      )}
    </section>
  );
}

/** 項目と値の表（スマホでは、項目の下に値） */
export function FactRows({ rows }: { rows: { label: string; value: ReactNode; note?: ReactNode }[] }) {
  return (
    <dl className="border-t border-[var(--v2-line)]">
      {rows.map((r) => (
        <div key={r.label} className="grid gap-1 border-b border-[var(--v2-line)] py-4 sm:grid-cols-[11em_1fr] sm:gap-6">
          <dt className="text-[13px] font-bold leading-[1.8] text-[var(--v2-blue)]">
            <Phrase>{r.label}</Phrase>
          </dt>
          <dd className="text-[15px] leading-[1.9]">
            {r.value}
            {r.note && <span className="mt-1 block text-[13px] leading-[1.9] text-[var(--v2-ink-sub)]">{r.note}</span>}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** はい・いいえの一覧（○：当てはまる ／ ×：当てはまらない） */
export function MarkList({ kind, title, items }: { kind: "yes" | "no"; title: string; items: ReactNode[] }) {
  const yes = kind === "yes";
  return (
    <div className="rounded-[14px] border border-[var(--v2-line)] bg-white p-6 md:p-8">
      <h3 className="flex items-center gap-3 text-[16px] font-bold leading-[1.6]">
        <span
          aria-hidden
          className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-white"
          style={{ background: yes ? "var(--v2-blue)" : "#6b737b" }}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            {yes ? <path d="m2.5 7.5 3 3 6-7" /> : <path d="m3.5 3.5 7 7m0-7-7 7" />}
          </svg>
        </span>
        {/* flex の中に文節を直接置くと、文節の間にすき間が空くので、1つの箱に入れる */}
        <span>
          <Phrase>{title}</Phrase>
        </span>
      </h3>
      <ul className="mt-5 space-y-3 text-[14px] leading-[1.9]">
        {items.map((it, i) => (
          <li key={i} className="flex gap-3">
            <span aria-hidden className="mt-[0.8em] h-[2px] w-3 shrink-0" style={{ background: yes ? "var(--v2-blue)" : "#6b737b" }} />
            <span>{it}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** 順番のある手順 */
export function StepList({ steps }: { steps: { title: string; body: ReactNode; when?: string }[] }) {
  return (
    <ol className="space-y-0">
      {steps.map((s, i) => (
        <li key={s.title} className="grid grid-cols-[40px_1fr] gap-4 md:gap-6">
          <span className="flex flex-col items-center" aria-hidden>
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[var(--v2-blue)] text-[14px] font-bold text-white">{i + 1}</span>
            {i < steps.length - 1 && <span className="mt-1 w-px flex-1 bg-[var(--v2-line)]" />}
          </span>
          <div className="pb-8">
            {s.when && <p className="text-[12px] font-bold leading-[1.8] text-[var(--v2-blue)]">{s.when}</p>}
            <h3 className="text-[16px] font-bold leading-[1.7]">
              <Phrase>{s.title}</Phrase>
            </h3>
            <div className="mt-1.5 text-[14px] leading-[2] text-[var(--v2-ink-sub)]">{s.body}</div>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** 受付の状況（日付から自動で変わる） */
export function StatusBox({ status, title }: { status: ProgramStatus; title: string }) {
  const color = status.state === "closed" ? "#6b737b" : status.state === "closing" ? "#b45309" : "var(--v2-blue)";
  return (
    <div className="rounded-[14px] border-2 bg-white p-5 md:p-6" style={{ borderColor: color }}>
      <p className="text-[13px] font-bold leading-[1.7] text-[var(--v2-ink-sub)]">
        <Phrase>{title}</Phrase>
      </p>
      <p className="mt-1 text-[18px] font-bold leading-[1.6] md:text-[21px]" style={{ color }}>
        <Phrase>{status.label}</Phrase>
      </p>
      <p className="mt-2 text-[14px] leading-[1.9]">{status.note}</p>
    </div>
  );
}

/**
 * 表（列の多いもの）。スマホでは、1行を1枚の箱にして縦に並べる。文字だけの欄は、語の途中で折り返さない。
 * 数字のように短い欄ばかりの表は、スマホで1行の中を3列に並べる（縦に長くなりすぎないように）
 */
export function CompareTable({ head, rows, caption }: { head: string[]; rows: ReactNode[][]; caption: string }) {
  const dense = head.length >= 4 && rows.every((r) => r.slice(1).every((c) => typeof c === "string" && c.length <= 8));
  return (
    <div className="overflow-hidden rounded-[14px] border border-[var(--v2-line)] bg-white">
      <table className="w-full text-left text-[14px] leading-[1.8]">
        <caption className="sr-only">{caption}</caption>
        <thead className="hidden bg-[var(--v2-blue-pale)] md:table-header-group">
          <tr>
            {head.map((h) => (
              <th key={h} scope="col" className="px-5 py-3 text-[13px] font-bold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className={`${dense ? "grid grid-cols-3 gap-x-3" : "block"} border-t border-[var(--v2-line)] px-5 py-4 first:border-t-0 md:table-row md:p-0 md:first:border-t`}>
              {r.map((c, j) =>
                j === 0 ? (
                  <th key={j} scope="row" className="col-span-3 block pb-1 text-[15px] font-bold md:table-cell md:w-[24%] md:px-5 md:py-4 md:align-top md:text-[14px]">
                    {typeof c === "string" ? <Phrase>{c}</Phrase> : c}
                  </th>
                ) : (
                  <td key={j} className="block py-1 md:table-cell md:px-5 md:py-4 md:align-top">
                    <span className="block text-[12px] font-bold text-[var(--v2-blue)] md:hidden">{head[j]}</span>
                    {typeof c === "string" ? <Phrase>{c}</Phrase> : c}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** コードの例（横に長い行は、枠の中だけで横にずらして読む） */
export function CodeSample({ title, code }: { title: string; code: string }) {
  return (
    <figure className="overflow-hidden rounded-[14px] border border-[var(--v2-line)]">
      <figcaption className="bg-[var(--v2-blue-pale)] px-5 py-3 text-[13px] font-bold leading-[1.7]">
        <Phrase>{title}</Phrase>
      </figcaption>
      <pre tabIndex={0} className="overflow-x-auto bg-[#1f2a33] px-5 py-5 text-[13px] leading-[1.8] text-white">
        <code>{code}</code>
      </pre>
    </figure>
  );
}

/** ほかのページへの案内（題名と一言。見出しの右に縦に並べる） */
export function LinkRows({ links }: { links: { href: string; title: string; body: string }[] }) {
  return (
    <ul className="border-t border-[var(--v2-line)]">
      {links.map((l) => (
        <li key={l.href} className="border-b border-[var(--v2-line)]">
          <Link href={l.href} className="group flex items-start justify-between gap-5 py-5">
            <span>
              <span className="block text-[16px] font-bold leading-[1.6] transition-colors group-hover:text-[var(--v2-blue)]">
                <Phrase>{l.title}</Phrase>
              </span>
              <span className="mt-1.5 block text-[14px] leading-[1.9] text-[var(--v2-ink-sub)]">
                <Phrase>{l.body}</Phrase>
              </span>
            </span>
            <span
              aria-hidden
              className="mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[var(--v2-blue)] text-white transition-transform duration-500 group-hover:translate-x-1"
            >
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M1.5 5h7M5.5 2l3 3-3 3" />
              </svg>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** 出典と、確かめた日 */
export function SourceList({
  sources,
  checkedAt,
  note = "制度は年度の途中でも変わることがあります。申し込みの前に、最新の案内をご覧ください。",
}: {
  sources: Source[];
  checkedAt: string;
  note?: string;
}) {
  return (
    <section aria-label="出典" className="px-6 py-12 md:py-16" style={{ background: "var(--v2-bg)" }}>
      <div className="mx-auto max-w-[1180px]">
        <h2 className="text-[15px] font-bold">このページの出典</h2>
        <p className="mt-2 text-[13px] leading-[1.9] text-[var(--v2-ink-sub)]">
          {jaDate(checkedAt)}に、下の公式のページで確かめた内容です。{note}
        </p>
        <ul className="mt-4 grid gap-x-8 gap-y-2 text-[13px] leading-[1.9] md:grid-cols-2">
          {sources.map((s) => (
            <li key={s.href}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-[var(--v2-blue)] underline underline-offset-4 hover:no-underline">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
