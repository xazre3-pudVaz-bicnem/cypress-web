import { GuideSection } from "@/components/area/GuideParts";
import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import MonthCompare from "@/components/shared/MonthCompare";
import { seoAnalyticsGuide } from "@/lib/data/serviceGuides/seoAnalytics";

export const metadata = guideMetadata(seoAnalyticsGuide);

export default function AnalyticsPage() {
  return (
    <GuidePage
      guide={seoAnalyticsGuide}
      parent={{ name: "SEO対策", href: "/seo" }}
      before={
        <GuideSection
          id="compare"
          en="Compare"
          title="2か月分の数字を入れて、最初に見る所を出す"
          tone="gray"
          wide
          intro={<p>先月と、その前の月の数字を入れると、いちばん下がった所が分かります。どこに出ている数字かは、欄の名前の下に書きました。</p>}
        >
          <MonthCompare />
        </GuideSection>
      }
    />
  );
}
