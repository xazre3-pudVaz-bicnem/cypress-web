"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";
import Link from "next/link";
import { Chunks } from "@/components/ui/Chunks";
import CopyButton from "@/components/ui/CopyButton";
import { CONTACT_DRAFT_KEY } from "@/lib/contact";

type Answer = "yes" | "no" | "unknown";
type Answers = Record<string, Answer>;

/** 質問（形は lib/selfCheck.ts。文節の区切りは、サーバー側（SelfCheckSection）で済ませて渡す） */
export interface CheckItemView {
  id: string;
  q: string[];
  why: string;
  fix: string;
  fixParts: string[];
  how: string;
  link: { href: string; parts: string[] };
  weight: number;
}

export interface CheckGroupView {
  title: string[];
  lead: string;
  items: CheckItemView[];
}

/** 点検ごとに違う言葉 */
export interface SelfCheckTexts {
  /** 答えを置く場所の名前（点検ごとに変える） */
  storageKey: string;
  /** 相談のフォームとコピーに入る、結果の見出し */
  summary: string;
  /** 相談のフォームの、結果のあとに添える欄 */
  draft: string;
  contactHref: string;
  /** 全部「はい」のときの一言 */
  allClear: string;
}

const CHOICES: { value: Answer; label: string }[] = [
  { value: "yes", label: "はい" },
  { value: "no", label: "いいえ" },
  { value: "unknown", label: "分からない" },
];

// 答えは、このタブの中だけに置く（説明のページを見て戻ってきても、答えが残るように）。サーバーには送らない
const listeners = new Set<() => void>();
const fallback = new Map<string, string>();

function read(key: string): string {
  try {
    return sessionStorage.getItem(key) ?? "";
  } catch {
    return fallback.get(key) ?? "";
  }
}

function write(key: string, answers: Answers) {
  const value = JSON.stringify(answers);
  fallback.set(key, value);
  try {
    sessionStorage.setItem(key, value);
  } catch {
    // 保存できない設定のブラウザーでは、開いているあいだだけ覚えておく
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function parse(raw: string): Answers {
  if (!raw) return {};
  try {
    const value: unknown = JSON.parse(raw);
    if (typeof value !== "object" || value === null) return {};
    return Object.fromEntries(Object.entries(value).filter((e): e is [string, Answer] => e[1] === "yes" || e[1] === "no" || e[1] === "unknown"));
  } catch {
    return {};
  }
}

const linkClass = "font-bold text-[var(--v2-blue)] underline underline-offset-4 hover:no-underline";

export default function SelfCheck({ groups, texts }: { groups: CheckGroupView[]; texts: SelfCheckTexts }) {
  const { storageKey } = texts;
  const raw = useSyncExternalStore(
    subscribe,
    useCallback(() => read(storageKey), [storageKey]),
    () => "",
  );
  const answers = useMemo(() => parse(raw), [raw]);
  const items = useMemo(() => groups.flatMap((g) => g.items), [groups]);

  const pick = (a: Answer) => items.filter((i) => answers[i.id] === a).sort((x, y) => y.weight - x.weight);
  const fixes = pick("no");
  const checks = pick("unknown");
  const answered = items.filter((i) => answers[i.id]).length;
  const yes = items.filter((i) => answers[i.id] === "yes").length;

  const summary = [
    `${texts.summary}（はい ${yes}・いいえ ${fixes.length}・分からない ${checks.length}・まだ答えていない ${items.length - answered}）`,
    ...(fixes.length ? ["", "先に直すこと", ...fixes.map((i, n) => `${n + 1}. ${i.fix}`)] : []),
    ...(checks.length ? ["", "確かめること", ...checks.map((i) => `・${i.q.join("")}`)] : []),
  ].join("\n");

  const saveDraft = () => {
    try {
      sessionStorage.setItem(CONTACT_DRAFT_KEY, `${summary}\n\n${texts.draft}`);
    } catch {
      // 保存できないときは、結果を入れずにフォームへ進む
    }
  };

  return (
    <div className="grid gap-10 lg:grid-cols-[1.55fr_1fr] lg:gap-12">
      <div className="min-w-0 space-y-12">
        {groups.map((g, gi) => (
          <div key={gi}>
            <h3 className="text-[17px] font-bold leading-[1.6] md:text-[19px]">
              <Chunks parts={g.title} />
            </h3>
            <p className="mt-2 text-[14px] leading-[1.9] text-[var(--v2-ink-sub)]">{g.lead}</p>
            <div className="mt-5 space-y-3">
              {g.items.map((item) => (
                <fieldset key={item.id} className="min-w-0 rounded-[14px] border border-[var(--v2-line)] bg-white p-5 md:p-6">
                  <legend className="float-left w-full text-[15px] font-bold leading-[1.8]">
                    <Chunks parts={item.q} />
                  </legend>
                  <p className="clear-both pt-2 text-[13px] leading-[1.9] text-[var(--v2-ink-sub)]">{item.why}</p>
                  <div className="mt-4 grid grid-cols-3 gap-2">
                    {CHOICES.map((c) => (
                      <label
                        key={c.value}
                        className="flex min-h-[46px] cursor-pointer items-center justify-center rounded-[10px] border border-[#c6cbd1] bg-white px-1 text-center text-[14px] font-bold leading-[1.3] transition-colors duration-200 hover:border-[var(--v2-blue)] has-[:checked]:border-[var(--v2-blue)] has-[:checked]:bg-[var(--v2-blue)] has-[:checked]:text-white has-[:focus-visible]:shadow-[0_0_0_3px_rgba(9,111,200,0.35)]"
                      >
                        <input
                          type="radio"
                          name={`check-${item.id}`}
                          value={c.value}
                          checked={answers[item.id] === c.value}
                          onChange={() => write(storageKey, { ...answers, [item.id]: c.value })}
                          className="sr-only"
                        />
                        {c.label}
                      </label>
                    ))}
                  </div>
                  <details className="group mt-4 text-[13px] leading-[1.9]">
                    <summary className="inline-flex min-h-[32px] cursor-pointer list-none items-center gap-2 font-bold text-[var(--v2-blue)] [&::-webkit-details-marker]:hidden">
                      <svg aria-hidden width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-200 group-open:rotate-90">
                        <path d="M3 1.5 6.5 5 3 8.5" />
                      </svg>
                      確かめ方と直し方
                    </summary>
                    <p className="mt-2">{item.how}</p>
                    <p className="mt-1">
                      直し方：
                      <Link href={item.link.href} className={linkClass}>
                        <Chunks parts={item.link.parts} />
                      </Link>
                    </p>
                  </details>
                </fieldset>
              ))}
            </div>
            <p className="mt-4 text-[13px] lg:hidden">
              <a href="#check-result" className={linkClass}>
                ここまでの結果を見る
              </a>
            </p>
          </div>
        ))}
      </div>

      <div className="lg:relative">
        <div id="check-result" className="scroll-mt-24 rounded-[14px] bg-white p-6 shadow-[0_10px_40px_-18px_rgba(9,60,120,0.35)] md:p-7 lg:sticky lg:top-28 lg:max-h-[calc(100vh-8.5rem)] lg:overflow-y-auto">
          <h3 className="text-[17px] font-bold leading-[1.6]">点検の結果</h3>
          <p role="status" className="mt-1 text-[13px] leading-[1.9] text-[var(--v2-ink-sub)]">
            {items.length}問のうち、{answered}問に答えました
          </p>
          <div aria-hidden className="mt-3 h-1.5 overflow-hidden rounded-full bg-[var(--v2-blue-pale)]">
            <div className="h-full rounded-full bg-[var(--v2-blue)] transition-[width] duration-300" style={{ width: `${(answered / items.length) * 100}%` }} />
          </div>

          {answered === 0 && <p className="mt-5 text-[14px] leading-[1.9]">質問に答えると、先に直す所が、ここに順番に並びます。</p>}

          {fixes.length > 0 && (
            <div className="mt-6">
              <p className="text-[14px] font-bold">先に直すこと</p>
              <ol className="mt-2 border-t border-[var(--v2-line)]">
                {fixes.map((i, n) => (
                  <li key={i.id} className="flex gap-3 border-b border-[var(--v2-line)] py-3">
                    <span aria-hidden className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[var(--v2-blue)] text-[12px] font-bold text-white">
                      {n + 1}
                    </span>
                    <span className="text-[14px] leading-[1.7]">
                      <span className="font-bold">
                        <Chunks parts={i.fixParts} />
                      </span>
                      <span className="mt-0.5 block text-[13px]">
                        <Link href={i.link.href} className={linkClass}>
                          <Chunks parts={i.link.parts} />
                        </Link>
                      </span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {checks.length > 0 && (
            <div className="mt-6">
              <p className="text-[14px] font-bold">確かめること</p>
              <ul className="mt-2 border-t border-[var(--v2-line)]">
                {checks.map((i) => (
                  <li key={i.id} className="border-b border-[var(--v2-line)] py-3 text-[13px] leading-[1.8]">
                    <span className="block font-bold">
                      <Chunks parts={i.q} />
                    </span>
                    <span className="mt-1 block text-[var(--v2-ink-sub)]">{i.how}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {answered === items.length && fixes.length === 0 && checks.length === 0 && (
            <p className="mt-5 text-[14px] leading-[1.9]">{texts.allClear}</p>
          )}

          {answered > 0 && (
            <div className="mt-6 space-y-3">
              <Link
                href={texts.contactHref}
                onClick={saveDraft}
                className="flex min-h-[48px] items-center justify-center rounded-full bg-[var(--v2-blue)] px-5 py-3 text-center text-[14px] font-bold leading-[1.5] text-white transition-colors hover:bg-[var(--v2-blue-deep)]"
              >
                この結果を添えて相談する
              </Link>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <CopyButton text={summary} label="点検の結果をコピー" idle="結果をコピー" />
                <button type="button" onClick={() => write(storageKey, {})} className="min-h-[40px] text-[13px] font-bold text-[var(--v2-ink-sub)] underline underline-offset-4 hover:no-underline">
                  答えを消す
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
