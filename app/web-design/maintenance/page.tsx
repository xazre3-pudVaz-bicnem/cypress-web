import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import { webMaintenanceGuide } from "@/lib/data/serviceGuides/webMaintenance";

export const metadata = guideMetadata(webMaintenanceGuide);

export default function MaintenancePage() {
  return <GuidePage guide={webMaintenanceGuide} parent={{ name: "ホームページ制作の進め方", href: "/web-design" }} />;
}
