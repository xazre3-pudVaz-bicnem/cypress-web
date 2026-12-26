"use client";

import { useId, useState } from "react";
import NumberField, { ExampleButtons, parseNumber as parse } from "@/components/shared/NumberField";

type Key = "each" | "times" | "check" | "build" | "wage";
type Values = Record<Key, string>;

const EMPTY: Values = { each: "", times: "", check: "", build: "", wage: "" };
/** 計算のしかたを見るための例。実際の平均や、当社の実績ではない */
const EXAMPLE: Values = { each: "8", times: "60", check: "1", build: "16", wage: "2000" };

const FIELDS: { key: Key; label: string; note?: string; unit: string }[] = [
  { key: "each", label: "1回にかかる時間", note: "いまの、手でするとき", unit: "分" },
  { key: "times", label: "1か月の回数", unit: "回" },
  { key: "check", label: "自動にしたあとも、人が見る時間", note: "1回あたり。0にはなりません", unit: "分" },
  { key: "build", label: "作って、試すのにかかる時間", note: "書き出しと、手作業との見比べも入れる", unit: "時間" },
  { key: "wage", label: "1時間あたりの人件費（入れなくてもよい）", note: "給料に、社会保険料の会社の分を足した額", unit: "円" },
];

/** 分を「○時間○分」にする。100時間からは、時間だけ */
function hours(minutes: number) {
  const m = Math.round(minutes);
  if (m < 60) return `${m}分`;
  const h = Math.floor(m / 60);
  const rest = m % 60;
  return h >= 100 || rest === 0 ? `${Math.round(m / 60).toLocaleString("ja-JP")}時間` : `${h}時間${rest}分`;
}

/** 自動にすると減る時間と、作るのにかけた時間を取り戻すまでの月数（入れた数字のかけ算と割り算だけ。送信はしない） */
export default function TimeSavingCalculator() {
  const id = useId();
  const [v, setV] = useState<Values>(EMPTY);

  const each = parse(v.each);
  const times = parse(v.times);
  const check = parse(v.check);
  const build = parse(v.build) * 60;
  const wage = parse(v.wage);
  const ready = each > 0 && times > 0;
  const worse = ready && check >= each;
  const monthly = ready && !worse ? (each - check) * times : 0;
  const months = monthly > 0 && build > 0 ? build / monthly : 0;

  const rows: { label: string; value: string }[] = [];
  if (monthly > 0) {
    rows.push({ label: "いま、1か月にかかっている時間", value: hours(each * times) });
    rows.push({ label: "1年で減る時間", value: hours(monthly * 12) });
    if (build > 0) {
      rows.push({ label: "作る時間を取り戻すまで", value: months > 60 ? "5年より長い" : months <= 1 ? "1か月以内" : `約${Math.ceil(months)}か月` });
      rows.push({ label: "はじめの1年で、差し引き", value: monthly * 12 > build ? `${hours(monthly * 12 - build)} 減る` : `${hours(build - monthly * 12)} 増える` });
    }
    if (wage > 0) rows.push({ label: "1年で減る時間を、人件費にすると", value: `約${Math.round((monthly * 12 * wage) / 60).toLocaleString("ja-JP")}円` });
  }

  const message = !ready
    ? "1回にかかる時間と、1か月の回数を入れると、ここに減る時間が出ます。"
    : worse
      ? "人が見る時間のほうが長く、減る時間がありません。いまのやり方のほうが早い仕事です。"
      : months > 12
        ? "1年では、作る時間を取り戻せません。自動にするより、要らない手順を減らすほうを先に考えてください。"
        : monthly < 60
          ? "減る時間は、月に1時間もありません。まちがいを減らしたい、忘れたくない、という理由があるときだけ進めます。"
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
        <p className="text-[13px] font-bold">1か月に減る時間</p>
        <p className="mt-1 text-[clamp(30px,4.4vw,46px)] font-bold leading-[1.2] text-[var(--v2-blue-deep)]">{hours(monthly)}</p>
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
          入れた数字を計算しただけの目安です。道具の利用料は入っていません。減った時間は、給料が減るのではなく、ほかの仕事に使える時間です。入れた数字は、どこにも送られません。
        </p>
      </div>
    </div>
  );
}
