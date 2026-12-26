import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import { areaHubGuide } from "@/lib/data/areaGuides/hub";

// 文章は lib/data/areaGuides/hub.ts。区や市ごとの補助は lib/data/websitePrograms.ts
export const metadata = guideMetadata(areaHubGuide);

export default function AreaPage() {
  return <GuidePage guide={areaHubGuide} />;
}
