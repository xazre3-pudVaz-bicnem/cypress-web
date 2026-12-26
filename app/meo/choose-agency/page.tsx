import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import { chooseAgencyGuide } from "@/lib/data/meoGuides/store";

// 文章と出典は lib/data/meoGuides/store.ts
export const metadata = guideMetadata(chooseAgencyGuide);

export default function Page() {
  return <GuidePage guide={chooseAgencyGuide} parent={{ name: "MEO対策", href: "/meo" }} />;
}
