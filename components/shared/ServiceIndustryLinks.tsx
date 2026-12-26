import RelatedPages from "@/components/shared/RelatedPages";
import { INDUSTRY_GUIDES, MEO_GUIDES } from "@/lib/data/industryGuides";

/**
 * サービスのページ（/meo・/seo など）から、業種ごとのページへの入口。
 * Googleマップのページ（/meo）からは、MEO のページがある業種（飲食店・美容室・クリニック）はそちらへつなぐ。
 */
export default function ServiceIndustryLinks({ service, serviceName }: { service: string; serviceName: string }) {
  const own = service === "meo" ? MEO_GUIDES : [];
  const covered = new Set(own.map((g) => MEO_PARENT[g.path]));
  const links = [
    ...own.map((g) => ({ href: g.path, label: g.label, desc: "登録のきまりと、口コミの扱い" })),
    ...INDUSTRY_GUIDES.filter(({ guide }) => !covered.has(guide.path)).map(({ guide, hint }) => ({ href: guide.path, label: guide.label, desc: hint })),
  ];
  return <RelatedPages heading={`業種ごとの${serviceName}と、広告のきまり`} links={links} />;
}

/** MEO のページと、同じ業種の集客のページ */
const MEO_PARENT: Record<string, string> = {
  "/meo/restaurant-meo": "/industries/restaurant",
  "/meo/beauty-salon-meo": "/industries/beauty",
  "/meo/clinic-meo": "/industries/clinic",
};
