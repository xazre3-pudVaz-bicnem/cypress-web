import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import { seoKeywordGuide } from "@/lib/data/serviceGuides/seoKeyword";

export const metadata = guideMetadata(seoKeywordGuide);

export default function KeywordResearchPage() {
  return <GuidePage guide={seoKeywordGuide} parent={{ name: "SEO対策", href: "/seo" }} />;
}
