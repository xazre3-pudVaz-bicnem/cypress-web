import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import CasePicks from "@/components/cases/CasePicks";
import ServiceIndustryLinks from "@/components/shared/ServiceIndustryLinks";
import { meoHub } from "@/lib/data/meoGuides/hub";

// 文章と出典は lib/data/meoGuides/hub.ts
export const metadata = guideMetadata(meoHub);

export default function MeoPage() {
  return (
    <GuidePage guide={meoHub}>
      <ServiceIndustryLinks service="meo" serviceName="MEO対策" />
      <CasePicks
        heading="MEO対策の支援事例"
        lead="Googleビジネスプロフィールの整え方、口コミのお願いの仕方、写真の続け方を、業種ごとの事例で紹介しています。"
        slugs={["restaurant-gbp", "relaxation-salon-meo", "cleaning-meo-sns"]}
        bgColor="#FFFFFF"
      />
    </GuidePage>
  );
}
