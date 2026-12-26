import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import { localStore } from "@/lib/data/industryGuides/people";

export const metadata = guideMetadata(localStore);

export default function Page() {
  return <GuidePage guide={localStore} parent={{ name: "業種別の集客", href: "/industries" }} />;
}
