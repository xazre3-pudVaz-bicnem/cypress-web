import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import { nailSalon } from "@/lib/data/industryGuides/beauty";

export const metadata = guideMetadata(nailSalon);

export default function Page() {
  return <GuidePage guide={nailSalon} parent={{ name: "業種別の集客", href: "/industries" }} />;
}
