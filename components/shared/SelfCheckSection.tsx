import SelfCheck, { type CheckGroupView, type SelfCheckTexts } from "@/components/shared/SelfCheck";
import { Phrase, phrases } from "@/components/ui/Phrase";
import type { CheckGroup } from "@/lib/selfCheck";

/** 画面側の部品には、文節に区切った文字を渡す（区切りの辞書を、ブラウザに送らないため） */
const toView = (groups: CheckGroup[]): CheckGroupView[] =>
  groups.map((g) => ({
    title: phrases(g.title),
    lead: g.lead,
    items: g.items.map((i) => ({
      id: i.id,
      q: phrases(i.q),
      why: i.why,
      fix: i.fix,
      fixParts: phrases(i.fix),
      how: i.how,
      link: { href: i.link.href, parts: phrases(i.link.label) },
      weight: i.weight,
    })),
  }));

/** 自己点検の区画。案内のページ（GuidePage）の before に入れて使う（地の色は1つめの区画と同じ、うすい灰色） */
export default function SelfCheckSection({ groups, count, texts }: { groups: CheckGroup[]; count: number; texts: SelfCheckTexts }) {
  return (
    <section aria-labelledby="check" className="py-16 md:py-24" style={{ background: "var(--v2-bg)" }}>
      <div className="mx-auto max-w-[1180px] px-6">
        <p className="v2-display text-[clamp(36px,4.4vw,64px)] leading-[0.95] text-[var(--v2-blue)]" aria-hidden>
          Questions
        </p>
        <h2 id="check" className="mt-3 scroll-mt-24 text-[19px] font-bold leading-[1.6] tracking-[0.02em] md:text-[23px]">
          <Phrase>{`${count}の質問に答える`}</Phrase>
        </h2>
        <p className="mt-4 max-w-[46em] text-[14px] leading-[2] text-[var(--v2-ink-sub)] md:text-[15px]">
          「はい」は、できている、という意味です。迷ったら「分からない」を選んでください。
        </p>
        <div className="mt-10">
          <SelfCheck groups={toView(groups)} texts={texts} />
        </div>
      </div>
    </section>
  );
}
