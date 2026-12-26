"use client";

import { useId, useMemo, useState } from "react";
import CopyButton from "@/components/ui/CopyButton";
import PillChoice, { PillChecks } from "@/components/shared/PillChoice";
import { makePostPlan, POST_TRADES } from "@/lib/postPlan";

type MonthKey = "0" | "1" | "2";
const MONTHS: { value: MonthKey; label: string }[] = [
  { value: "0", label: "今月" },
  { value: "1", label: "来月" },
  { value: "2", label: "再来月" },
];
/** 月曜から並べる（お店の1週間の見え方に合わせる） */
const DAYS = [1, 2, 3, 4, 5, 6, 0].map((d) => ({ value: d, label: "日月火水木金土"[d] }));

/** 業種・月・曜日を選ぶと、1か月分の投稿の計画表を作る（画面の中だけで作る。送信はしない） */
export default function PostPlanner() {
  const id = useId();
  const [trade, setTrade] = useState(POST_TRADES[0].key);
  const [month, setMonth] = useState<MonthKey>("1");
  const [days, setDays] = useState<number[]>([]);
  const [shift, setShift] = useState(0);
  // 今日の日付は、画面を開いた人が選んだときに読む（サーバーで作ったページの日付とずれないように）
  const [today, setToday] = useState<Date | null>(null);

  const chosen = POST_TRADES.find((t) => t.key === trade) ?? POST_TRADES[0];
  const start = useMemo(() => (today ? new Date(today.getFullYear(), today.getMonth() + Number(month), 1) : null), [today, month]);
  const rows = useMemo(() => (start && days.length > 0 ? makePostPlan({ year: start.getFullYear(), month: start.getMonth() + 1, weekdays: days, trade: chosen, shift }) : []), [start, days, chosen, shift]);
  const tsv = useMemo(() => ["日付\t曜日\t種類\t題材\t担当\t写真\t出した", ...rows.map((r) => `${r.date}\t${r.weekday}\t${r.kind}\t${r.idea}\t\t\t`)].join("\n"), [rows]);

  const toggle = (d: number) => {
    setToday(new Date());
    setDays((old) => (old.includes(d) ? old.filter((x) => x !== d) : [...old, d]));
  };

  return (
    <div className="grid overflow-hidden rounded-[16px] border border-[var(--v2-line)] bg-white lg:grid-cols-[1fr_1.35fr]">
      <div className="space-y-5 p-5 sm:p-7">
        <div>
          <label htmlFor={`${id}-trade`} className="block text-[14px] font-bold leading-[1.6]">
            業種
          </label>
          <span className="relative mt-1.5 block">
            <select
              id={`${id}-trade`}
              value={trade}
              onChange={(e) => setTrade(e.target.value)}
              className="block min-h-[50px] w-full appearance-none rounded-[10px] border border-[#c6cbd1] bg-white px-4 pr-10 text-[16px] outline-none focus:border-[var(--v2-blue)] focus:shadow-[0_0_0_3px_rgba(9,111,200,0.16)]"
            >
              {POST_TRADES.map((t) => (
                <option key={t.key} value={t.key}>
                  {t.label}
                </option>
              ))}
            </select>
            <span aria-hidden className="pointer-events-none absolute right-4 top-1/2 size-2 -translate-y-[70%] rotate-45 border-b-2 border-r-2 border-[var(--v2-ink-sub)]" />
          </span>
        </div>
        <PillChoice legend="いつの分を作りますか" name={`${id}-month`} options={MONTHS} value={month} onChange={setMonth} />
        <PillChecks legend="出す曜日" note="週2日で、月に8〜9回。はじめは1日でもかまいません" options={DAYS} values={days} onToggle={toggle} />
      </div>

      <div className="flex min-w-0 flex-col bg-[var(--v2-blue-pale)] p-5 sm:p-7">
        <p className="text-[14px] font-bold" aria-live="polite">
          {start && rows.length > 0 ? `${start.getFullYear()}年${start.getMonth() + 1}月の計画（${rows.length}回）` : "1か月の計画表"}
        </p>
        {rows.length > 0 ? (
          <>
            <ul className="mt-4 divide-y divide-[var(--v2-line)] rounded-[10px] bg-white px-4">
              {rows.map((r) => (
                <li key={r.date} className="grid grid-cols-[5.4em_minmax(0,1fr)] gap-x-3 py-3 text-[14px] leading-[1.7]">
                  <span className="whitespace-nowrap font-bold tabular-nums">
                    {r.date}（{r.weekday}）
                  </span>
                  <span>
                    <span className="block text-[12px] text-[var(--v2-blue-deep)]">{r.kind}</span>
                    {r.idea}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
              <CopyButton text={tsv} label="計画表をコピーする" idle="表をコピー" />
              <button type="button" onClick={() => setShift((n) => n + 1)} className="min-h-[40px] text-[13px] font-bold text-[var(--v2-blue)] underline underline-offset-4 hover:no-underline">
                別の題材にする
              </button>
            </div>
          </>
        ) : (
          <p className="mt-3 text-[13px] leading-[1.9]">曜日を選ぶと、日付と題材が並びます。コピーしてExcelに貼ると、担当や写真の欄も付いています。</p>
        )}
        <p className="mt-4 text-[12px] leading-[1.9] text-[var(--v2-ink-sub)]">
          {chosen.caution && `${chosen.caution} `}
          題材は、考えるための見本です。お店の休みや、本当の予定に合わせて直してください。選んだ内容は、どこにも送られません。
        </p>
      </div>
    </div>
  );
}
