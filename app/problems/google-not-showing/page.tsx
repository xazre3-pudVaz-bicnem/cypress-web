import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import { problemGoogleGuide } from "@/lib/data/serviceGuides/problemGoogle";

export const metadata = guideMetadata(problemGoogleGuide);

export default function GoogleNotShowingPage() {
  return <GuidePage guide={problemGoogleGuide} parent={{ name: "お悩みから探す", href: "/problems" }} />;
}
