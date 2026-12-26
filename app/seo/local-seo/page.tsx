import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import { seoLocalGuide } from "@/lib/data/serviceGuides/seoLocal";

export const metadata = guideMetadata(seoLocalGuide);

export default function LocalSeoPage() {
  return <GuidePage guide={seoLocalGuide} parent={{ name: "SEO対策", href: "/seo" }} />;
}
