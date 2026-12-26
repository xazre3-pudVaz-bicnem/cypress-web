import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import { petShop } from "@/lib/data/industryGuides/people";

export const metadata = guideMetadata(petShop);

export default function Page() {
  return <GuidePage guide={petShop} parent={{ name: "業種別の集客", href: "/industries" }} />;
}
