import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import { beauty } from "@/lib/data/industryGuides/beauty";

export const metadata = guideMetadata(beauty);

export default function Page() {
  return <GuidePage guide={beauty} parent={{ name: "業種別の集客", href: "/industries" }} />;
}
