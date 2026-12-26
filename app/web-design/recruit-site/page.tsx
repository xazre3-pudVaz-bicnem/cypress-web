import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import { webRecruitGuide } from "@/lib/data/serviceGuides/webRecruit";

export const metadata = guideMetadata(webRecruitGuide);

export default function RecruitSitePage() {
  return <GuidePage guide={webRecruitGuide} parent={{ name: "ホームページ制作の進め方", href: "/web-design" }} />;
}
