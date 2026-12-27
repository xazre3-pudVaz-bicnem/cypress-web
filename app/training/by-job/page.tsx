import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import { trainingByJobGuide } from "@/lib/data/serviceGuides/trainingByJob";

// 文章と出典は lib/data/serviceGuides/trainingByJob.ts
export const metadata = guideMetadata(trainingByJobGuide);

export default function TrainingByJobPage() {
  return <GuidePage guide={trainingByJobGuide} parent={{ name: "法人研修", href: "/training" }} />;
}
