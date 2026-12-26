import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import { storeGuide } from "@/lib/data/meoGuides/store";

// 文章と出典は lib/data/meoGuides/store.ts
export const metadata = guideMetadata(storeGuide);

export default function Page() {
  return <GuidePage guide={storeGuide} parent={{ name: "MEO対策", href: "/meo" }} />;
}
