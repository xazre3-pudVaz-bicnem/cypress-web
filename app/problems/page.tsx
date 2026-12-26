import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import { problemsHub } from "@/lib/data/serviceGuides/problemsHub";

// 文章は lib/data/serviceGuides/problemsHub.ts
export const metadata = guideMetadata(problemsHub);

export default function ProblemsPage() {
  return <GuidePage guide={problemsHub} />;
}
