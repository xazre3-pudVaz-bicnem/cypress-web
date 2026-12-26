import type { Metadata } from "next";
import { GuideSection } from "@/components/area/GuideParts";
import WardSubsidyFinder from "@/components/area/WardSubsidyFinder";
import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import { finderAreas } from "@/lib/data/areaGuides/finder";
import { tokyoGuide } from "@/lib/data/areaGuides/tokyo";
import { todayJst } from "@/lib/data/katsushikaPrograms";

// 文章は lib/data/areaGuides/tokyo.ts、区ごとの金額・期限は lib/data/websitePrograms.ts。受付の状況は日付で変わるので、1日ごとに作り直す
export const revalidate = 86400;

export const generateMetadata = (): Metadata => guideMetadata(tokyoGuide(todayJst()));

export default function TokyoAreaPage() {
  const today = todayJst();
  return (
    <GuidePage
      guide={tokyoGuide(today)}
      parent={{ name: "対応エリア", href: "/area" }}
      before={
        <GuideSection
          id="finder"
          en="Find Your Ward"
          title="区を選んで、使える補助を調べる"
          tone="gray"
          wide
          intro="会社やお店のある区と、おおよその制作費を入れると、いま申し込めるか、補助の目安、最初にすることが出ます。東京23区と、千葉県の松戸市・柏市を調べられます。"
        >
          <WardSubsidyFinder areas={finderAreas(today)} initial="葛飾区" />
        </GuideSection>
      }
    />
  );
}
