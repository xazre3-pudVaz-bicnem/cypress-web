import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import ProgramPanel from "@/components/area/ProgramPanel";
import { chibaGuide } from "@/lib/data/areaGuides/chiba";
import { todayJst } from "@/lib/data/katsushikaPrograms";

// 文章は lib/data/areaGuides/chiba.ts、金額・期限・窓口は lib/data/websitePrograms.ts。受付の状況は日付で変わるので、1日ごとに作り直す
export const revalidate = 86400;

export const metadata = guideMetadata(chibaGuide);

export default function ChibaAreaPage() {
  return (
    <GuidePage
      guide={chibaGuide}
      parent={{ name: "対応エリア", href: "/area" }}
      before={
        <ProgramPanel ids={["matsudo", "kashiwa"]} today={todayJst()} title="松戸市と柏市の補助の、金額と期限" />
      }
    />
  );
}
