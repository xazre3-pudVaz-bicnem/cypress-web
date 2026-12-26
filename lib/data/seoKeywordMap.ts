export interface SeoPageConfig {
  url: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  searchIntent: "informational" | "commercial" | "transactional" | "navigational";
  targetUser: string;
  conversionGoal: string;
  parentPage: string | null;
  tier: 1 | 2 | 3 | 4 | 5;
  contentType: "hub" | "service" | "industry" | "case" | "area" | "faq" | "guide";
  priority: number; // 1-10
  canonicalUrl: string;
  relatedPages: string[];
  notes?: string;
}

const BASE = "https://www.cypress-all.co.jp";

export const SEO_KEYWORD_MAP: SeoPageConfig[] = [
  // === Tier 1: 最重要ページ ===
  {
    url: "/",
    primaryKeyword: "株式会社サイプレス",
    secondaryKeywords: ["Web集客支援", "MEO対策", "SEO対策", "AIO対策", "ホームページ制作", "葛飾区 Webマーケティング"],
    searchIntent: "navigational",
    targetUser: "指名検索ユーザー・初回訪問者",
    conversionGoal: "サービスページへ誘導・問い合わせ",
    parentPage: null,
    tier: 1,
    contentType: "hub",
    priority: 10,
    canonicalUrl: `${BASE}/`,
    relatedPages: ["/services", "/cases", "/company", "/contact"],
    notes: "ブランド検索の正規化・会社識別のハブ",
  },
  {
    url: "/aio",
    primaryKeyword: "AIO対策",
    secondaryKeywords: ["AI検索対策", "ChatGPT検索対策", "生成AI SEO", "AI Overview 対策", "LLMO", "AIに引用されるサイト"],
    searchIntent: "commercial",
    targetUser: "AI検索時代の集客改善を検討している経営者",
    conversionGoal: "問い合わせ・診断申込",
    parentPage: "/services",
    tier: 1,
    contentType: "hub",
    priority: 8,
    canonicalUrl: `${BASE}/aio`,
    relatedPages: ["/aio/chatgpt", "/aio/ai-overview", "/seo/structured-data"],
  },
  {
    url: "/cases",
    primaryKeyword: "ホームページ制作 支援事例",
    secondaryKeywords: ["MEO対策 事例", "SEO対策 事例", "ホームページ制作 事例", "中小企業 SEO事例"],
    searchIntent: "informational",
    targetUser: "導入を検討中・比較検討中のユーザー",
    conversionGoal: "詳細ページ回遊・問い合わせ",
    parentPage: "/",
    tier: 1,
    contentType: "hub",
    priority: 9,
    canonicalUrl: `${BASE}/cases`,
    relatedPages: ["/web-design", "/meo", "/seo"],
  },

  // サービスのページ（/services・/services/*・/web-design・/seo・/sns・/ai）の検索語は、lib/data/serviceGuides/ の keywords が持つ
  // Googleマップのページ（/meo・/services/meo・/meo/*）の検索語は、lib/data/meoGuides/ の keywords が持つ
  // 業種のページ（/industries/*・/meo/○○-meo）の検索語は、lib/data/industryGuides/ の keywords が持つ

  // 地域のページ（/area/*）の検索語は、lib/data/areaGuides/ の keywords が持つ
];

export const TIER1_PAGES = SEO_KEYWORD_MAP.filter((p) => p.tier === 1);
export const TIER3_INDUSTRY_PAGES = SEO_KEYWORD_MAP.filter((p) => p.tier === 3);

export function getSeoConfigByUrl(url: string): SeoPageConfig | undefined {
  return SEO_KEYWORD_MAP.find((p) => p.url === url);
}
