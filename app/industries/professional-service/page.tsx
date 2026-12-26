import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import { professional } from "@/lib/data/industryGuides/people";

export const metadata = guideMetadata(professional);

export default function Page() {
  return <GuidePage guide={professional} parent={{ name: "業種別の集客", href: "/industries" }} />;
}
