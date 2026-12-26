import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import { GuideSection } from "@/components/area/GuideParts";
import ProgramPanel, { EstimateTable } from "@/components/area/ProgramPanel";
import { sumidaGuide } from "@/lib/data/areaGuides/sumida";
import { todayJst } from "@/lib/data/katsushikaPrograms";

// 文章は lib/data/areaGuides/sumida.ts、金額・期限・窓口は lib/data/websitePrograms.ts。受付の状況は日付で変わるので、1日ごとに作り直す
export const revalidate = 86400;

export const metadata = guideMetadata(sumidaGuide);

export default function SumidaAreaPage() {
  return (
    <GuidePage
      guide={sumidaGuide}
      parent={{ name: "対応エリア", href: "/area" }}
      beforeSections={2}
      before={
        <>
          <ProgramPanel ids={["sumida"]} today={todayJst()} title="墨田区の補助の、金額と期限" />
          <GuideSection id="estimate" en="Estimate" title="費用ごとの、補助の目安" wide>
            <EstimateTable id="sumida" />
          </GuideSection>
        </>
      }
    />
  );
}
