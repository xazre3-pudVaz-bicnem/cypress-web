import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import { seoInternalGuide } from "@/lib/data/serviceGuides/seoInternal";

export const metadata = guideMetadata(seoInternalGuide);

export default function InternalSeoPage() {
  return <GuidePage guide={seoInternalGuide} parent={{ name: "SEO対策", href: "/seo" }} />;
}
