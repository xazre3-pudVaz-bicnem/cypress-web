"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { Chunks } from "@/components/ui/Chunks";
import CopyButton from "@/components/ui/CopyButton";
import { ExampleButtons, inputClass, parseNumber as parse, percent } from "@/components/shared/NumberField";
import { CONTACT_DRAFT_KEY } from "@/lib/contact";

type Key = "shown" | "clicks" | "visits" | "asks" | "jobs";
type Month = "before" | "now";
type Values = Record<Key, Record<Month, string>>;

const blank = { before: "", now: "" };
const EMPTY: Values = { shown: blank, clicks: blank, visits: blank, asks: blank, jobs: blank };
/** 使い方を見るための例。実際の平均や、当社の実績ではない */
const EXAMPLE: Values = {
  shown: { before: "4,200", now: "4,300" },
  clicks: { before: "130", now: "90" },
  visits: { before: "320", now: "290" },
  asks: { before: "6", now: "6" },
  jobs: { before: "3", now: "3" },
};

const FIELDS: { key: Key; label: string; note: string; unit: string }[] = [
  { key: "shown", label: "検索で表示された回数", note: "Search Consoleの「合計表示回数」", unit: "回" },
  { key: "clicks", label: "検索から押された回数", note: "Search Consoleの「合計クリック数」", unit: "回" },
  { key: "visits", label: "ホームページに来た回数", note: "アナリティクスの「セッション」", unit: "回" },
  { key: "asks", label: "問い合わせ", note: "電話・フォーム・LINEの合計。営業の連絡は除く", unit: "件" },
  { key: "jobs", label: "仕事になった数", note: "見積もりのあとに、頼まれた件数", unit: "件" },
];
const MONTHS: { key: Month; label: string }[] = [
  { key: "before", label: "その前の月" },
  { key: "now", label: "先月" },
];

type StepId = "shown" | "ctr" | "visits" | "ask" | "job";
type Step = { id: StepId; label: string; before: number; now: number; rate: boolean };

/** 下がった所ごとの、最初にすること。理由は言い切らない（数字だけでは決められない）。見出しは、語の途中で折り返さないように区切っておく */
const ADVICE: Record<StepId, { head: string[]; body: string; href: string; link: string }> = {
  shown: {
    head: ["検索で", "見つかる機会が、", "減っています"],
    body: "去年の同じ月も減っていれば、季節のせいかもしれません。そうでなければ、減ったページと言葉を3つずつ書き出します。",
    href: "/problems/ranking#pattern",
    link: "グラフの形で、理由を見分ける",
  },
  ctr: {
    head: ["検索に", "出ているのに、", "押される割合が", "下がっています"],
    body: "題名と説明文が、お客様の探している言葉に答えているかを見ます。",
    href: "/seo/internal-seo#title",
    link: "ページの題名の付け方",
  },
  visits: {
    head: ["ホームページに", "来る人が、", "減っています"],
    body: "検索・SNS・広告・紹介のうち、どこから来る人が減ったかを見ます。どれも急に減っていたら、数える印（タグ）が外れていないかを先に確かめます。",
    href: "#channels",
    link: "どこから来たかの見方",
  },
  ask: {
    head: ["来た人のうち、", "問い合わせる", "割合が", "下がっています"],
    body: "はじめに、自分のスマホから電話とフォームを試します。動いていたら、よく見られているページの、金額と行ける町の書き方を見直します。",
    href: "/problems/no-inquiries",
    link: "止まっている所の見つけ方",
  },
  job: {
    head: ["問い合わせのうち、", "仕事になる", "割合が", "下がっています"],
    body: "断った理由を3つ書き出します。「遠い」「予算が合わない」が多ければ、行ける町と金額の目安を、先にホームページに書きます。",
    href: "/problems/no-inquiries#answers",
    link: "書いておく5つのこと",
  },
};

const count = (n: number) => n.toLocaleString("ja-JP");
const show = (s: Step, n: number) => (s.rate ? percent(n) : `${count(n)}回`);
const change = (s: Step) => s.now / s.before - 1;

/** 2か月分の数字から、いちばん下がった所を1つ出す（割り算だけ。送信はしない） */
export default function MonthCompare() {
  const id = useId();
  const [v, setV] = useState<Values>(EMPTY);

  const filled = (k: Key) => v[k].before.trim() !== "" && v[k].now.trim() !== "";
  const num = (k: Key, m: Month) => parse(v[k][m]);

  const steps: Step[] = [];
  const add = (s: Step) => s.before > 0 && steps.push(s);
  const rate = (sid: StepId, label: string, top: Key, bottom: Key) => {
    if (!filled(top) || !filled(bottom) || !num(bottom, "before") || !num(bottom, "now")) return;
    add({ id: sid, label, before: num(top, "before") / num(bottom, "before"), now: num(top, "now") / num(bottom, "now"), rate: true });
  };
  if (filled("shown")) add({ id: "shown", label: "検索で表示された回数", before: num("shown", "before"), now: num("shown", "now"), rate: false });
  rate("ctr", "表示されたうち、押された割合", "clicks", "shown");
  if (filled("visits")) add({ id: "visits", label: "ホームページに来た回数", before: num("visits", "before"), now: num("visits", "now"), rate: false });
  rate("ask", "来たうち、問い合わせた割合", "asks", "visits");
  rate("job", "問い合わせのうち、仕事になった割合", "jobs", "asks");

  const falls = steps.filter((s) => change(s) < -0.1);
  // 来た回数の減りが、検索から押された数の減りで説明できるときは、検索のほうを見てもらう
  const bySearch = falls.some((s) => s.id === "shown" || s.id === "ctr") && filled("clicks");
  const clicksDrop = num("clicks", "before") - num("clicks", "now");
  const worst = falls.filter((s) => s.id !== "visits" || !bySearch || s.before - s.now > clicksDrop * 1.5).sort((a, b) => change(a) - change(b))[0];
  const ready = steps.length > 0;
  const few = filled("asks") && Math.min(num("asks", "before"), num("asks", "now")) < 10;

  const headline = !ready ? ["2か月分の数字を", "入れてください"] : worst ? ADVICE[worst.id].head : ["1割より大きく", "下がった所は、", "ありません"];
  const record = [
    "毎月の数字の記録（その前の月 → 先月）",
    ...FIELDS.filter((f) => filled(f.key)).map((f) => `${f.label}：${count(num(f.key, "before"))}${f.unit} → ${count(num(f.key, "now"))}${f.unit}`),
    ...steps.filter((s) => s.rate).map((s) => `${s.label}：${percent(s.before)} → ${percent(s.now)}`),
    `最初に見る所：${headline.join("")}`,
    "今月直す所（1つだけ）：",
  ].join("\n");

  const set = (key: Key, month: Month, value: string) => setV((old) => ({ ...old, [key]: { ...old[key], [month]: value } }));
  const saveDraft = () => {
    try {
      sessionStorage.setItem(CONTACT_DRAFT_KEY, `${record}\n\nホームページの場所（URL）：\n業種と地域：\n聞きたいこと：`);
    } catch {
      // 保存できないときは、数字を入れずにフォームへ進む
    }
  };
  const linkClass = "font-bold text-[var(--v2-blue-deep)] underline underline-offset-4 hover:no-underline";

  return (
    <div className="grid overflow-hidden rounded-[16px] border border-[var(--v2-line)] bg-white lg:grid-cols-[1.15fr_1fr]">
      <div className="p-5 sm:p-7">
        <div className="space-y-5">
          {FIELDS.map((f) => (
            <fieldset key={f.key} className="min-w-0">
              <legend className="text-[14px] font-bold leading-[1.6]">
                {f.label}
                <span className="block text-[12px] font-medium text-[var(--v2-ink-sub)]">{f.note}</span>
              </legend>
              <div className="mt-1.5 grid grid-cols-2 gap-3">
                {MONTHS.map((m) => (
                  <div key={m.key} className="min-w-0">
                    <label htmlFor={`${id}-${f.key}-${m.key}`} className="block text-[12px] leading-[1.7]">
                      {m.label}
                    </label>
                    <span className="mt-0.5 flex items-center gap-1.5">
                      <input
                        id={`${id}-${f.key}-${m.key}`}
                        inputMode="numeric"
                        autoComplete="off"
                        placeholder="0"
                        value={v[f.key][m.key]}
                        onChange={(e) => set(f.key, m.key, e.target.value)}
                        className={inputClass}
                      />
                      <span className="shrink-0 text-[13px]">{f.unit}</span>
                    </span>
                  </div>
                ))}
              </div>
            </fieldset>
          ))}
        </div>
        <div className="mt-5">
          <ExampleButtons onExample={() => setV(EXAMPLE)} onClear={() => setV(EMPTY)} />
        </div>
      </div>

      <div className="flex flex-col justify-center bg-[var(--v2-blue-pale)] p-5 sm:p-7" aria-live="polite">
        <p className="text-[13px] font-bold">最初に見る所</p>
        <p className="mt-1 text-[clamp(19px,2.2vw,25px)] font-bold leading-[1.6] text-[var(--v2-blue-deep)]">
          <Chunks parts={headline} />
        </p>
        {worst && (
          <p className="mt-2 text-[14px] leading-[1.9]">
            {ADVICE[worst.id].body}
            <a href={ADVICE[worst.id].href} className={linkClass}>
              {ADVICE[worst.id].link}
            </a>
          </p>
        )}
        {ready && !worst && <p className="mt-2 text-[14px] leading-[1.9]">増えた所を1つ選んで、先月したことを書き留めておきます。それを、もう1か月続けます。</p>}
        {!ready && <p className="mt-2 text-[14px] leading-[1.9]">全部そろっていなくても大丈夫です。分かるものだけでも、比べられます。</p>}
        {ready && (
          <>
            <dl className="mt-4 space-y-2 border-t border-[var(--v2-line)] pt-4 text-[13px] leading-[1.8]">
              {steps.map((s) => (
                <div key={s.id} className="flex flex-wrap justify-between gap-x-4">
                  <dt>{s.label}</dt>
                  <dd className={`font-bold ${worst?.id === s.id ? "text-[var(--v2-blue-deep)] underline decoration-2 underline-offset-4" : ""}`}>
                    {show(s, s.before)} → {show(s, s.now)}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 text-[13px]">
              <CopyButton text={record} label="数字の記録をコピー" idle="記録としてコピー" />
              <Link href="/contact?type=seo" onClick={saveDraft} className={linkClass}>
                この数字を添えて相談する
              </Link>
            </div>
          </>
        )}
        <p className="mt-4 text-[12px] leading-[1.9] text-[var(--v2-ink-sub)]">
          {few && "問い合わせが10件より少ない月は、1件のちがいで割合が大きく動きます。3か月分ずつ足して入れてください。"}
          1割より大きく下がった所のうち、いちばん下がった所を出しています。入れた数字は、相談のフォームで送るまで、どこにも送られません。
        </p>
      </div>
    </div>
  );
}
