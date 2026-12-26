import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import SelfCheckSection from "@/components/shared/SelfCheckSection";
import { seoAuditGuide } from "@/lib/data/serviceGuides/seoAudit";
import { SEO_CHECK_COUNT, SEO_CHECK_GROUPS } from "@/lib/data/serviceGuides/seoCheck";

// 質問は lib/data/serviceGuides/seoCheck.ts、ページの文章と出典は lib/data/serviceGuides/seoAudit.ts
export const metadata = guideMetadata(seoAuditGuide);

export default function SeoAuditPage() {
  return (
    <GuidePage
      guide={seoAuditGuide}
      parent={{ name: "SEO対策", href: "/seo" }}
      before={
        <SelfCheckSection
          groups={SEO_CHECK_GROUPS}
          count={SEO_CHECK_COUNT}
          texts={{
            storageKey: "cypress:seo-check",
            summary: "ホームページの自己点検の結果",
            draft: "ホームページの場所（URL）：\n増やしたい仕事：\n気になっていること：",
            contactHref: "/contact?type=seo",
            allClear: "直す所は見つかりませんでした。次は、来月の初めに、検索された言葉と問い合わせの数を見てください。",
          }}
        />
      }
    />
  );
}
