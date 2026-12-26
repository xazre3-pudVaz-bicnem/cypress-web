import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import { webLandingGuide } from "@/lib/data/serviceGuides/webLanding";

export const metadata = guideMetadata(webLandingGuide);

export default function LandingPagePage() {
  return <GuidePage guide={webLandingGuide} parent={{ name: "ホームページ制作の進め方", href: "/web-design" }} />;
}
