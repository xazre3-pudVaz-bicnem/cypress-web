import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import { saitamaGuide } from "@/lib/data/areaGuides/saitama";

// 文章は lib/data/areaGuides/saitama.ts
export const metadata = guideMetadata(saitamaGuide);

export default function SaitamaAreaPage() {
  return <GuidePage guide={saitamaGuide} parent={{ name: "対応エリア", href: "/area" }} />;
}
