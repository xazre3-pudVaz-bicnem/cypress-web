import { GuideSection } from "@/components/area/GuideParts";
import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import StartPlanner from "@/components/shared/StartPlanner";
import { phrases } from "@/components/ui/Phrase";
import { gettingStartedGuide } from "@/lib/data/serviceGuides/gettingStarted";
import { START_TASKS } from "@/lib/startPlan";

// 文章と出典は lib/data/serviceGuides/gettingStarted.ts、計画の中身は lib/startPlan.ts
export const metadata = guideMetadata(gettingStartedGuide);

/** 作業の題名を、語の途中で折り返さないように区切ったもの */
const TITLES = Object.fromEntries(START_TASKS.map((t) => [t.title, phrases(t.title)]));

export default function GettingStartedPage() {
  return (
    <GuidePage
      guide={gettingStartedGuide}
      parent={{ name: "サービス", href: "/services" }}
      before={
        <GuideSection
          id="plan"
          en="12-week plan"
          title="最初の12週間の計画を作る"
          tone="gray"
          wide
          intro={<p>4つ選ぶと、1週ごとにすることが、日付とくわしい手順へのリンクつきで並びます。使える時間に入らない分は、次の週に続きます。</p>}
        >
          <StartPlanner titles={TITLES} />
        </GuideSection>
      }
    />
  );
}
