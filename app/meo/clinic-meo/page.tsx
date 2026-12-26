import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import { clinicMeo } from "@/lib/data/industryGuides/clinic";

export const metadata = guideMetadata(clinicMeo);

export default function Page() {
  return <GuidePage guide={clinicMeo} parent={{ name: "MEO対策", href: "/meo" }} />;
}
