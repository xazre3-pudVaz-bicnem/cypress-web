import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import MeoSelfCheck, { type CheckGroupView } from "@/components/meo/MeoSelfCheck";
import { Phrase, phrases } from "@/components/ui/Phrase";
import { auditGuide } from "@/lib/data/meoGuides/audit";
import { CHECK_COUNT, CHECK_GROUPS } from "@/lib/data/meoGuides/selfCheck";

// 質問は lib/data/meoGuides/selfCheck.ts、ページの文章と出典は lib/data/meoGuides/audit.ts
export const metadata = guideMetadata(auditGuide);

/** 画面側の部品には、文節に区切った文字を渡す（区切りの辞書を、ブラウザに送らないため） */
const GROUPS: CheckGroupView[] = CHECK_GROUPS.map((g) => ({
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

export default function MeoAuditPage() {
  return (
    <GuidePage
      guide={auditGuide}
      parent={{ name: "MEO対策", href: "/meo" }}
      before={
        <section aria-labelledby="check" className="py-16 md:py-24" style={{ background: "var(--v2-bg)" }}>
          <div className="mx-auto max-w-[1180px] px-6">
            <p className="v2-display text-[clamp(36px,4.4vw,64px)] leading-[0.95] text-[var(--v2-blue)]" aria-hidden>
              Questions
            </p>
            <h2 id="check" className="mt-3 scroll-mt-24 text-[19px] font-bold leading-[1.6] tracking-[0.02em] md:text-[23px]">
              <Phrase>{`${CHECK_COUNT}の質問に答える`}</Phrase>
            </h2>
            <p className="mt-4 max-w-[46em] text-[14px] leading-[2] text-[var(--v2-ink-sub)] md:text-[15px]">
              「はい」は、できている、という意味です。迷ったら「分からない」を選んでください。
            </p>
            <div className="mt-10">
              <MeoSelfCheck groups={GROUPS} />
            </div>
          </div>
        </section>
      }
    />
  );
}
