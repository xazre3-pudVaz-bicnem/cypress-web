import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import { aiContentGuide } from "@/lib/data/serviceGuides/aiContent";

export const metadata = guideMetadata(aiContentGuide);

// 文章と出典は lib/data/serviceGuides/aiContent.ts
export default function AiContentPage() {
  return <GuidePage guide={aiContentGuide} parent={{ name: "AI活用の始め方", href: "/ai" }} />;
}
