import type { ReactNode } from "react";
import { CompareTable, FactRows, GuideSection, StatusBox } from "@/components/area/GuideParts";
import { Phrase } from "@/components/ui/Phrase";
import { jaDate } from "@/lib/data/katsushikaPrograms";
import { costForCap, estimate, fraction, man } from "@/lib/data/subsidyMath";
import { programBox, programById, type WebsiteProgram } from "@/lib/data/websitePrograms";

/** 目安の表に出す制作費（税抜） */
const COSTS = [100_000, 200_000, 300_000, 400_000, 600_000, 1_000_000];

const useFor = (p: WebsiteProgram) =>
  p.covers.fresh && p.covers.renewal ? "はじめて作るとき・作り直すとき" : p.covers.fresh ? "はじめて作るときだけ" : "いまのホームページを直すとき";

function Program({ p, today, single }: { p: WebsiteProgram; today: string; single: boolean }) {
  const rows: { label: string; value: ReactNode; note?: ReactNode }[] = [
    { label: "補助の割合と上限", value: `対象の費用の${fraction(p.rate)}・${man(p.cap)}まで`, note: p.capNote && `${p.capNote}。` },
    { label: "上限に届く費用", value: `対象の費用が${man(costForCap(p))}のとき`, note: "それより多くかかっても、補助の額は変わりません。" },
    { label: "使えるとき", value: useFor(p), note: p.coversNote && `${p.coversNote}。` },
    { label: "使える人", value: `${p.who}。` },
    { label: "申請の順番", value: p.order === "before" ? "作る前に申請する" : "作って支払ったあとに申請する", note: `${p.first}。` },
    { label: "申請の期限", value: `${jaDate(p.closesOn)}まで`, note: p.closesNote && `${p.closesNote}。` },
    { label: "窓口", value: p.desk, note: p.tel && `電話 ${p.tel}` },
  ];
  return (
    <div>
      {!single && (
        <h3 className="mb-4 text-[17px] font-bold leading-[1.6] md:text-[19px]">
          <Phrase>{p.name}</Phrase>
        </h3>
      )}
      <StatusBox status={programBox(p, today)} title={single ? p.name : "2026年度の申請"} />
      <div className="mt-6">
        <FactRows rows={rows} />
      </div>
    </div>
  );
}

/** 区・市の補助の、金額・期限・窓口（lib/data/websitePrograms.ts の値から出す。受付の状況は日付で変わる） */
export default function ProgramPanel({ ids, today, title, intro }: { ids: string[]; today: string; title: string; intro?: ReactNode }) {
  const programs = ids.map(programById);
  return (
    <GuideSection id="program" en="At a Glance" title={title} tone="gray" intro={intro}>
      <div className="space-y-14">
        {programs.map((p) => (
          <Program key={p.id} p={p} today={today} single={programs.length === 1} />
        ))}
      </div>
    </GuideSection>
  );
}

/** 制作費ごとの、補助の額と自分で払う額 */
export function EstimateTable({ id }: { id: string }) {
  const p = programById(id);
  return (
    <>
      <CompareTable
        caption={`${p.area}「${p.name}」の、制作費ごとの補助の目安`}
        head={["制作費（税抜）", "補助の目安", "自分で払う額（税抜）"]}
        rows={COSTS.map((c) => {
          const s = estimate(p, c);
          return [man(c), `${man(s)}${s === p.cap ? "（上限）" : ""}`, man(c - s)];
        })}
      />
      <p className="mt-4 max-w-[52em] text-[13px] leading-[1.9] text-[var(--v2-ink-sub)]">
        制作費のすべてが補助の対象になったときの計算です。対象にならない費用が入っていると、補助は少なくなります。消費税は、別にかかります。
      </p>
    </>
  );
}
