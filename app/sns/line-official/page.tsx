import { GuideSection } from "@/components/area/GuideParts";
import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import LinePlanCalculator from "@/components/shared/LinePlanCalculator";
import { snsLineGuide } from "@/lib/data/serviceGuides/snsLine";

export const metadata = guideMetadata(snsLineGuide);

export default function LineOfficialPage() {
  return (
    <GuidePage guide={snsLineGuide} parent={{ name: "SNS集客の始め方", href: "/sns" }}>
      <GuideSection id="calc" en="Calculator" title="何通になるか、どのプランで足りるかを計算する" tone="gray" wide>
        <LinePlanCalculator />
      </GuideSection>
    </GuidePage>
  );
}
