import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import { GuideSection } from "@/components/area/GuideParts";
import ProgramPanel, { EstimateTable } from "@/components/area/ProgramPanel";
import { kotoGuide } from "@/lib/data/areaGuides/koto";
import { todayJst } from "@/lib/data/katsushikaPrograms";

// 文章は lib/data/areaGuides/koto.ts、金額・期限・窓口は lib/data/websitePrograms.ts。受付の状況は日付で変わるので、1日ごとに作り直す
export const revalidate = 86400;

export const metadata = guideMetadata(kotoGuide);

export default function KotoAreaPage() {
  return (
    <GuidePage
      guide={kotoGuide}
      parent={{ name: "対応エリア", href: "/area" }}
      beforeSections={2}
      before={
        <>
          <ProgramPanel ids={["koto"]} today={todayJst()} title="江東区の補助の、金額と期限" />
          <GuideSection id="estimate" en="Estimate" title="制作費ごとの、補助の目安" wide>
            <EstimateTable id="koto" />
          </GuideSection>
        </>
      }
    />
  );
}
