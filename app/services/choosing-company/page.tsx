import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import SelfCheckSection from "@/components/shared/SelfCheckSection";
import { CHOOSING_CHECK_COUNT, CHOOSING_CHECK_GROUPS } from "@/lib/data/serviceGuides/choosingCheck";
import { choosingCompanyGuide } from "@/lib/data/serviceGuides/choosingCompany";

// 質問は lib/data/serviceGuides/choosingCheck.ts、ページの文章と出典は lib/data/serviceGuides/choosingCompany.ts
export const metadata = guideMetadata(choosingCompanyGuide);

export default function ChoosingCompanyPage() {
  return (
    <GuidePage
      guide={choosingCompanyGuide}
      parent={{ name: "サービス", href: "/services" }}
      before={
        <SelfCheckSection
          groups={CHOOSING_CHECK_GROUPS}
          count={CHOOSING_CHECK_COUNT}
          texts={{
            storageKey: "cypress:choosing-check",
            summary: "契約の前の点検の結果",
            draft: "頼もうとしている内容（ホームページ・SEO・SNSなど）：\n見積書で分からない行：\n気になっていること：",
            contactHref: "/contact?type=other",
            allClear: "気をつける所は見つかりませんでした。契約書の控えと、ドメインの更新の日を、同じ場所にしまっておいてください。",
          }}
        />
      }
    />
  );
}
