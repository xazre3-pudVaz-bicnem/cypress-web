import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import CasePicks from "@/components/cases/CasePicks";
import ServiceIndustryLinks from "@/components/shared/ServiceIndustryLinks";
import { snsHub } from "@/lib/data/serviceGuides/snsHub";

// 文章と出典は lib/data/serviceGuides/snsHub.ts
export const metadata = guideMetadata(snsHub);

export default function SnsPage() {
  return (
    <GuidePage guide={snsHub}>
      <ServiceIndustryLinks service="sns" serviceName="SNSの使い方" />
      <CasePicks
        heading="SNSと地図の支援事例"
        lead="清掃会社・リラクゼーションサロン・飲食店で、SNSとGoogleマップの役割を分けた例です。"
        slugs={["cleaning-meo-sns", "relaxation-salon-meo", "restaurant-gbp"]}
        bgColor="#FFFFFF"
      />
    </GuidePage>
  );
}
