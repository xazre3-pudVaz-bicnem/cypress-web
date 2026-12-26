import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import { webWordpressGuide } from "@/lib/data/serviceGuides/webWordpress";

export const metadata = guideMetadata(webWordpressGuide);

export default function WordpressPage() {
  return <GuidePage guide={webWordpressGuide} parent={{ name: "ホームページ制作の進め方", href: "/web-design" }} />;
}
