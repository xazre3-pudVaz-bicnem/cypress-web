"use client";

import { useId, useMemo, useState } from "react";
import Link from "next/link";
import PillChoice, { PillChecks } from "@/components/shared/PillChoice";
import { Chunks } from "@/components/ui/Chunks";
import CopyButton from "@/components/ui/CopyButton";
import { CONTACT_DRAFT_KEY } from "@/lib/contact";
import { HAVES, makeStartPlan, mondayOf, START_KINDS, WEEK_MINUTES, type Have, type PlanItem, type PlanWeek, type StartKind, type StartTask } from "@/lib/startPlan";

const STARTS = [
  { value: "0", label: "今週" },
  { value: "1", label: "来週" },
  { value: "2", label: "再来週" },
];
/** はじめに見せる週の数（残りは、押すと開く） */
const FIRST = 4;
/** 選ぶ前に見せる例（日付は出さない。サーバーで作った画面と、ずれないように） */
const SAMPLE = makeStartPlan({ kind: "shop", have: ["map", "site"], minutes: 60, monday: new Date(2026, 0, 5) }).weeks.slice(0, FIRST);
const linkClass = "text-[13px] font-bold text-[var(--v2-blue)] underline underline-offset-4 hover:no-underline";

/** することが無い週に書く言葉 */
const SPARE = "遅れた分を取り戻す（終わっていれば、1か月の時間割を始める）";
const itemName = (i: PlanItem) => `${i.cont ? "つづき：" : ""}${i.title}`;

/** 表計算ソフトに貼る表。1行に1つの作業で、担当と、終わった日は空けておく */
function toSheet(weeks: PlanWeek[]): string {
  const rows = weeks.flatMap((w) =>
    w.items.length === 0
      ? [[`${w.week}週目`, w.from, SPARE, "", "", "", ""]]
      : w.items.map((i) => [`${w.week}週目`, w.from, itemName(i), String(i.spend), `https://www.cypress-all.co.jp${i.href}`, "", ""]),
  );
  return [["週", "始まる日", "すること", "分", "くわしい手順", "担当", "終わった日"], ...rows].map((r) => r.join("\t")).join("\n");
}

/** 12週間の表に入らなかった作業の一覧（くわしい手順へのリンクつき） */
function TaskList({ heading, tasks }: { heading: string; tasks: StartTask[] }) {
  return (
    <div className="mt-3 text-[13px] leading-[1.9]">
      <p className="font-bold">{heading}</p>
      <ul className="mt-1 grid gap-x-6 sm:grid-cols-2">
        {tasks.map((t) => (
          <li key={t.title} className="relative pl-4 before:absolute before:left-0 before:top-[0.85em] before:h-1 before:w-1 before:rounded-full before:bg-[var(--v2-blue)]">
            <Link href={t.href} className="underline decoration-[var(--v2-line)] underline-offset-4 hover:text-[var(--v2-blue)]">
              {t.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** 仕事の種類・いまあるもの・使える時間を選ぶと、最初の12週間の計画を作る（画面の中だけで作る。相談のフォームで送るまで、送信はしない）。titles は、文節に区切った作業の題名 */
export default function StartPlanner({ titles }: { titles: Record<string, readonly string[]> }) {
  const id = useId();
  const [kind, setKind] = useState<StartKind | "">("");
  const [have, setHave] = useState<Have[]>([]);
  const [minutes, setMinutes] = useState("60");
  const [start, setStart] = useState("1");
  const [open, setOpen] = useState(false);
  // 今日の日付は、画面を開いた人が選んだときに読む（サーバーで作ったページの日付とずれないように）
  const [today, setToday] = useState<Date | null>(null);

  const plan = useMemo(
    () => (kind && today ? makeStartPlan({ kind, have, minutes: Number(minutes), monday: mondayOf(today, Number(start)) }) : null),
    [kind, have, minutes, start, today],
  );
  const pick = (k: StartKind | "") => {
    setToday(new Date());
    setKind(k);
  };
  const toggle = (h: Have) => setHave((old) => (old.includes(h) ? old.filter((x) => x !== h) : [...old, h]));

  const label = START_KINDS.find((k) => k.value === kind)?.label ?? "";
  const saveDraft = () => {
    if (!plan) return;
    try {
      const list = plan.weeks.map((w) => `${w.week}週目（${w.from}〜）${w.items.map(itemName).join("／") || SPARE}`);
      sessionStorage.setItem(
        CONTACT_DRAFT_KEY,
        `最初の12週間の計画\n仕事：${label}\nいまあるもの：${HAVES.filter((h) => have.includes(h.value)).map((h) => h.label).join("・") || "なし"}\n1週間に使える時間：${WEEK_MINUTES.find((m) => m.value === minutes)?.label}\n\n${list.join("\n")}\n\nこのうち、頼みたい所：\nホームページの場所（URL）：\n業種と地域：`,
      );
    } catch {
      // 保存できない端末では、空のフォームを開く
    }
  };

  const shown = plan ? (open ? plan.weeks : plan.weeks.slice(0, FIRST)) : [];

  return (
    <div className="grid overflow-hidden rounded-[16px] border border-[var(--v2-line)] bg-white lg:grid-cols-[1fr_1.45fr]">
      <div className="space-y-6 p-5 sm:p-7">
        <PillChoice<StartKind | ""> legend="どんな仕事ですか" name={`${id}-kind`} options={START_KINDS} value={kind} onChange={pick} />
        <PillChecks legend="いま、あるもの" note="無いものは、選ばずに進んでください" options={HAVES} values={have} onToggle={toggle} />
        <PillChoice legend="1週間に使える時間" name={`${id}-minutes`} options={WEEK_MINUTES} value={minutes} onChange={setMinutes} />
        <PillChoice legend="いつから始めますか" name={`${id}-start`} options={STARTS} value={start} onChange={setStart} />
      </div>

      <div className="min-w-0 bg-[var(--v2-blue-pale)] p-5 sm:p-7">
        <p className="text-[14px] font-bold" aria-live="polite">
          {plan ? `${plan.weeks[0].from}から、12週間の計画` : "最初の12週間の計画"}
        </p>
        {plan ? (
          <>
            <ol className="mt-4 divide-y divide-[var(--v2-line)] rounded-[10px] bg-white px-4">
              {shown.map((w) => (
                <li key={w.week} className="gap-x-3 py-4 text-[14px] leading-[1.7] sm:grid sm:grid-cols-[4.2em_minmax(0,1fr)]">
                  <span className="mb-1.5 flex items-baseline gap-2 sm:mb-0 sm:block">
                    <span className="block whitespace-nowrap font-bold text-[var(--v2-blue-deep)] sm:text-inherit">{w.week}週目</span>
                    <span className="block whitespace-nowrap text-[12px] tabular-nums text-[var(--v2-ink-sub)]">{w.from}〜</span>
                  </span>
                  <span className="block space-y-3">
                    {w.items.length === 0 && (
                      <span className="block text-[var(--v2-ink-sub)]">
                        遅れた分を取り戻す週です。終わっていれば、
                        <a href="#solo" className={linkClass}>
                          1か月の時間割
                        </a>
                        を始めます。
                      </span>
                    )}
                    {w.items.map((i) => (
                      <span key={i.title} className="block">
                        <span className="font-bold">
                          {i.cont && <span className="text-[var(--v2-blue-deep)]">つづき：</span>}
                          <Chunks parts={titles[i.title] ?? [i.title]} />
                        </span>
                        <span className="ml-1.5 whitespace-nowrap text-[12px] text-[var(--v2-ink-sub)]">{i.spend}分</span>
                        {!i.cont && (
                          <span className="mt-0.5 block text-[13px] leading-[1.8]">
                            {i.body}
                            <Link href={i.href} className={`${linkClass} ml-1.5 inline-block`}>
                              {i.link}
                            </Link>
                          </span>
                        )}
                      </span>
                    ))}
                  </span>
                </li>
              ))}
            </ol>
            <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className={`mt-2 min-h-[44px] ${linkClass}`}>
              {open ? `はじめの${FIRST}週間だけにする` : `${FIRST + 1}〜12週目も見る`}
            </button>
            {plan.afterSite.length > 0 && (
              <TaskList heading="ホームページができてから、すること" tasks={plan.afterSite} />
            )}
            {plan.rest.length > 0 && (
              <TaskList heading="13週目から、すること" tasks={plan.rest} />
            )}
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
              <CopyButton text={toSheet(plan.weeks)} label="12週間の計画を、表でコピーする" idle="表をコピー" />
              <Link href="/contact?type=general" onClick={saveDraft} className={`${linkClass} inline-flex min-h-[40px] items-center`}>
                この計画を添えて相談する
              </Link>
            </div>
          </>
        ) : (
          <>
            <p className="mt-3 text-[13px] leading-[1.9]">仕事の種類を選ぶと、することが1週ずつ並びます。コピーしてExcelに貼ると、担当と、終わった日の欄も付いています。</p>
            <p className="mt-5 text-[12px] font-bold text-[var(--v2-ink-sub)]">例：来てもらうお店（地図とホームページがあり、1週間に1時間）</p>
            <ol className="mt-2 divide-y divide-[var(--v2-line)] rounded-[10px] bg-white px-4">
              {SAMPLE.map((w) => (
                <li key={w.week} className="grid grid-cols-[4.2em_minmax(0,1fr)] gap-x-3 py-3 text-[13px] leading-[1.8]">
                  <span className="whitespace-nowrap font-bold">{w.week}週目</span>
                  <span>
                    {w.items.map((i) => (
                      <span key={i.title} className="block">
                        {i.cont ? "つづき：" : ""}
                        <Chunks parts={titles[i.title] ?? [i.title]} />
                      </span>
                    ))}
                  </span>
                </li>
              ))}
            </ol>
          </>
        )}
        <p className="mt-4 text-[12px] leading-[1.9] text-[var(--v2-ink-sub)]">
          順番と時間は、はじめて取り組むときのめやすです。順位や、お客様の増える数をお約束するものではありません。選んだ内容は、相談のフォームで送るまで、どこにも送られません。
        </p>
      </div>
    </div>
  );
}
