import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import { osteopathic } from "@/lib/data/industryGuides/osteopathic";

export const metadata = guideMetadata(osteopathic);

export default function Page() {
  return <GuidePage guide={osteopathic} parent={{ name: "業種別の集客", href: "/industries" }} />;
}
