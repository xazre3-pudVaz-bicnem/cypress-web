import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import { seoPageSpeedGuide } from "@/lib/data/serviceGuides/seoPageSpeed";

export const metadata = guideMetadata(seoPageSpeedGuide);

export default function PageSpeedPage() {
  return <GuidePage guide={seoPageSpeedGuide} parent={{ name: "SEO対策", href: "/seo" }} />;
}
