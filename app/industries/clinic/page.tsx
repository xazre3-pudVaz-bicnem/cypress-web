import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import { clinic } from "@/lib/data/industryGuides/clinic";

export const metadata = guideMetadata(clinic);

export default function Page() {
  return <GuidePage guide={clinic} parent={{ name: "業種別の集客", href: "/industries" }} />;
}
