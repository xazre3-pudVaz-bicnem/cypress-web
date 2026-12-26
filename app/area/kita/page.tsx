import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import { kitaGuide } from "@/lib/data/areaGuides/kita";

// 文章は lib/data/areaGuides/kita.ts
export const metadata = guideMetadata(kitaGuide);

export default function KitaAreaPage() {
  return <GuidePage guide={kitaGuide} parent={{ name: "対応エリア", href: "/area" }} />;
}
