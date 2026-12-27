import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import SubsidyDisclaimer from "@/components/shared/SubsidyDisclaimer";
import { trainingPlanningGuide } from "@/lib/data/serviceGuides/trainingPlanning";

// 文章と出典は lib/data/serviceGuides/trainingPlanning.ts。助成金に触れるので、共通の注意書きを必ず置く
export const metadata = guideMetadata(trainingPlanningGuide);

export default function TrainingPlanningPage() {
  return (
    <GuidePage guide={trainingPlanningGuide} parent={{ name: "法人研修", href: "/training" }}>
      <SubsidyDisclaimer bgColor="#ffffff" />
    </GuidePage>
  );
}
