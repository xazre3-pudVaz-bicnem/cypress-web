import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import { aiServiceGuide } from "@/lib/data/serviceGuides/ai";

// 文章と出典は lib/data/serviceGuides/ai.ts
export const metadata = guideMetadata(aiServiceGuide);

export default function AiServicePage() {
  return <GuidePage guide={aiServiceGuide} parent={{ name: "サービス", href: "/services" }} />;
}
