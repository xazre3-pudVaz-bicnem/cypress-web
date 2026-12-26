import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import CasePicks from "@/components/cases/CasePicks";
import ServiceIndustryLinks from "@/components/shared/ServiceIndustryLinks";
import { seoHub } from "@/lib/data/serviceGuides/seoHub";

// 文章と出典は lib/data/serviceGuides/seoHub.ts
export const metadata = guideMetadata(seoHub);

export default function SeoPage() {
  return (
    <GuidePage guide={seoHub}>
      <CasePicks
        heading="SEO対策の支援事例"
        lead="増えすぎたページをまとめ直した例、給湯器の工事と、運送の求人で、調べる言葉に答えるページを作った例です。"
        slugs={["katsushika-tatami", "water-heater-seo", "freight-jobs-seo"]}
        bgColor="#FFFFFF"
      />
      <ServiceIndustryLinks service="seo" serviceName="検索の集客" />
    </GuidePage>
  );
}
