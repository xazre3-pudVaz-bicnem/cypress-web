"use client";

import { useId, useState } from "react";
import NumberField, { ExampleButtons, clamp, parseNumber as parse } from "@/components/shared/NumberField";

const yen = (n: number) => `${Math.floor(n).toLocaleString("ja-JP")}円`;

type Key = "profit" | "share" | "win" | "ask" | "budget";
type Values = Record<Key, string>;

const EMPTY: Values = { profit: "", share: "", win: "", ask: "", budget: "" };
/** 計算のしかたを見るための例。実際の相場や、当社の実績ではない */
const EXAMPLE: Values = { profit: "40,000", share: "30", win: "3", ask: "4", budget: "30,000" };

const FIELDS: { key: Key; label: string; note?: string; unit: string }[] = [
  { key: "profit", label: "1件の仕事で残る利益", note: "売上から、材料・人・外注の費用を引いた金額", unit: "円" },
  { key: "share", label: "その利益のうち、広告に使ってよい割合", unit: "%" },
  { key: "win", label: "10件の問い合わせのうち、仕事になる数", unit: "件" },
  { key: "ask", label: "ページを見た100人のうち、問い合わせる人", note: "分からなければ、先月の件数から", unit: "人" },
  { key: "budget", label: "1か月に使える広告費", note: "空のままでも計算できます", unit: "円" },
];

/** 広告費の上限の計算（入れた数字のかけ算だけ。送信はしない） */
export default function AdBudgetCalculator() {
  const id = useId();
  const [v, setV] = useState<Values>(EMPTY);

  const profit = parse(v.profit);
  const share = clamp(parse(v.share), 100) / 100;
  const win = clamp(parse(v.win), 10) / 10;
  const ask = clamp(parse(v.ask), 100) / 100;
  const budget = parse(v.budget);

  const perJob = profit * share;
  const perAsk = perJob * win;
  const perClick = perAsk * ask;
  const ready = perAsk > 0;

  const set = (key: Key, value: string) => setV((old) => ({ ...old, [key]: value }));
  /** 金額の欄だけ、カンマを付け直す */
  const tidy = (key: Key) => {
    if (key !== "profit" && key !== "budget") return;
    set(key, parse(v[key]) ? Math.floor(parse(v[key])).toLocaleString("ja-JP") : "");
  };

  const rows: { label: string; value: string }[] = ready
    ? [
        { label: "1件の仕事に使ってよい広告費", value: yen(perJob) },
        ...(perClick > 0 ? [{ label: "1回のクリックに出せる上限", value: yen(perClick) }] : []),
        ...(budget > 0
          ? [
              { label: "1日の予算（30.4で割った金額）", value: yen(budget / 30.4) },
              ...(perClick > 0 ? [{ label: "上限まで払ったときに、見に来る人", value: `約${Math.floor(budget / perClick).toLocaleString("ja-JP")}人` }] : []),
              { label: "そのうち、問い合わせる人", value: `約${(budget / perAsk).toFixed(1)}人` },
              { label: "そのうち、仕事になる数", value: `約${((budget / perAsk) * win).toFixed(1)}件` },
            ]
          : []),
      ]
    : [];

  return (
    <div className="grid overflow-hidden rounded-[16px] border border-[var(--v2-line)] bg-white md:grid-cols-[1.1fr_1fr]">
      <div className="space-y-5 p-5 sm:p-7">
        {FIELDS.map((f) => (
          <NumberField key={f.key} id={`${id}-${f.key}`} label={f.label} note={f.note} unit={f.unit} value={v[f.key]} onChange={(value) => set(f.key, value)} onBlur={() => tidy(f.key)} />
        ))}
        <ExampleButtons onExample={() => setV(EXAMPLE)} onClear={() => setV(EMPTY)} />
      </div>
      <div className="flex flex-col justify-center bg-[var(--v2-blue-pale)] p-5 sm:p-7" aria-live="polite">
        <p className="text-[13px] font-bold">1件の問い合わせに出せる、広告費の上限</p>
        <p className="mt-1 text-[clamp(30px,4.4vw,46px)] font-bold leading-[1.2] text-[var(--v2-blue-deep)]">{yen(perAsk)}</p>
        {ready ? (
          <dl className="mt-4 space-y-2 border-t border-[var(--v2-line)] pt-4 text-[13px] leading-[1.8]">
            {rows.map((r) => (
              <div key={r.label} className="flex flex-wrap justify-between gap-x-4">
                <dt>{r.label}</dt>
                <dd className="font-bold">{r.value}</dd>
              </div>
            ))}
          </dl>
        ) : (
          <p className="mt-3 text-[13px] leading-[1.9]">利益・割合・仕事になる数の3つを入れると、ここに上限が出ます。</p>
        )}
        <p className="mt-4 text-[12px] leading-[1.9] text-[var(--v2-ink-sub)]">
          入れた数字をかけ合わせただけの目安です。実際の費用は、同じ言葉に出している会社の数や、ページの内容で変わります。入れた数字は、どこにも送られません。
        </p>
      </div>
    </div>
  );
}
