import { GuideSection } from "@/components/area/GuideParts";
import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import InquiryCalculator from "@/components/shared/InquiryCalculator";
import { problemInquiriesGuide } from "@/lib/data/serviceGuides/problemInquiries";

export const metadata = guideMetadata(problemInquiriesGuide);

export default function NoInquiriesPage() {
  return (
    <GuidePage guide={problemInquiriesGuide} parent={{ name: "お悩みから探す", href: "/problems" }}>
      <GuideSection id="calc" en="Calculator" title="ほしい件数に、あと何人いるかを計算する" tone="gray" wide>
        <InquiryCalculator />
      </GuideSection>
    </GuidePage>
  );
}
