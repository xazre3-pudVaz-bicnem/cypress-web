import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import { snsInstagramGuide } from "@/lib/data/serviceGuides/snsInstagram";

export const metadata = guideMetadata(snsInstagramGuide);

// 文章と出典は lib/data/serviceGuides/snsInstagram.ts
export default function InstagramPage() {
  return <GuidePage guide={snsInstagramGuide} parent={{ name: "SNS集客の始め方", href: "/sns" }} />;
}
