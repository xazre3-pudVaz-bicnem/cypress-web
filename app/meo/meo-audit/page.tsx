import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import SelfCheckSection from "@/components/shared/SelfCheckSection";
import { auditGuide } from "@/lib/data/meoGuides/audit";
import { CHECK_COUNT, CHECK_GROUPS } from "@/lib/data/meoGuides/selfCheck";

// 質問は lib/data/meoGuides/selfCheck.ts、ページの文章と出典は lib/data/meoGuides/audit.ts
export const metadata = guideMetadata(auditGuide);

export default function MeoAuditPage() {
  return (
    <GuidePage
      guide={auditGuide}
      parent={{ name: "MEO対策", href: "/meo" }}
      before={
        <SelfCheckSection
          groups={CHECK_GROUPS}
          count={CHECK_COUNT}
          texts={{
            storageKey: "cypress:meo-check",
            summary: "Googleマップの自己点検の結果",
            draft: "お店の地域：\n気になっていること：",
            contactHref: "/contact?type=meo",
            allClear: "直す所は見つかりませんでした。次は、来月の初めに、数字と休みの日を見てください。",
          }}
        />
      }
    />
  );
}
