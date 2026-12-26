import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import { seoSearchConsoleGuide } from "@/lib/data/serviceGuides/seoSearchConsole";

export const metadata = guideMetadata(seoSearchConsoleGuide);

export default function SearchConsolePage() {
  return <GuidePage guide={seoSearchConsoleGuide} parent={{ name: "SEO対策", href: "/seo" }} />;
}
