import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import { reviewRequestGuide } from "@/lib/data/meoGuides/reviews";

// 文章と出典は lib/data/meoGuides/reviews.ts
export const metadata = guideMetadata(reviewRequestGuide);

export default function Page() {
  return <GuidePage guide={reviewRequestGuide} parent={{ name: "MEO対策", href: "/meo" }} />;
}
