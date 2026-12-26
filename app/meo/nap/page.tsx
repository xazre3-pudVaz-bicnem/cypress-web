import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import { napGuide } from "@/lib/data/meoGuides/profile";

// 文章と出典は lib/data/meoGuides/profile.ts
export const metadata = guideMetadata(napGuide);

export default function Page() {
  return <GuidePage guide={napGuide} parent={{ name: "MEO対策", href: "/meo" }} />;
}
