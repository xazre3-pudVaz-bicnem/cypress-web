import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import { processGuide } from "@/lib/data/serviceGuides/process";

export const metadata = guideMetadata(processGuide);

export default function ProcessPage() {
  return <GuidePage guide={processGuide} />;
}
