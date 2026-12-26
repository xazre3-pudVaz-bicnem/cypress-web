"use client";

import { useId, useState } from "react";
import NumberField, { ExampleButtons, parseNumber as parse } from "@/components/shared/NumberField";
import { LINE_PLANS } from "@/lib/linePlans";

type Key = "friends" | "times";
type Values = Record<Key, string>;

const EMPTY: Values = { friends: "", times: "" };
/** 計算のしかたを見るための例。実際の平均や、当社の実績ではない */
const EXAMPLE: Values = { friends: "150", times: "2" };

const FIELDS: { key: Key; label: string; note?: string; unit: string }[] = [
  { key: "friends", label: "友だちの数", note: "ブロックしている人には届かないので、除いた数", unit: "人" },
  { key: "times", label: "1か月に、全員へ送る回数", note: "1対1のやり取りは数えません", unit: "回" },
];

const num = (n: number) => Math.floor(n).toLocaleString("ja-JP");

/** 送る数から、足りるプランを出す（入れた数字のかけ算と、公式の料金表だけ。送信はしない） */
export default function LinePlanCalculator() {
  const id = useId();
  const [v, setV] = useState<Values>(EMPTY);

  const friends = Math.floor(parse(v.friends));
  const times = Math.floor(parse(v.times));
  const total = friends * times;
  const ready = total > 0;
  const plan = LINE_PLANS.find((p) => total <= p.messages);
  const free = LINE_PLANS[0].messages;
  const freeTimes = friends > 0 ? Math.floor(free / friends) : 0;

  return (
    <div className="grid overflow-hidden rounded-[16px] border border-[var(--v2-line)] bg-white md:grid-cols-[1.1fr_1fr]">
      <div className="space-y-5 p-5 sm:p-7">
        {FIELDS.map((f) => (
          <NumberField key={f.key} id={`${id}-${f.key}`} label={f.label} note={f.note} unit={f.unit} value={v[f.key]} onChange={(value) => setV((old) => ({ ...old, [f.key]: value }))} />
        ))}
        <ExampleButtons onExample={() => setV(EXAMPLE)} onClear={() => setV(EMPTY)} />
      </div>
      <div className="flex flex-col justify-center bg-[var(--v2-blue-pale)] p-5 sm:p-7" aria-live="polite">
        <p className="text-[13px] font-bold">1か月に送る数</p>
        <p className="mt-1 text-[clamp(30px,4.4vw,46px)] font-bold leading-[1.2] text-[var(--v2-blue-deep)]">{num(total)}通</p>
        {ready ? (
          <dl className="mt-4 space-y-2 border-t border-[var(--v2-line)] pt-4 text-[13px] leading-[1.8]">
            <div className="flex flex-wrap justify-between gap-x-4">
              <dt>足りるプラン</dt>
              <dd className="font-bold">{plan ? plan.name : "スタンダードプランと、追加の料金"}</dd>
            </div>
            <div className="flex flex-wrap justify-between gap-x-4">
              <dt>1か月の料金（税別）</dt>
              <dd className="font-bold">{plan ? `${num(plan.fee)}円` : `${num(LINE_PLANS[2].fee)}円＋追加の分`}</dd>
            </div>
            <div className="flex flex-wrap justify-between gap-x-4">
              <dt>無料のまま、全員に送れる回数</dt>
              <dd className="font-bold">{freeTimes > 0 ? `月${num(freeTimes)}回まで` : `全員には送れません（${num(free)}人まで）`}</dd>
            </div>
          </dl>
        ) : (
          <p className="mt-3 text-[13px] leading-[1.9]">友だちの数と、送る回数を入れると、足りるプランが出ます。</p>
        )}
        <p className="mt-4 text-[12px] leading-[1.9] text-[var(--v2-ink-sub)]">
          2026年12月に、LINEヤフーの案内で確かめた料金です。申し込む前に、公式の料金表で確かめてください。入れた数字は、どこにも送られません。
        </p>
      </div>
    </div>
  );
}
