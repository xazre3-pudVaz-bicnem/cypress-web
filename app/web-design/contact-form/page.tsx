import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import { webContactFormGuide } from "@/lib/data/serviceGuides/webContactForm";

export const metadata = guideMetadata(webContactFormGuide);

export default function ContactFormPage() {
  return <GuidePage guide={webContactFormGuide} parent={{ name: "ホームページ制作の進め方", href: "/web-design" }} />;
}
