import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import ProgramPanel from "@/components/area/ProgramPanel";
import { toshimaGuide } from "@/lib/data/areaGuides/toshima";
import { todayJst } from "@/lib/data/katsushikaPrograms";

// 文章は lib/data/areaGuides/toshima.ts、金額・期限・窓口は lib/data/websitePrograms.ts。受付の状況は日付で変わるので、1日ごとに作り直す
export const revalidate = 86400;

export const metadata = guideMetadata(toshimaGuide);

export default function ToshimaAreaPage() {
  return (
    <GuidePage
      guide={toshimaGuide}
      parent={{ name: "対応エリア", href: "/area" }}
      before={
        <ProgramPanel ids={["toshima", "toshima-startup"]} today={todayJst()} title="豊島区の2つのコースの、金額と期限" />
      }
    />
  );
}
