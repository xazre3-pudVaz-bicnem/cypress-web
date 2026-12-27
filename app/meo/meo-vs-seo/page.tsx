import { GuideSection } from "@/components/area/GuideParts";
import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import SearchScreen from "@/components/meo/SearchScreen";
import { meoVsSeoGuide } from "@/lib/data/meoGuides/vsSeo";

// 文章と出典は lib/data/meoGuides/vsSeo.ts
export const metadata = guideMetadata(meoVsSeoGuide);

export default function Page() {
  return (
    <GuidePage
      guide={meoVsSeoGuide}
      parent={{ name: "MEO対策", href: "/meo" }}
      before={
        <GuideSection id="screen" en="On the screen" title="検索の画面の、どこに出るか" tone="gray" wide intro={<p>「葛飾区　畳　張り替え」のように、地域の名前と仕事で調べたときの、画面の並びの例です。</p>}>
          <SearchScreen />
        </GuideSection>
      }
    />
  );
}
