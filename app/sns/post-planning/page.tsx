import { GuideSection } from "@/components/area/GuideParts";
import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import PostIdeaList from "@/components/shared/PostIdeaList";
import PostPlanner from "@/components/shared/PostPlanner";
import { snsPostPlanningGuide } from "@/lib/data/serviceGuides/snsPostPlanning";

export const metadata = guideMetadata(snsPostPlanningGuide);

// 題材の一覧と計画表の組み立ては lib/postPlan.ts、文章は lib/data/serviceGuides/snsPostPlanning.ts
export default function PostPlanningPage() {
  return (
    <GuidePage
      guide={snsPostPlanningGuide}
      parent={{ name: "SNS集客の始め方", href: "/sns" }}
      beforeSections={2}
      before={
        <>
          <GuideSection id="calc" en="Planner" title="1か月分の投稿の計画表を作る" tone="gray" wide>
            <PostPlanner />
          </GuideSection>
          <GuideSection id="ideas" en="Ideas" title="業種ごとの、投稿の題材" wide>
            <PostIdeaList />
          </GuideSection>
        </>
      }
    />
  );
}
