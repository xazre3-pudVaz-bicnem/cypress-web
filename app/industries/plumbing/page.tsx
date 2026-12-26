import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import { plumbing } from "@/lib/data/industryGuides/homeService";

export const metadata = guideMetadata(plumbing);

export default function Page() {
  return <GuidePage guide={plumbing} parent={{ name: "業種別の集客", href: "/industries" }} />;
}
