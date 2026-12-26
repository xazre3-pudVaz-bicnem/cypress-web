import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import { aiPromptGuide } from "@/lib/data/serviceGuides/aiPrompt";

export const metadata = guideMetadata(aiPromptGuide);

// 文章と、そのまま使える指示の文は lib/data/serviceGuides/aiPrompt.ts
export default function PromptDesignPage() {
  return <GuidePage guide={aiPromptGuide} parent={{ name: "AI活用の始め方", href: "/ai" }} />;
}
