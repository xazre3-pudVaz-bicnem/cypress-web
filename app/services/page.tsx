import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import CasePicks from "@/components/cases/CasePicks";
import { servicesHub } from "@/lib/data/serviceGuides/servicesHub";

// 文章は lib/data/serviceGuides/servicesHub.ts
export const metadata = guideMetadata(servicesHub);

export default function ServicesPage() {
  return (
    <GuidePage guide={servicesHub}>
      <CasePicks
        heading="支援事例から選ぶ"
        lead="似た業種の例から、頼めることを確かめていただけます。自社で運営しているサイトは、実際の画面も見られます。"
        slugs={["katsushika-tatami", "restaurant-gbp", "interior-corporate-site"]}
      />
    </GuidePage>
  );
}
