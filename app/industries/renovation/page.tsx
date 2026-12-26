import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import { renovation } from "@/lib/data/industryGuides/housing";

export const metadata = guideMetadata(renovation);

export default function Page() {
  return <GuidePage guide={renovation} parent={{ name: "業種別の集客", href: "/industries" }} />;
}
