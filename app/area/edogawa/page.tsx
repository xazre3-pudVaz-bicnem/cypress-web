import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import { GuideSection } from "@/components/area/GuideParts";
import ProgramPanel, { EstimateTable } from "@/components/area/ProgramPanel";
import { edogawaGuide } from "@/lib/data/areaGuides/edogawa";
import { todayJst } from "@/lib/data/katsushikaPrograms";

// 文章は lib/data/areaGuides/edogawa.ts、金額・期限・窓口は lib/data/websitePrograms.ts。受付の状況は日付で変わるので、1日ごとに作り直す
export const revalidate = 86400;

export const metadata = guideMetadata(edogawaGuide);

export default function EdogawaAreaPage() {
  return (
    <GuidePage
      guide={edogawaGuide}
      parent={{ name: "対応エリア", href: "/area" }}
      beforeSections={2}
      before={
        <>
          <ProgramPanel ids={["edogawa"]} today={todayJst()} title="江戸川区の助成の、金額と期限" />
          <GuideSection id="estimate" en="Estimate" title="制作費ごとの、助成の目安" wide>
            <EstimateTable id="edogawa" />
          </GuideSection>
        </>
      }
    />
  );
}
