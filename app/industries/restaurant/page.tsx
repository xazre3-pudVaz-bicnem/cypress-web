import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import { restaurant } from "@/lib/data/industryGuides/food";

export const metadata = guideMetadata(restaurant);

export default function Page() {
  return <GuidePage guide={restaurant} parent={{ name: "業種別の集客", href: "/industries" }} />;
}
