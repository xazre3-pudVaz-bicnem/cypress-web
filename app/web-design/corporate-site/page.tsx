import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import { webCorporateGuide } from "@/lib/data/serviceGuides/webCorporate";

export const metadata = guideMetadata(webCorporateGuide);

export default function CorporateSitePage() {
  return <GuidePage guide={webCorporateGuide} parent={{ name: "ホームページ制作の進め方", href: "/web-design" }} />;
}
