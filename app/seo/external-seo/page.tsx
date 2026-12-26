import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import { seoExternalGuide } from "@/lib/data/serviceGuides/seoExternal";

export const metadata = guideMetadata(seoExternalGuide);

export default function ExternalSeoPage() {
  return <GuidePage guide={seoExternalGuide} parent={{ name: "SEO対策", href: "/seo" }} />;
}
