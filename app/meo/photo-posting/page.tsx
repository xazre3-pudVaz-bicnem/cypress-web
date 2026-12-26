import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import { photoGuide } from "@/lib/data/meoGuides/content";

// 文章と出典は lib/data/meoGuides/content.ts
export const metadata = guideMetadata(photoGuide);

export default function Page() {
  return <GuidePage guide={photoGuide} parent={{ name: "MEO対策", href: "/meo" }} />;
}
