import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import { rankingGuide } from "@/lib/data/meoGuides/ranking";

// 文章と出典は lib/data/meoGuides/ranking.ts
export const metadata = guideMetadata(rankingGuide);

export default function Page() {
  return <GuidePage guide={rankingGuide} parent={{ name: "MEO対策", href: "/meo" }} />;
}
