import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import { GuideSection } from "@/components/area/GuideParts";
import ProgramPanel, { EstimateTable } from "@/components/area/ProgramPanel";
import { adachiGuide } from "@/lib/data/areaGuides/adachi";
import { todayJst } from "@/lib/data/katsushikaPrograms";

// 文章は lib/data/areaGuides/adachi.ts、金額・期限・窓口は lib/data/websitePrograms.ts。受付の状況は日付で変わるので、1日ごとに作り直す
export const revalidate = 86400;

export const metadata = guideMetadata(adachiGuide);

export default function AdachiAreaPage() {
  return (
    <GuidePage
      guide={adachiGuide}
      parent={{ name: "対応エリア", href: "/area" }}
      beforeSections={2}
      before={
        <>
          <ProgramPanel ids={["adachi"]} today={todayJst()} title="足立区の補助の、金額と期限" />
          <GuideSection id="estimate" en="Estimate" title="制作費ごとの、補助の目安" wide>
            <EstimateTable id="adachi" />
          </GuideSection>
        </>
      }
    />
  );
}
