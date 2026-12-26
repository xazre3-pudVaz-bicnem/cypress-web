import { GuideSection } from "@/components/area/GuideParts";
import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import TimeSavingCalculator from "@/components/shared/TimeSavingCalculator";
import { aiAutomationGuide } from "@/lib/data/serviceGuides/aiAutomation";

export const metadata = guideMetadata(aiAutomationGuide);

// 文章と出典は lib/data/serviceGuides/aiAutomation.ts
export default function AutomationPage() {
  return (
    <GuidePage
      guide={aiAutomationGuide}
      parent={{ name: "AI活用の始め方", href: "/ai" }}
      before={
        <GuideSection id="calc" en="Calculator" title="自動にすると、何時間減るかを計算する" tone="gray" wide>
          <TimeSavingCalculator />
        </GuideSection>
      }
    />
  );
}
