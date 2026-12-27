import type { BusinessGuide } from "@/lib/data/industryGuides/types";
import { aiServiceGuide } from "./ai";
import { aiAutomationGuide } from "./aiAutomation";
import { aiChatbotGuide } from "./aiChatbot";
import { aiContentGuide } from "./aiContent";
import { aiHub } from "./aiHub";
import { aiPromptGuide } from "./aiPrompt";
import { budgetGuide } from "./budget";
import { choosingCompanyGuide } from "./choosingCompany";
import { gettingStartedGuide } from "./gettingStarted";
import { glossaryGuide } from "./glossaryGuide";
import { problemGoogleGuide } from "./problemGoogle";
import { problemInquiriesGuide } from "./problemInquiries";
import { problemRankingGuide } from "./problemRanking";
import { problemsHub } from "./problemsHub";
import { processGuide } from "./process";
import { seoServiceGuide } from "./seo";
import { seoAdsGuide } from "./seoAds";
import { seoAnalyticsGuide } from "./seoAnalytics";
import { seoAuditGuide } from "./seoAudit";
import { seoContentGuide } from "./seoContent";
import { seoExternalGuide } from "./seoExternal";
import { seoHub } from "./seoHub";
import { seoInternalGuide } from "./seoInternal";
import { seoKeywordGuide } from "./seoKeyword";
import { seoLocalGuide } from "./seoLocal";
import { seoPageSpeedGuide } from "./seoPageSpeed";
import { seoSearchConsoleGuide } from "./seoSearchConsole";
import { servicesHub } from "./servicesHub";
import { snsServiceGuide } from "./sns";
import { snsHub } from "./snsHub";
import { snsInstagramGuide } from "./snsInstagram";
import { snsLineGuide } from "./snsLine";
import { snsPostPlanningGuide } from "./snsPostPlanning";
import { trainingByJobGuide } from "./trainingByJob";
import { trainingPlanningGuide } from "./trainingPlanning";
import { webContactFormGuide } from "./webContactForm";
import { webCorporateGuide } from "./webCorporate";
import { webDesignServiceGuide } from "./webDesign";
import { webDesignHub } from "./webDesignHub";
import { webFoodTaxGuide } from "./webFoodTax";
import { webLandingGuide } from "./webLanding";
import { webLaunchGuide } from "./webLaunch";
import { webMaintenanceGuide } from "./webMaintenance";
import { webNextjsGuide } from "./webNextjs";
import { webRecruitGuide } from "./webRecruit";
import { webRenewalGuide } from "./webRenewal";
import { webWordpressGuide } from "./webWordpress";

/**
 * 頼む話のページ（/services/…）と、自分で進める人のための案内のページ（/web-design・/seo・/sns・/ai）。
 * 1つの検索語は1ページだけが受け持つ：依頼・代行・相談は /services/…、やり方・きまりは案内のページ。
 * Googleマップ（MEO）は lib/data/meoGuides、AIの検索（AIO）は app/aio と lib/data/aiSearch.ts。
 */
export const SERVICE_GUIDES: BusinessGuide[] = [webDesignServiceGuide, seoServiceGuide, snsServiceGuide, aiServiceGuide];
export const SERVICE_HUBS: BusinessGuide[] = [servicesHub, webDesignHub, seoHub, snsHub, aiHub];
/** 案内のページ（SERVICE_HUBS）の下の、くわしい手順のページ */
export const SEO_GUIDES: BusinessGuide[] = [
  seoKeywordGuide,
  seoContentGuide,
  seoInternalGuide,
  seoSearchConsoleGuide,
  seoAnalyticsGuide,
  seoPageSpeedGuide,
  seoLocalGuide,
  seoExternalGuide,
  seoAdsGuide,
  seoAuditGuide,
];
export const WEB_GUIDES: BusinessGuide[] = [
  webRenewalGuide,
  webCorporateGuide,
  webRecruitGuide,
  webLandingGuide,
  webContactFormGuide,
  webWordpressGuide,
  webNextjsGuide,
  webMaintenanceGuide,
  webFoodTaxGuide,
];
export const SNS_GUIDES: BusinessGuide[] = [snsInstagramGuide, snsPostPlanningGuide, snsLineGuide];
export const AI_GUIDES: BusinessGuide[] = [aiPromptGuide, aiContentGuide, aiChatbotGuide, aiAutomationGuide];
/** お悩みから探す（/problems）と、その下のページ */
export const PROBLEM_GUIDES: BusinessGuide[] = [problemsHub, problemInquiriesGuide, problemGoogleGuide, problemRankingGuide];
/** 相談の前後に見るページ（はじめの計画・予算・会社の選び方・流れ・公開前の点検・用語集） */
export const HELP_GUIDES: BusinessGuide[] = [gettingStartedGuide, budgetGuide, choosingCompanyGuide, processGuide, webLaunchGuide, glossaryGuide];
/** 研修（/training）の下の、案内のページ。研修をするのは提携の研修会社で、当社は紹介の窓口 */
export const TRAINING_GUIDES: BusinessGuide[] = [trainingPlanningGuide, trainingByJobGuide];
export const ALL_SERVICE_GUIDES: BusinessGuide[] = [...SERVICE_GUIDES, ...SERVICE_HUBS, ...SEO_GUIDES, ...WEB_GUIDES, ...SNS_GUIDES, ...AI_GUIDES, ...PROBLEM_GUIDES, ...HELP_GUIDES, ...TRAINING_GUIDES];
