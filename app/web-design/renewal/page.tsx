import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import { webRenewalGuide } from "@/lib/data/serviceGuides/webRenewal";

export const metadata = guideMetadata(webRenewalGuide);

export default function WebRenewalPage() {
  return <GuidePage guide={webRenewalGuide} parent={{ name: "ホームページ制作の進め方", href: "/web-design" }} />;
}
