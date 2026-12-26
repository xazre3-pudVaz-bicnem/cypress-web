"use client";

import { useId, useState } from "react";
import NumberField, { ExampleButtons, parseNumber as parse } from "@/components/shared/NumberField";

type Key = "visits" | "asks" | "goal";
type Values = Record<Key, string>;

const EMPTY: Values = { visits: "", asks: "", goal: "" };
/** 計算のしかたを見るための例。実際の平均や、当社の実績ではない */
const EXAMPLE: Values = { visits: "600", asks: "3", goal: "10" };

const FIELDS: { key: Key; label: string; note?: string; unit: string }[] = [
  { key: "visits", label: "1か月に、ホームページを見た人", note: "アナリティクスの「ユーザー」の数", unit: "人" },
  { key: "asks", label: "1か月の問い合わせ", note: "電話とフォームとLINEの合計。営業の連絡は除く", unit: "件" },
  { key: "goal", label: "ほしい問い合わせ（1か月）", unit: "件" },
];

const count = (n: number) => Math.ceil(n).toLocaleString("ja-JP");
/** 割合は、小さい数でも違いが分かるように、1%より小さいときは小数2けたまで出す */
const percent = (r: number) => `${(r * 100).toFixed(r < 0.01 ? 2 : 1)}%`;

/** いまの割合と、ほしい件数に届くための「人数」と「割合」（入れた数字の割り算だけ。送信はしない） */
export default function InquiryCalculator() {
  const id = useId();
  const [v, setV] = useState<Values>(EMPTY);

  const visits = parse(v.visits);
  const asks = parse(v.asks);
  const goal = parse(v.goal);
  const rate = visits > 0 ? asks / visits : 0;
  const ready = visits > 0 && v.asks.trim() !== "" && asks <= visits;

  const rows: { label: string; value: string }[] = [];
  if (ready && goal > asks) {
    if (asks > 0) rows.push({ label: "人数だけで届かせるなら、1か月に見てもらう人", value: `約${count(goal / rate)}人` });
    if (goal <= visits) rows.push({ label: "割合だけで届かせるなら、必要な割合", value: `約${percent(goal / visits)}` });
  }

  const message = !visits
    ? "見た人の数と、問い合わせの数を入れると、ここに割合が出ます。"
    : v.asks.trim() === ""
      ? "問い合わせの数も入れてください。無かったときは「0」と入れます。"
      : asks > visits
        ? "問い合わせの数が、見た人より多くなっています。数字を確かめてください。"
        : asks === 0
          ? "0件のときは、割合よりも先に、電話とフォームが届くかを試してください。"
          : goal > 0 && asks >= goal
            ? "もう、ほしい件数に届いています。次は、仕事になる割合を見てみてください。"
            : "";

  return (
    <div className="grid overflow-hidden rounded-[16px] border border-[var(--v2-line)] bg-white md:grid-cols-[1.1fr_1fr]">
      <div className="space-y-5 p-5 sm:p-7">
        {FIELDS.map((f) => (
          <NumberField key={f.key} id={`${id}-${f.key}`} label={f.label} note={f.note} unit={f.unit} value={v[f.key]} onChange={(value) => setV((old) => ({ ...old, [f.key]: value }))} />
        ))}
        <ExampleButtons onExample={() => setV(EXAMPLE)} onClear={() => setV(EMPTY)} />
      </div>
      <div className="flex flex-col justify-center bg-[var(--v2-blue-pale)] p-5 sm:p-7" aria-live="polite">
        <p className="text-[13px] font-bold">見た人のうち、問い合わせた人の割合</p>
        <p className="mt-1 text-[clamp(30px,4.4vw,46px)] font-bold leading-[1.2] text-[var(--v2-blue-deep)]">{ready ? percent(rate) : "0%"}</p>
        {ready && asks > 0 && <p className="mt-1 text-[13px] leading-[1.8]">およそ{count(visits / asks)}人に見てもらって、1件です。</p>}
        {message && <p className="mt-3 text-[13px] leading-[1.9]">{message}</p>}
        {rows.length > 0 && (
          <dl className="mt-4 space-y-2 border-t border-[var(--v2-line)] pt-4 text-[13px] leading-[1.8]">
            {rows.map((r) => (
              <div key={r.label} className="flex flex-wrap justify-between gap-x-4">
                <dt>{r.label}</dt>
                <dd className="font-bold">{r.value}</dd>
              </div>
            ))}
          </dl>
        )}
        <p className="mt-4 text-[12px] leading-[1.9] text-[var(--v2-ink-sub)]">
          入れた数字を割っただけの目安です。人数が少ないうちは、1件の違いで割合が大きく動くので、3か月分を足して入れてください。入れた数字は、どこにも送られません。
        </p>
      </div>
    </div>
  );
}
