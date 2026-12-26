import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import { realEstate } from "@/lib/data/industryGuides/housing";

export const metadata = guideMetadata(realEstate);

export default function Page() {
  return <GuidePage guide={realEstate} parent={{ name: "業種別の集客", href: "/industries" }} />;
}
