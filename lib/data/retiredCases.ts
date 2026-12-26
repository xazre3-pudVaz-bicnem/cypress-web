/**
 * 2026-12-26 に一覧から外した事例（slug）と、その転送先。
 *
 * 100件の事例のうち93件は、業種ごとに文章が近く、読んでも違いが分かりにくかった（個別のページは noindex にしていた）。
 * 1件ずつ具体的に書ける事例だけを残し、ほかは同じ業種の集客のページ（/industries/*）へまとめて、恒久的に転送する。
 * 元のデータは lib/data/caseStudies.ts に残してある（どこにも表示していない）。
 * 載せ直すときは、行ったことを具体的に書いて lib/data/cases.ts に足し、下の一覧から slug を消す。
 */
const RETIRED_CASES_BY_DESTINATION: Record<string, string[]> = {
  "/industries/restaurant": [
    "restaurant-ramen-meo-chiba", "izakaya-web-meo-tokyo", "teishoku-web-seo-oita", "cafe-sns-meo-saitama", "italian-meo-kanagawa",
    "yakiniku-web-tokyo", "takeout-web-seo-ibaraki",
  ],
  "/industries/beauty": [
    "beauty-web-instagram-tokyo", "beauty-meo-review-chiba", "beauty-seo-kanagawa", "nail-sns-meo-saitama", "esthe-web-seo-tokyo",
    "beauty-sns-chiba", "hair-meo-tokyo", "hairsalon-web-kanagawa",
  ],
  "/industries/osteopathic": [
    "seitai-web-meo-tokyo", "seitai-meo-kanagawa", "seikotsu-web-seo-saitama", "seikotsu-meo-tokyo", "massage-meo-sns-chiba",
    "seitai-seo-ibaraki",
  ],
  "/industries/clinic": [
    "dental-web-seo-chiba", "dental-meo-tokyo", "dental-lp-seo-saitama", "clinic-web-kanagawa", "clinic-seo-symptomatic-tokyo",
    "clinic-meo-chiba", "dental-aio-saitama",
  ],
  "/industries/construction": [
    "reform-web-saitama", "construction-seo-kanagawa", "reform-lp-tokyo", "construction-meo-chiba", "construction-web-iwate",
    "reform-seo-ibaraki", "koumuten-web-saitama", "gaiheki-seo-meo-tokyo",
  ],
  "/industries/real-estate": [
    "realestate-web-tokyo", "realestate-seo-chiba", "realestate-meo-kanagawa", "realestate-lp-saitama", "realestate-aio-tokyo",
  ],
  "/industries/cleaning": [
    "cleaning-web-seo-kanagawa", "cleaning-meo-chiba", "cleaning-lp-saitama", "office-cleaning-seo-tokyo", "cleaning-sns-kanagawa",
    "cleaning-web-ibaraki",
  ],
  "/industries/local-store": [
    "freight-lp-meo-tokyo", "logistics-web-chiba", "logistics-seo-recruit-kanagawa", "freight-web-jobs-saitama", "moving-meo-tokyo",
    "zakka-seo-sns-tokyo", "farm-direct-web-chiba", "sakaya-meo-sns-ibaraki", "flower-web-meo-kanagawa", "hotel-local-seo-iwate",
    "guesthouse-meo-seo-tokyo", "onsen-web-seo-kanagawa", "resort-web-oita", "printing-web-tokyo", "aircon-meo-chiba",
    "electrical-web-meo-saitama", "seitai-meo-aio-katsushika", "carshop-seo-kanagawa", "pharmacy-meo-chiba", "sanpai-web-saitama",
    "laundry-meo-sns-tokyo", "funeral-web-seo-chiba", "insurance-web-aio-tokyo", "car-repair-meo-kanagawa", "recycle-web-saitama",
    "photo-studio-sns-meo-tokyo", "plumbing-web-meo-chiba", "agriculture-web-ibaraki", "restaurant-ai-blog-katsushika",
  ],
  "/industries/pet-shop": [
    "pet-shop-gbp-saitama", "pet-meo-tokyo", "dog-salon-web-meo-chiba", "pet-shop-seo-kanagawa", "animal-hospital-meo-tokyo",
  ],
  "/industries/school": [
    "juku-web-seo-saitama", "prog-school-seo-aio-tokyo", "keiko-sns-meo-chiba", "piano-web-meo-kanagawa", "english-seo-aio-tokyo",
    "dance-sns-saitama", "sports-school-web-chiba",
  ],
  "/industries/professional-service": [
    "gyosei-web-seo-tokyo", "tax-seo-aio-chiba", "sharoushi-web-seo-tokyo", "lawyer-lp-aio-saitama", "consultant-seo-kanagawa",
  ],
};

/** 業種別・施策別の事例の一覧ページ（上の事例を並べ替えただけのページだった） */
const RETIRED_CASE_LISTS: Record<string, string> = {
  "/cases/service/web-design": "/cases",
  "/cases/service/lp": "/cases",
  "/cases/service/meo": "/cases",
  "/cases/service/seo": "/cases",
  "/cases/service/aio": "/cases",
  "/cases/service/sns": "/cases",
  "/cases/industry/restaurant": "/industries/restaurant",
  "/cases/industry/beauty-salon": "/industries/beauty",
  "/cases/industry/relaxation": "/industries/osteopathic",
  "/cases/industry/clinic": "/industries/clinic",
  "/cases/industry/dental": "/industries/clinic",
  "/cases/industry/construction": "/industries/construction",
  "/cases/industry/cleaning": "/industries/cleaning",
  "/cases/industry/logistics": "/industries/local-store",
  "/cases/industry/pet": "/industries/pet-shop",
  "/cases/industry/school": "/industries/school",
  "/cases/industry/retail": "/industries/local-store",
  "/cases/industry/real-estate": "/industries/real-estate",
  "/cases/industry/professional": "/industries/professional-service",
  "/cases/industry/accommodation": "/industries/local-store",
  "/cases/industry/other": "/industries/local-store",
};

/** やめたページ → 転送先（next.config.ts で使う） */
export const RETIRED_CASES: Record<string, string> = {
  ...Object.fromEntries(Object.entries(RETIRED_CASES_BY_DESTINATION).flatMap(([to, slugs]) => slugs.map((slug) => [`/cases/${slug}`, to]))),
  ...RETIRED_CASE_LISTS,
};
