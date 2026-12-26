import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import { GuideSection } from "@/components/area/GuideParts";
import ProgramPanel, { EstimateTable } from "@/components/area/ProgramPanel";
import { taitoGuide } from "@/lib/data/areaGuides/taito";
import { todayJst } from "@/lib/data/katsushikaPrograms";

// 文章は lib/data/areaGuides/taito.ts、金額・期限・窓口は lib/data/websitePrograms.ts。受付の状況は日付で変わるので、1日ごとに作り直す
export const revalidate = 86400;

export const metadata = guideMetadata(taitoGuide);

export default function TaitoAreaPage() {
  return (
    <GuidePage
      guide={taitoGuide}
      parent={{ name: "対応エリア", href: "/area" }}
      beforeSections={2}
      before={
        <>
          <ProgramPanel ids={["taito"]} today={todayJst()} title="台東区の助成の、金額と期限" />
          <GuideSection id="estimate" en="Estimate" title="制作費ごとの、助成の目安" wide>
            <EstimateTable id="taito" />
          </GuideSection>
        </>
      }
    />
  );
}
