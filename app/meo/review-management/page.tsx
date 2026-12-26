import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import { reviewReplyGuide } from "@/lib/data/meoGuides/reviews";

// 文章と出典は lib/data/meoGuides/reviews.ts
export const metadata = guideMetadata(reviewReplyGuide);

export default function Page() {
  return <GuidePage guide={reviewReplyGuide} parent={{ name: "MEO対策", href: "/meo" }} />;
}
