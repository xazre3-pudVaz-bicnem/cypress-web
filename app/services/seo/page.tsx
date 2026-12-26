import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import CasePicks from "@/components/cases/CasePicks";
import { seoServiceGuide } from "@/lib/data/serviceGuides/seo";

// 文章と出典は lib/data/serviceGuides/seo.ts
export const metadata = guideMetadata(seoServiceGuide);

export default function SeoServicePage() {
  return (
    <GuidePage guide={seoServiceGuide} parent={{ name: "サービス", href: "/services" }}>
      <CasePicks
        heading="SEO対策の支援事例"
        lead="自社のサイトでページをまとめ直した記録と、給湯器の工事・運送の求人の例です。何に困っていて、どこを直したかを書いています。"
        slugs={["katsushika-tatami", "water-heater-seo", "freight-jobs-seo"]}
        bgColor="#FFFFFF"
      />
    </GuidePage>
  );
}
