import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import CasePicks from "@/components/cases/CasePicks";
import { snsServiceGuide } from "@/lib/data/serviceGuides/sns";

// 文章と出典は lib/data/serviceGuides/sns.ts
export const metadata = guideMetadata(snsServiceGuide);

export default function SnsServicePage() {
  return (
    <GuidePage guide={snsServiceGuide} parent={{ name: "サービス", href: "/services" }}>
      <CasePicks
        heading="SNSと地図の支援事例"
        lead="SNSだけで集客するのではなく、Googleマップやホームページと役割を分けた例です。続け方と、写真の撮り方も書いています。"
        slugs={["cleaning-meo-sns", "relaxation-salon-meo", "restaurant-gbp"]}
        bgColor="#FFFFFF"
      />
    </GuidePage>
  );
}
