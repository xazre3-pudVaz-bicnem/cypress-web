import { GuideSection } from "@/components/area/GuideParts";
import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import FoodTaxConverter from "@/components/shared/FoodTaxConverter";
import { webFoodTaxGuide } from "@/lib/data/serviceGuides/webFoodTax";

export const metadata = guideMetadata(webFoodTaxGuide);

export default function FoodTaxPage() {
  return (
    <GuidePage
      guide={webFoodTaxGuide}
      parent={{ name: "ホームページ制作の進め方", href: "/web-design" }}
      before={
        <GuideSection
          id="calc"
          en="Price converter"
          title="いまの価格を貼ると、4月からの税込価格が出ます"
          intro="お弁当、そうざい、パン、飲み物など、持ち帰りと通販の価格を、まとめて計算できます。"
          tone="gray"
          wide
        >
          <FoodTaxConverter />
        </GuideSection>
      }
    />
  );
}
