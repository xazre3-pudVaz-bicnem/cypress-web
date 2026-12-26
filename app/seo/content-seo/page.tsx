import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import { seoContentGuide } from "@/lib/data/serviceGuides/seoContent";

export const metadata = guideMetadata(seoContentGuide);

export default function ContentSeoPage() {
  return <GuidePage guide={seoContentGuide} parent={{ name: "SEO対策", href: "/seo" }} />;
}
