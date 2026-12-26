import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import SelfCheckSection from "@/components/shared/SelfCheckSection";
import { webLaunchGuide } from "@/lib/data/serviceGuides/webLaunch";
import { LAUNCH_CHECK_COUNT, LAUNCH_CHECK_GROUPS } from "@/lib/data/serviceGuides/webLaunchCheck";

// 質問は lib/data/serviceGuides/webLaunchCheck.ts、ページの文章と出典は lib/data/serviceGuides/webLaunch.ts
export const metadata = guideMetadata(webLaunchGuide);

export default function WebsiteLaunchPage() {
  return (
    <GuidePage
      guide={webLaunchGuide}
      parent={{ name: "ホームページ制作の進め方", href: "/web-design" }}
      before={
        <SelfCheckSection
          groups={LAUNCH_CHECK_GROUPS}
          count={LAUNCH_CHECK_COUNT}
          texts={{
            storageKey: "cypress:launch-check",
            summary: "公開前の確認の結果",
            draft: "公開する予定の日：\n試し用の住所（URL）：\n心配なこと：",
            contactHref: "/contact?type=homepage",
            allClear: "直す所は見つかりませんでした。公開した日の夕方と、1週間後に、フォームと電話だけもう一度試してください。",
          }}
        />
      }
    />
  );
}
