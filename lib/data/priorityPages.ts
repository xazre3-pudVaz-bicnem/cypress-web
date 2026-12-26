/**
 * SEO管理用 優先ページキーワードマップ
 * Search Console確認時の参照用データ。
 * primaryKeyword が重複しないよう管理し、カニバリを防ぐ。
 */

export interface PriorityPage {
  url: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  searchIntent: string;
  targetUser: string;
  conversionGoal: string;
  parentPage: string | null;
  childPages: string[];
  relatedPages: string[];
  canonicalUrl: string;
  /** Search Console で優先確認すべきクエリ候補 */
  searchConsoleQueries: string[];
  /** カニバリ注意ページ */
  cannibalRisk: string[];
}

export const PRIORITY_PAGES: PriorityPage[] = [
  {
    url: "/",
    primaryKeyword: "Webマーケティング 中小企業",
    secondaryKeywords: ["MEO SEO AIO", "ホームページ制作 葛飾区", "Web集客 会社", "株式会社サイプレス"],
    searchIntent: "MEO・SEO・AIOをまとめて相談できる会社を探している",
    targetUser: "Web集客を始めたい中小企業・店舗オーナー",
    conversionGoal: "問い合わせ・サービスページ遷移",
    parentPage: null,
    childPages: ["/services", "/seo", "/meo", "/aio", "/web-design", "/sns", "/ai"],
    relatedPages: ["/contact", "/process", "/company"],
    canonicalUrl: "https://www.cypress-all.co.jp",
    searchConsoleQueries: ["サイプレス Web集客", "MEO SEO まとめて", "葛飾区 Web集客"],
    cannibalRisk: ["/services"],
  },
  {
    url: "/aio",
    primaryKeyword: "AIO対策",
    secondaryKeywords: ["AI検索対策", "ChatGPT 検索対策", "生成AI SEO", "AI Overview 対策"],
    searchIntent: "AI検索時代に自社サイトをどう整備すべきか知りたい",
    targetUser: "ChatGPT・Geminiに自社が出てこないと感じている事業者",
    conversionGoal: "/services/aio への遷移・問い合わせ",
    parentPage: "/services",
    childPages: ["/aio/chatgpt", "/aio/ai-overview", "/seo/structured-data", "/aio/llms-txt"],
    relatedPages: ["/services/aio", "/seo", "/cases"],
    canonicalUrl: "https://www.cypress-all.co.jp/aio",
    searchConsoleQueries: ["AIO対策 とは", "AI検索 対策", "ChatGPT 検索 表示", "生成AI SEO"],
    cannibalRisk: ["/services/aio"],
  },
  {
    url: "/services/aio",
    primaryKeyword: "AIO対策 依頼",
    secondaryKeywords: ["AI検索最適化 会社", "ChatGPT SEO 外注", "AIO 料金", "LLM対策 会社"],
    searchIntent: "AIO対策を外注・依頼したい企業が具体的なサービス内容と料金を確認したい",
    targetUser: "AIO対策の実施を決めて会社選びをしているユーザー",
    conversionGoal: "問い合わせ・無料相談申込",
    parentPage: "/aio",
    childPages: [],
    relatedPages: ["/aio", "/process", "/cases"],
    canonicalUrl: "https://www.cypress-all.co.jp/services/aio",
    searchConsoleQueries: ["AIO対策 依頼", "AI検索対策 会社", "ChatGPT 対策 外注"],
    cannibalRisk: ["/aio"],
  },
  // サービスのページ（/services・/services/*・/web-design・/seo・/sns・/ai）の検索語は、lib/data/serviceGuides/ の keywords が持つ
  // Googleマップのページ（/meo・/services/meo・/meo/*）の検索語は、lib/data/meoGuides/ の keywords が持つ
  // 地域のページ（/area/*）の検索語は、lib/data/areaGuides/ の keywords が持つ
  // 業種のページ（/industries/*・/meo/○○-meo）の検索語は、lib/data/industryGuides/ の keywords が持つ
  {
    url: "/faq",
    primaryKeyword: "MEO SEO FAQ",
    secondaryKeywords: ["MEO よくある質問", "SEO よくある質問", "ホームページ制作 FAQ", "Web集客 疑問"],
    searchIntent: "依頼前の不安・疑問を解消したい",
    targetUser: "問い合わせ前に疑問を解決したいユーザー",
    conversionGoal: "問い合わせページへの遷移",
    parentPage: "/",
    childPages: ["/faq/seo-basics", "/faq/cost-payment", "/faq/results"],
    relatedPages: ["/contact", "/process"],
    canonicalUrl: "https://www.cypress-all.co.jp/faq",
    searchConsoleQueries: ["サイプレス よくある質問", "MEO SEO FAQ", "Web制作 よくある質問"],
    cannibalRisk: [],
  },
  {
    url: "/contact",
    primaryKeyword: "MEO SEO 無料相談",
    secondaryKeywords: ["Webマーケティング 相談", "ホームページ制作 相談", "葛飾区 Web相談"],
    searchIntent: "問い合わせ・相談をしたい",
    targetUser: "依頼を検討していて相談したいユーザー",
    conversionGoal: "フォーム送信",
    parentPage: "/",
    childPages: [],
    relatedPages: ["/contact", "/process", "/faq"],
    canonicalUrl: "https://www.cypress-all.co.jp/contact",
    searchConsoleQueries: ["サイプレス 問い合わせ", "MEO相談 無料"],
    cannibalRisk: [],
  },
  {
    url: "/cases",
    primaryKeyword: "MEO SEO 制作実績",
    secondaryKeywords: ["ホームページ制作 事例", "MEO対策 事例", "SEO対策 事例", "Web集客 事例"],
    searchIntent: "依頼前に実績・事例を確認したい",
    targetUser: "実績を見て会社の信頼性を確認したいユーザー",
    conversionGoal: "問い合わせ・各サービスページ遷移",
    parentPage: "/",
    childPages: [
      "/cases/katsushika-tatami",
      "/cases/katsushika-kyuto",
      "/cases/solar-shift",
      "/cases/cypress-transport",
      "/cases/water-heater-seo",
      "/cases/tatami-store-renewal",
      "/cases/relaxation-salon-meo",
      "/cases/freight-jobs-seo",
      "/cases/interior-corporate-site",
      "/cases/restaurant-gbp",
      "/cases/cleaning-meo-sns",
    ],
    relatedPages: ["/services", "/contact"],
    canonicalUrl: "https://www.cypress-all.co.jp/cases",
    searchConsoleQueries: ["サイプレス 実績", "MEO対策 事例", "ホームページ制作 事例 中小企業"],
    cannibalRisk: [],
  },
];

/** Search Console で最優先確認すべきURL（インデックス登録・表示回数確認） */
export const SEARCH_CONSOLE_PRIORITY_URLS = PRIORITY_PAGES.map((p) => p.canonicalUrl);

/** primaryKeyword の重複チェック用（開発時確認用） */
export function checkKeywordDuplication(): void {
  const seen = new Map<string, string>();
  PRIORITY_PAGES.forEach((p) => {
    const existing = seen.get(p.primaryKeyword);
    if (existing) {
      console.warn(`[SEO] primaryKeyword重複: "${p.primaryKeyword}" → ${existing} と ${p.url}`);
    } else {
      seen.set(p.primaryKeyword, p.url);
    }
  });
}
