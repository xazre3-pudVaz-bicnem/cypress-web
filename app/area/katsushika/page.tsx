import type { Metadata } from "next";
import { GuideSection } from "@/components/area/GuideParts";
import StationTable from "@/components/area/StationTable";
import CasePicks from "@/components/cases/CasePicks";
import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import { katsushikaGuide } from "@/lib/data/areaGuides/katsushika";
import { todayJst } from "@/lib/data/katsushikaPrograms";

// 文章は lib/data/areaGuides/katsushika.ts、店の数は lib/data/katsushikaStats.ts。創業塾の申し込みの状況は日付で変わるので、1日ごとに作り直す
export const revalidate = 86400;

export const generateMetadata = (): Metadata => guideMetadata(katsushikaGuide(todayJst()));

export default function KatsushikaPage() {
  return (
    <GuidePage
      guide={katsushikaGuide(todayJst())}
      parent={{ name: "対応エリア", href: "/area" }}
      before={
        <GuideSection
          id="stations"
          en="By Station"
          title="駅の周りごとの、店の数"
          tone="gray"
          wide
          intro={
            <p>
              葛飾区の統計書に載っている、店が集まっている地区ごとの数です。飲食の店の多い順に並べました。駅の名前の下は、1日に乗る人の数です。
            </p>
          }
        >
          <StationTable />
          <p className="mt-4 max-w-[60em] text-[13px] leading-[1.9] text-[var(--v2-ink-sub)]">
            「美容など」は、美容室・理容室・クリーニング店のように、統計で「生活関連サービス業」に入る店です。店の数は2021年6月1日の経済センサス、乗る人の数はJRが2024年度、京成が2025年度の1日平均です。高砂駅は、電車を降りずに通り過ぎる人も数に入っているため、載せていません。立石駅の北側は、再開発で2023年9月に建物の解体が始まり、2025年8月から新しい建物の工事が進んでいます。この表とは、大きく変わっています。
          </p>
        </GuideSection>
      }
    >
      <CasePicks
        heading="葛飾区で運営しているサイトの事例"
        lead="サイプレスが自社で運営している、葛飾区のお客様向けのサイトです。地域のページの作り方と、料金の見せ方を紹介しています。"
        slugs={["katsushika-tatami", "katsushika-kyuto", "solar-shift"]}
        bgColor="#FFFFFF"
      />
    </GuidePage>
  );
}
