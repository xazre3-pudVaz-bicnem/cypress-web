"use client";

import { useId, useState } from "react";
import NumberField, { ExampleButtons, parseNumber as parse } from "@/components/shared/NumberField";

type Key = "profit" | "people" | "wait" | "first" | "monthly";
type Values = Record<Key, string>;

const EMPTY: Values = { profit: "", people: "", wait: "", first: "", monthly: "" };
/** 計算のしかたを見るための例。相場でも、当社の料金でもない（画面にもそう書く） */
const EXAMPLE: Values = { profit: "40,000", people: "2", wait: "3", first: "300,000", monthly: "10,000" };
const MONEY: Key[] = ["profit", "first", "monthly"];

const FIELDS: { key: Key; label: string; note?: string; unit: string }[] = [
  { key: "profit", label: "1人のお客様から、1年で残る利益", note: "1回の利益 × 1年に頼んでくれる回数。売上ではなく、材料や人の費用を引いた金額", unit: "円" },
  { key: "people", label: "1か月に増やしたいお客様", unit: "人" },
  { key: "wait", label: "増え始めるまでの月数", note: "検索は、直してから数か月かかることがあります", unit: "か月" },
  { key: "first", label: "はじめに1回だけ払う費用", note: "ホームページの制作、写真の撮影など", unit: "円" },
  { key: "monthly", label: "毎月払う費用", note: "更新、記事、道具の利用料、広告など", unit: "円" },
];

const yen = (n: number) => `${n < 0 ? "−" : ""}${Math.abs(Math.round(n)).toLocaleString("ja-JP")}円`;

/** 元が取れるまでの月数（入れた数字のかけ算と割り算だけ。送信はしない）。届かないときは null */
function months(people: number, profit: number, wait: number, first: number, monthly: number): number | null {
  const net = people * profit - monthly;
  if (net <= 0) return null;
  return wait + Math.ceil((first + wait * monthly) / net);
}

export default function PaybackCalculator() {
  const id = useId();
  const [v, setV] = useState<Values>(EMPTY);
  const set = (key: Key, value: string) => setV((old) => ({ ...old, [key]: value }));
  /** 金額の欄だけ、カンマを付け直す */
  const tidy = (key: Key) => MONEY.includes(key) && set(key, parse(v[key]) ? Math.floor(parse(v[key])).toLocaleString("ja-JP") : v[key].trim() ? "0" : "");

  const profit = parse(v.profit);
  const people = parse(v.people);
  const wait = Math.min(Math.round(parse(v.wait)), 36);
  const first = parse(v.first);
  const monthly = parse(v.monthly);

  /** 利益と人数があれば「使ってよい合計」、費用も入れば「元が取れるまでの月数」 */
  const base = profit > 0 && people > 0;
  const ready = base && first + monthly > 0;
  const limit = Math.max(12 - wait, 0) * people * profit;
  const full = ready ? months(people, profit, wait, first, monthly) : null;
  const half = ready ? months(people / 2, profit, wait, first, monthly) : null;
  const afterYear = limit - 12 * monthly - first;
  const term = (n: number | null) => (n === null ? "届きません" : n > 60 ? "5年より長い" : `約${n}か月`);

  const rows: { label: string; value: string }[] = ready
    ? [
        { label: "半分しか増えなかったとき", value: term(half) },
        { label: "1年たったときに、残っている金額", value: yen(afterYear) },
        ...(limit > 0 ? [{ label: "1年で取り戻すなら、使ってよい合計", value: yen(limit) }] : []),
        ...(monthly > 0 ? [{ label: "毎月の費用を払うのに、要るお客様", value: `1か月に${Math.ceil(monthly / profit).toLocaleString("ja-JP")}人` }] : []),
        ...(first > 0 ? [{ label: "はじめの費用を払うのに、要るお客様", value: `合わせて${Math.ceil(first / profit).toLocaleString("ja-JP")}人` }] : []),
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
        <p className="text-[13px] font-bold">{base && !ready ? "1年で取り戻すなら、使ってよい合計" : "使ったお金を、取り戻すまで"}</p>
        <p className="mt-1 text-[clamp(30px,4.4vw,46px)] font-bold leading-[1.2] text-[var(--v2-blue-deep)]">{ready ? term(full) : base ? yen(limit) : "－"}</p>
        {!base && <p className="mt-3 text-[13px] leading-[1.9]">利益と、増やしたいお客様の数を入れると、1年で使ってよい金額が出ます。費用も入れると、元が取れるまでの月数に変わります。</p>}
        {base && !ready && (
          <p className="mt-3 text-[13px] leading-[1.9]">
            {limit > 0
              ? "はじめの費用と、12か月分の毎月の費用を合わせた金額です。費用を入れると、元が取れるまでの月数が出ます。"
              : "増え始めるのが1年より先なので、1年では取り戻せません。増え始めるまでの月数を、見直してください。"}
          </p>
        )}
        {ready && full === null && <p className="mt-3 text-[13px] leading-[1.9]">この人数では、毎月の費用に届きません。毎月の費用を下げるか、1人あたりの利益の大きい仕事から始めてください。</p>}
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
          入れた数字を計算しただけの目安です。1年分の利益は、お客様が来た月にまとめて数えています。お客様の増える数は、だれにも約束できません。「半分しか増えなかったとき」でも続けられる金額にしてください。「例の数字」は計算のしかたを見るためのもので、相場や当社の料金ではありません。入れた数字は、どこにも送られません。
        </p>
      </div>
    </div>
  );
}
