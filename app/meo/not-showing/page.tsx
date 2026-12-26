import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import { notShowingGuide } from "@/lib/data/meoGuides/ranking";

// 文章と出典は lib/data/meoGuides/ranking.ts
export const metadata = guideMetadata(notShowingGuide);

export default function Page() {
  return <GuidePage guide={notShowingGuide} parent={{ name: "MEO対策", href: "/meo" }} />;
}
