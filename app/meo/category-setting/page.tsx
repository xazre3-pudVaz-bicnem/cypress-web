import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import { categoryGuide } from "@/lib/data/meoGuides/profile";

// 文章と出典は lib/data/meoGuides/profile.ts
export const metadata = guideMetadata(categoryGuide);

export default function Page() {
  return <GuidePage guide={categoryGuide} parent={{ name: "MEO対策", href: "/meo" }} />;
}
