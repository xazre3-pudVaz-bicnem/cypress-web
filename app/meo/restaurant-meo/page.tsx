import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import { restaurantMeo } from "@/lib/data/industryGuides/food";

export const metadata = guideMetadata(restaurantMeo);

export default function Page() {
  return <GuidePage guide={restaurantMeo} parent={{ name: "MEO対策", href: "/meo" }} />;
}
