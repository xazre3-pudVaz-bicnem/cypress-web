import { GuideSection } from "@/components/area/GuideParts";
import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import AdBudgetCalculator from "@/components/seo/AdBudgetCalculator";
import { seoAdsGuide } from "@/lib/data/serviceGuides/seoAds";

export const metadata = guideMetadata(seoAdsGuide);

export default function AdsVsSeoPage() {
  return (
    <GuidePage guide={seoAdsGuide} parent={{ name: "SEO対策", href: "/seo" }}>
      <GuideSection id="budget" en="Calculator" title="広告費の上限を、自分の数字で計算する" tone="gray" wide>
        <AdBudgetCalculator />
      </GuideSection>
    </GuidePage>
  );
}
