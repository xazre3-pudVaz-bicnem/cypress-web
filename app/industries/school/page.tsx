import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import { school } from "@/lib/data/industryGuides/people";

export const metadata = guideMetadata(school);

export default function Page() {
  return <GuidePage guide={school} parent={{ name: "業種別の集客", href: "/industries" }} />;
}
