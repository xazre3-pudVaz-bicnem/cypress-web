import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import { profileGuide } from "@/lib/data/meoGuides/profile";

// 文章と出典は lib/data/meoGuides/profile.ts
export const metadata = guideMetadata(profileGuide);

export default function Page() {
  return <GuidePage guide={profileGuide} parent={{ name: "MEO対策", href: "/meo" }} />;
}
