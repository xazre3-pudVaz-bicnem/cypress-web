import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import { aiHub } from "@/lib/data/serviceGuides/aiHub";

// 文章と出典は lib/data/serviceGuides/aiHub.ts
export const metadata = guideMetadata(aiHub);

export default function AiPage() {
  return <GuidePage guide={aiHub} />;
}
