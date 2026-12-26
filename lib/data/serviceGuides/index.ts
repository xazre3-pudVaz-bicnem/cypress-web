import type { BusinessGuide } from "@/lib/data/industryGuides/types";
import { aiServiceGuide } from "./ai";
import { aiHub } from "./aiHub";
import { seoServiceGuide } from "./seo";
import { seoHub } from "./seoHub";
import { servicesHub } from "./servicesHub";
import { snsServiceGuide } from "./sns";
import { snsHub } from "./snsHub";
import { webDesignServiceGuide } from "./webDesign";
import { webDesignHub } from "./webDesignHub";

/**
 * 頼む話のページ（/services/…）と、自分で進める人のための案内のページ（/web-design・/seo・/sns・/ai）。
 * 1つの検索語は1ページだけが受け持つ：依頼・代行・相談は /services/…、やり方・きまりは案内のページ。
 * Googleマップ（MEO）は lib/data/meoGuides、AIの検索（AIO）は app/aio と lib/data/aiSearch.ts。
 */
export const SERVICE_GUIDES: BusinessGuide[] = [webDesignServiceGuide, seoServiceGuide, snsServiceGuide, aiServiceGuide];
export const SERVICE_HUBS: BusinessGuide[] = [servicesHub, webDesignHub, seoHub, snsHub, aiHub];
export const ALL_SERVICE_GUIDES: BusinessGuide[] = [...SERVICE_GUIDES, ...SERVICE_HUBS];
