import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import CasePicks from "@/components/cases/CasePicks";
import { webDesignServiceGuide } from "@/lib/data/serviceGuides/webDesign";

// 文章と出典は lib/data/serviceGuides/webDesign.ts
export const metadata = guideMetadata(webDesignServiceGuide);

export default function WebDesignServicePage() {
  return (
    <GuidePage guide={webDesignServiceGuide} parent={{ name: "サービス", href: "/services" }}>
      <CasePicks
        heading="ホームページ制作の例"
        lead="当社が自分で運営しているサイトです。料金の見せ方、写真の選び方、問い合わせまでの道のりを、実際の画面で確かめていただけます。"
        slugs={["katsushika-tatami", "katsushika-kyuto", "solar-shift"]}
      />
    </GuidePage>
  );
}
