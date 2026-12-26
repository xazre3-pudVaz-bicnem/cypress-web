"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { Chunks } from "@/components/ui/Chunks";
import { estimate, fraction, man, type Rate } from "@/lib/data/subsidyMath";

/** 区・市ごとの補助（サーバー側で lib/data/websitePrograms.ts から作って渡す） */
export interface FinderProgram {
  id: string;
  name: string[];
  rate: Rate;
  cap: number;
  capNote?: string;
  fresh: boolean;
  renewal: boolean;
  coversNote?: string;
  order: "before" | "after";
  first: string;
  open: boolean;
  status: string;
  until: string;
  href: string;
}

export interface FinderArea {
  area: string;
  pref: string;
  page?: string;
  programs: FinderProgram[];
  /** 補助が見つからなかった区だけ */
  none?: { note: string; href: string };
}

const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;
const parse = (s: string) => Math.min(Number(s.normalize("NFKC").replace(/[^\d]/g, "")) || 0, 99_999_999);

const boxClass =
  "w-full rounded-[10px] border border-[#c6cbd1] bg-white px-4 py-3 text-[16px] leading-[1.5] outline-none transition-[border-color,box-shadow] duration-200 focus:border-[var(--v2-blue)] focus:shadow-[0_0_0_3px_rgba(9,111,200,0.16)]";
const linkClass = "font-bold text-[var(--v2-blue-deep)] underline underline-offset-4 hover:no-underline";

/** 区を選ぶと、使える補助・目安の額・最初にすることが出る道具（送信はしない） */
export default function WardSubsidyFinder({ areas, initial }: { areas: FinderArea[]; initial: string }) {
  const id = useId();
  const [area, setArea] = useState(initial);
  const [kind, setKind] = useState<"fresh" | "renewal">("fresh");
  const [cost, setCost] = useState("300,000");

  const hit = areas.find((a) => a.area === area) ?? areas[0];
  const amount = parse(cost);
  const prefs = [...new Set(areas.map((a) => a.pref))];

  return (
    <div className="grid overflow-hidden rounded-[16px] border border-[var(--v2-line)] bg-white lg:grid-cols-[1fr_1.35fr]">
      <div className="space-y-6 p-5 sm:p-7">
        <div>
          <label htmlFor={`${id}-area`} className="block text-[14px] font-bold leading-[1.6]">
            会社・お店がある区や市
          </label>
          <select id={`${id}-area`} value={area} onChange={(e) => setArea(e.target.value)} className={`mt-1.5 ${boxClass}`}>
            {prefs.map((pref) => (
              <optgroup key={pref} label={pref}>
                {areas
                  .filter((a) => a.pref === pref)
                  .map((a) => (
                    <option key={a.area} value={a.area}>
                      {a.area}
                    </option>
                  ))}
              </optgroup>
            ))}
          </select>
        </div>
        <fieldset>
          <legend className="text-[14px] font-bold leading-[1.6]">ホームページは</legend>
          <div className="mt-1.5 grid gap-2 sm:grid-cols-2">
            {(
              [
                ["fresh", "はじめて作る"],
                ["renewal", "いまのを作り直す"],
              ] as const
            ).map(([v, label]) => (
              <label
                key={v}
                className={`flex cursor-pointer items-center gap-3 rounded-[10px] border px-4 py-3 text-[14px] leading-[1.5] transition-colors ${
                  kind === v ? "border-[var(--v2-blue)] bg-[var(--v2-blue-pale)] font-bold" : "border-[#c6cbd1] bg-white"
                }`}
              >
                <input type="radio" name={`${id}-kind`} checked={kind === v} onChange={() => setKind(v)} className="h-4 w-4 accent-[var(--v2-blue)]" />
                {label}
              </label>
            ))}
          </div>
        </fieldset>
        <div>
          <label htmlFor={`${id}-cost`} className="block text-[14px] font-bold leading-[1.6]">
            制作費（税抜）
          </label>
          <span className="mt-1.5 flex items-center gap-2">
            <input
              id={`${id}-cost`}
              inputMode="numeric"
              autoComplete="off"
              value={cost}
              onChange={(e) => setCost(e.target.value)}
              onBlur={() => setCost(amount ? amount.toLocaleString("ja-JP") : "")}
              className={`${boxClass} text-right`}
            />
            <span className="shrink-0 text-[14px]">円</span>
          </span>
          <p className="mt-2 text-[12px] leading-[1.9] text-[var(--v2-ink-sub)]">はじめに入っている金額は、仮の数字です。見積書の金額に変えてください。</p>
        </div>
      </div>

      <div className="bg-[var(--v2-blue-pale)] p-5 sm:p-7" aria-live="polite">
        {hit.none && (
          <>
            <p className="text-[18px] font-bold leading-[1.6]">{hit.area}では、見つかりませんでした</p>
            <p className="mt-3 text-[14px] leading-[2]">{hit.none.note}</p>
            <p className="mt-4 text-[14px] leading-[2]">
              国の制度は、区に関係なく使えます。
              <a href="#national" className={linkClass}>
                国と東京都の制度を見る
              </a>
            </p>
            <p className="mt-2 text-[14px] leading-[2]">
              {hit.page ? (
                <Link href={hit.page} className={linkClass}>
                  {hit.area}で使える制度を見る
                </Link>
              ) : (
                <a href={hit.none.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  {hit.area}の公式の案内を見る
                </a>
              )}
            </p>
          </>
        )}
        <div className="space-y-8">
          {hit.programs.map((p) => {
            const usable = kind === "fresh" ? p.fresh : p.renewal;
            const s = estimate(p, amount);
            return (
              <div key={p.id} className="space-y-3">
                <p className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <span
                    className="rounded-full px-3 py-1 text-[12px] font-bold leading-[1.5] text-white"
                    style={{ background: p.open ? "var(--v2-blue-deep)" : "#5b636b" }}
                  >
                    {p.status}
                  </span>
                  <span className="text-[13px] leading-[1.7]">{p.until}</span>
                </p>
                <p className="text-[16px] font-bold leading-[1.6]">
                  <Chunks parts={p.name} />
                </p>
                {usable ? (
                  <>
                    <p className="text-[13px] font-bold">{p.open ? "補助の目安" : "2026年度の決まりで計算すると"}</p>
                    <p className="text-[clamp(28px,4vw,42px)] font-bold leading-[1.2] text-[var(--v2-blue-deep)]">
                      {yen(s)}
                      {amount > 0 && s === p.cap && <span className="ml-2 text-[14px] font-medium">（上限）</span>}
                    </p>
                    <dl className="space-y-2 border-t border-[#c9dcef] pt-3 text-[13px] leading-[1.8]">
                      <div className="flex flex-wrap justify-between gap-x-4">
                        <dt>自分で払う額（税抜）</dt>
                        <dd className="font-bold">{yen(Math.max(amount - s, 0))}</dd>
                      </div>
                      <div className="flex flex-wrap justify-between gap-x-4">
                        <dt>割合と上限</dt>
                        <dd className="font-bold">
                          {fraction(p.rate)}・{man(p.cap)}まで
                        </dd>
                      </div>
                    </dl>
                    {p.capNote && <p className="text-[13px] leading-[1.9]">{p.capNote}。</p>}
                    {kind === "renewal" && p.coversNote && <p className="text-[13px] leading-[1.9]">{p.coversNote}。</p>}
                    <p className="rounded-[10px] bg-white px-4 py-3 text-[14px] leading-[1.9]">
                      <span className="block text-[12px] font-bold text-[var(--v2-blue-deep)]">{p.order === "after" ? "申請は、作ったあと" : "申請は、作る前"}</span>
                      {p.first}。
                    </p>
                  </>
                ) : (
                  <p className="rounded-[10px] bg-white px-4 py-3 text-[14px] leading-[1.9]">
                    {kind === "renewal"
                      ? "この補助は、はじめて作るときだけです。いまのホームページの作り直しには使えません。"
                      : "この補助は、開いている店の改善に使うものです。はじめて作るときに使えるかは、区に確かめてください。"}
                  </p>
                )}
                {!hit.page && (
                  <p className="text-[14px] leading-[2]">
                    <a href={p.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                      公式の案内を見る
                    </a>
                  </p>
                )}
              </div>
            );
          })}
        </div>
        {hit.programs.length > 0 && hit.page && (
          <p className="mt-6 text-[14px] leading-[2]">
            <Link href={hit.page} className={linkClass}>
              {hit.area}の補助を、くわしく見る
            </Link>
          </p>
        )}
        <p className="mt-6 text-[12px] leading-[1.9] text-[var(--v2-ink-sub)]">
          制作費のすべてが対象になったときの計算です。対象になる費用と金額は、区や市の審査で決まります。入れた内容は、どこにも送られません。
        </p>
      </div>
    </div>
  );
}
