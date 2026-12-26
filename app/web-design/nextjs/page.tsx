import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import { webNextjsGuide } from "@/lib/data/serviceGuides/webNextjs";

export const metadata = guideMetadata(webNextjsGuide);

export default function NextjsPage() {
  return <GuidePage guide={webNextjsGuide} parent={{ name: "ホームページ制作の進め方", href: "/web-design" }} />;
}
