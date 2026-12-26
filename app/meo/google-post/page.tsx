import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import { postGuide } from "@/lib/data/meoGuides/content";

// 文章と出典は lib/data/meoGuides/content.ts
export const metadata = guideMetadata(postGuide);

export default function Page() {
  return <GuidePage guide={postGuide} parent={{ name: "MEO対策", href: "/meo" }} />;
}
