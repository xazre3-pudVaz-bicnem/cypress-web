import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import { construction } from "@/lib/data/industryGuides/housing";

export const metadata = guideMetadata(construction);

export default function Page() {
  return <GuidePage guide={construction} parent={{ name: "業種別の集客", href: "/industries" }} />;
}
