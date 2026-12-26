import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import CasePicks from "@/components/cases/CasePicks";
import ServiceIndustryLinks from "@/components/shared/ServiceIndustryLinks";
import { webDesignHub } from "@/lib/data/serviceGuides/webDesignHub";

// 文章と出典は lib/data/serviceGuides/webDesignHub.ts
export const metadata = guideMetadata(webDesignHub);

export default function WebDesignPage() {
  return (
    <GuidePage guide={webDesignHub}>
      <ServiceIndustryLinks service="web-design" serviceName="ホームページ" />
      <CasePicks
        heading="ホームページ制作の支援事例"
        lead="内装会社の会社案内と、畳店の作り直し、自社で運営している給湯器のサイトの例です。"
        slugs={["interior-corporate-site", "tatami-store-renewal", "katsushika-kyuto"]}
        bgColor="#FFFFFF"
      />
    </GuidePage>
  );
}
