import Link from "next/link";
import { GuideSection } from "@/components/area/GuideParts";
import { EstimateTable } from "@/components/area/ProgramPanel";
import CasePicks from "@/components/cases/CasePicks";
import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import { katsushikaWebGuide } from "@/lib/data/areaGuides/katsushikaWeb";

// 文章は lib/data/areaGuides/katsushikaWeb.ts。補助の金額は lib/data/katsushikaPrograms.ts
export const metadata = guideMetadata(katsushikaWebGuide);

export default function KatsushikaWebDesignPage() {
  return (
    <GuidePage
      guide={katsushikaWebGuide}
      parent={[
        { name: "対応エリア", href: "/area" },
        { name: "葛飾区", href: "/area/katsushika" },
      ]}
    >
      <GuideSection
        id="subsidy"
        en="Subsidy"
        title="区の補助を使ったときの、自分で払う額"
        wide
        intro={
          <p>
            葛飾区で1年以上営業している会社と個人事業主は、制作費の一部を補助してもらえます。作り始める前の申請が条件です。申請の期限、書類、対象にならない費用は、
            <Link href="/area/katsushika/web-design-subsidy" className="font-bold text-[var(--v2-blue)] underline underline-offset-4 hover:no-underline">
              葛飾区のホームページ作成費補助の手引き
            </Link>
            にまとめています。
          </p>
        }
      >
        <EstimateTable id="katsushika" />
      </GuideSection>
      <CasePicks
        heading="葛飾区で運営しているサイトの事例"
        lead="サイプレスが自社で作り、運営しているサイトです。公開しているので、作りと速さを実際に確かめられます。"
        slugs={["katsushika-tatami", "katsushika-kyuto", "solar-shift"]}
      />
    </GuidePage>
  );
}
