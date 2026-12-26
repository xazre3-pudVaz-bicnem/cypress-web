import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import { problemRankingGuide } from "@/lib/data/serviceGuides/problemRanking";

export const metadata = guideMetadata(problemRankingGuide);

export default function RankingProblemPage() {
  return <GuidePage guide={problemRankingGuide} parent={{ name: "お悩みから探す", href: "/problems" }} />;
}
