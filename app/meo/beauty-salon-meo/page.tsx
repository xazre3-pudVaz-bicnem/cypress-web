import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import { beautyMeo } from "@/lib/data/industryGuides/beauty";

export const metadata = guideMetadata(beautyMeo);

export default function Page() {
  return <GuidePage guide={beautyMeo} parent={{ name: "MEO対策", href: "/meo" }} />;
}
