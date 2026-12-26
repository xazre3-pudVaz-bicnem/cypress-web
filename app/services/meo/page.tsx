import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import CasePicks from "@/components/cases/CasePicks";
import { meoServiceGuide } from "@/lib/data/meoGuides/service";

// 文章は lib/data/meoGuides/service.ts。言葉の意味・順位の決まり方・自分で直す手順は /meo が受け持つ
export const metadata = guideMetadata(meoServiceGuide);

export default function MeoServicePage() {
  return (
    <GuidePage guide={meoServiceGuide} parent={{ name: "サービス", href: "/services" }}>
      <CasePicks
        heading="MEO対策の支援事例"
        lead="ご相談の前の状態と、行ったこと、ほかのお店でも使える考え方をまとめています。"
        slugs={["restaurant-gbp", "relaxation-salon-meo", "cleaning-meo-sns"]}
      />
    </GuidePage>
  );
}
