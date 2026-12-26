import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import { cleaning } from "@/lib/data/industryGuides/homeService";

export const metadata = guideMetadata(cleaning);

export default function Page() {
  return <GuidePage guide={cleaning} parent={{ name: "業種別の集客", href: "/industries" }} />;
}
