import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import { aiChatbotGuide } from "@/lib/data/serviceGuides/aiChatbot";

export const metadata = guideMetadata(aiChatbotGuide);

// 文章と出典は lib/data/serviceGuides/aiChatbot.ts。「このサイトの窓口」の説明は lib/chatPrompt.ts の決まりとそろえる
export default function ChatbotPage() {
  return <GuidePage guide={aiChatbotGuide} parent={{ name: "AI活用の始め方", href: "/ai" }} />;
}
