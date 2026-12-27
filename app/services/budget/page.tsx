import { GuideSection } from "@/components/area/GuideParts";
import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import PaybackCalculator from "@/components/shared/PaybackCalculator";
import { budgetGuide } from "@/lib/data/serviceGuides/budget";

export const metadata = guideMetadata(budgetGuide);

export default function BudgetPage() {
  return (
    <GuidePage
      guide={budgetGuide}
      parent={{ name: "サービス", href: "/services" }}
      before={
        <GuideSection
          id="payback"
          en="Calculator"
          title="元が取れるまでの月数を、自分の数字で計算する"
          tone="gray"
          wide
          intro={<p>費用と、増やしたいお客様の数から、使ったお金を取り戻すまでの月数を出します。半分しか増えなかったときの月数も、いっしょに出ます。</p>}
        >
          <PaybackCalculator />
        </GuideSection>
      }
    />
  );
}
