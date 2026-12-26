import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import { localKeywordGuide } from "@/lib/data/meoGuides/content";

// 文章と出典は lib/data/meoGuides/content.ts
export const metadata = guideMetadata(localKeywordGuide);

export default function Page() {
  return <GuidePage guide={localKeywordGuide} parent={{ name: "MEO対策", href: "/meo" }} />;
}
