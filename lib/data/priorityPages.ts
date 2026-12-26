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
    url: "/services",
    primaryKeyword: "Web集客 サービス一覧",
    secondaryKeywords: ["MEO SEO AIO Web制作 まとめて", "Webマーケティング支援", "集客支援 会社"],
    searchIntent: "依頼できるサービス内容と費用の全体像を把握したい",
    targetUser: "どのサービスを選ぶか比較検討中のユーザー",
    conversionGoal: "各サービスページへの遷移・問い合わせ",
    parentPage: "/",
    childPages: ["/services/meo", "/services/seo", "/services/aio", "/services/web-design", "/services/sns", "/services/ai"],
    relatedPages: ["/contact", "/process"],
    canonicalUrl: "https://www.cypress-all.co.jp/services",
    searchConsoleQueries: ["サイプレス サービス一覧", "MEO SEO AIO まとめて依頼", "Web集客 会社 サービス"],
    cannibalRisk: ["/"],
  },
  {
    url: "/seo",
    primaryKeyword: "SEO対策",
    secondaryKeywords: ["SEOとは", "検索上位表示", "SEO 中小企業", "SEO 内部対策", "SEO コンサル"],
    searchIntent: "SEO対策とは何か・何をすべきか・どこに相談すべきかを知りたい",
    targetUser: "SEO対策を検討しているが何から始めれば良いか分からない事業者",
    conversionGoal: "/services/seo への遷移・問い合わせ",
    parentPage: "/services",
    childPages: ["/seo/internal-seo", "/seo/content-seo", "/seo/technical-seo", "/seo/local-seo", "/seo/keyword-research"],
    relatedPages: ["/services/seo", "/meo", "/aio", "/seo", "/cases"],
    canonicalUrl: "https://www.cypress-all.co.jp/seo",
    searchConsoleQueries: ["SEO対策 とは", "SEO 方法", "SEO 会社 おすすめ", "中小企業 SEO", "SEO 内部対策"],
    cannibalRisk: ["/services/seo"],
  },
  {
    url: "/services/seo",
    primaryKeyword: "SEO対策 依頼",
    secondaryKeywords: ["SEO対策 会社", "SEOコンサルティング", "SEO 外注", "東京 SEO会社", "SEO 料金"],
    searchIntent: "SEO対策を外注・依頼したい企業が会社・料金を比較している",
    targetUser: "SEO対策の実施を決めて会社選びをしているユーザー",
    conversionGoal: "問い合わせ・無料相談申込",
    parentPage: "/seo",
    childPages: [],
    relatedPages: ["/seo", "/process", "/cases"],
    canonicalUrl: "https://www.cypress-all.co.jp/services/seo",
    searchConsoleQueries: ["SEO対策 依頼", "SEO会社 東京", "SEO 外注 料金", "SEOコンサル 費用"],
    cannibalRisk: ["/seo"],
  },
  {
    url: "/meo",
    primaryKeyword: "MEO対策",
    secondaryKeywords: ["Googleマップ 上位表示", "Googleビジネスプロフィール 運用", "店舗集客 MEO", "マップ集客"],
    searchIntent: "Googleマップ経由の来店・問い合わせを増やしたい店舗・事業者がMEOの施策内容を知りたい",
    targetUser: "飲食店・美容室・クリニックなど地域ビジネスのオーナー",
    conversionGoal: "/services/meo への遷移・問い合わせ",
    parentPage: "/services",
    childPages: ["/meo/google-business-profile", "/meo/review-management", "/meo/ranking", "/meo/photo-posting"],
    relatedPages: ["/services/meo", "/seo", "/sns", "/meo", "/cases"],
    canonicalUrl: "https://www.cypress-all.co.jp/meo",
    searchConsoleQueries: ["MEO対策 とは", "Googleマップ 上位表示", "Googleビジネスプロフィール 最適化", "MEO 費用"],
    cannibalRisk: ["/services/meo"],
  },
  {
    url: "/services/meo",
    primaryKeyword: "MEO対策 依頼",
    secondaryKeywords: ["MEO対策 会社", "Googleマップ 業者", "MEO 外注", "東京 MEO会社", "MEO 料金"],
    searchIntent: "MEO対策を外注・依頼したい店舗が会社・料金を比較している",
    targetUser: "MEO対策の実施を決めて会社選びをしているユーザー",
    conversionGoal: "問い合わせ・無料相談申込",
    parentPage: "/meo",
    childPages: [],
    relatedPages: ["/meo", "/process", "/cases"],
    canonicalUrl: "https://www.cypress-all.co.jp/services/meo",
    searchConsoleQueries: ["MEO対策 依頼", "MEO会社 おすすめ", "Googleマップ 対策 業者", "MEO 料金"],
    cannibalRisk: ["/meo"],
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
  {
    url: "/web-design",
    primaryKeyword: "ホームページ制作",
    secondaryKeywords: ["SEOに強いホームページ制作", "中小企業 ホームページ制作", "東京 ホームページ制作", "Web制作会社"],
    searchIntent: "集客できるホームページを制作したい企業が制作会社・費用を比較している",
    targetUser: "ホームページがない・古いので新規制作・リニューアルを検討している事業者",
    conversionGoal: "/services/web-design への遷移・問い合わせ",
    parentPage: "/services",
    childPages: ["/web-design/corporate-site", "/web-design/seo-site", "/web-design/wordpress", "/web-design/landing-page"],
    relatedPages: ["/services/web-design", "/seo", "/web-design", "/cases"],
    canonicalUrl: "https://www.cypress-all.co.jp/web-design",
    searchConsoleQueries: ["ホームページ制作 中小企業", "SEOに強い ホームページ", "ホームページ 制作会社 東京", "Web制作 費用"],
    cannibalRisk: ["/services/web-design"],
  },
  {
    url: "/services/web-design",
    primaryKeyword: "ホームページ制作 依頼",
    secondaryKeywords: ["ホームページ制作 会社 おすすめ", "Web制作 外注", "ホームページ 料金", "東京 制作会社"],
    searchIntent: "ホームページ制作を外注したい企業が会社・料金・実績を比較している",
    targetUser: "ホームページ制作の依頼先を探している事業者",
    conversionGoal: "問い合わせ・無料相談申込",
    parentPage: "/web-design",
    childPages: [],
    relatedPages: ["/web-design", "/cases"],
    canonicalUrl: "https://www.cypress-all.co.jp/services/web-design",
    searchConsoleQueries: ["ホームページ制作 依頼", "Web制作会社 東京", "ホームページ 料金 中小企業"],
    cannibalRisk: ["/web-design"],
  },
  {
    url: "/sns",
    primaryKeyword: "SNS運用代行",
    secondaryKeywords: ["Instagram 運用代行", "SNS 外注", "Google投稿 運用", "SNS集客 店舗"],
    searchIntent: "SNS運用を外注したい店舗・企業が内容・費用を確認したい",
    targetUser: "SNSをやりたいが時間がない・効果が出ない店舗オーナー",
    conversionGoal: "/services/sns への遷移・問い合わせ",
    parentPage: "/services",
    childPages: ["/sns/instagram", "/sns/google-business-profile", "/sns/content-calendar"],
    relatedPages: ["/services/sns", "/meo", "/sns", "/cases"],
    canonicalUrl: "https://www.cypress-all.co.jp/sns",
    searchConsoleQueries: ["SNS運用代行", "Instagram 代行 料金", "SNS 外注 中小企業"],
    cannibalRisk: ["/services/sns"],
  },
  {
    url: "/ai",
    primaryKeyword: "AI活用 中小企業",
    secondaryKeywords: ["ChatGPT 業務効率化", "AI 導入支援", "AI 自動化 中小企業", "生成AI 活用"],
    searchIntent: "AIを自社業務に活用したい中小企業がどこから始めるか知りたい",
    targetUser: "AIを使いたいが具体的な方法が分からない経営者・担当者",
    conversionGoal: "/services/ai への遷移・問い合わせ",
    parentPage: "/services",
    childPages: ["/ai/automation", "/ai/chatbot", "/ai/content"],
    relatedPages: ["/services/ai", "/aio", "/contact", "/cases"],
    canonicalUrl: "https://www.cypress-all.co.jp/ai",
    searchConsoleQueries: ["AI活用 中小企業", "ChatGPT 業務効率化", "AI 導入支援 会社"],
    cannibalRisk: ["/services/ai"],
  },
  {
    url: "/area/katsushika",
    primaryKeyword: "葛飾区 ホームページ制作",
    secondaryKeywords: ["葛飾区 SEO対策", "葛飾区 MEO対策", "葛飾区 Web集客", "亀有 集客", "新小岩 Web制作"],
    searchIntent: "葛飾区周辺でWeb集客・ホームページ制作を相談できる会社を探している",
    targetUser: "葛飾区内の中小企業・店舗オーナー",
    conversionGoal: "地域企業からの問い合わせ",
    parentPage: "/area",
    childPages: ["/area/katsushika/meo", "/area/katsushika/seo", "/area/katsushika/web-design"],
    relatedPages: ["/area/tokyo", "/meo", "/seo", "/web-design", "/contact"],
    canonicalUrl: "https://www.cypress-all.co.jp/area/katsushika",
    searchConsoleQueries: ["葛飾区 SEO", "葛飾区 MEO対策", "葛飾区 ホームページ制作", "亀有 Web集客"],
    cannibalRisk: ["/area/tokyo"],
  },
  {
    url: "/area/tokyo",
    primaryKeyword: "東京 MEO対策",
    secondaryKeywords: ["東京 SEO対策", "東京 ホームページ制作", "東京 Web集客", "東京 Webマーケティング"],
    searchIntent: "東京都内でWeb集客を相談できる会社を探している",
    targetUser: "東京都内の中小企業・店舗オーナー",
    conversionGoal: "問い合わせ・各サービスページ遷移",
    parentPage: "/area",
    childPages: ["/area/tokyo/meo", "/area/tokyo/seo", "/area/tokyo/web-design"],
    relatedPages: ["/area/katsushika", "/meo", "/seo", "/web-design"],
    canonicalUrl: "https://www.cypress-all.co.jp/area/tokyo",
    searchConsoleQueries: ["東京 MEO対策", "東京 SEO会社", "東京 ホームページ制作 安い"],
    cannibalRisk: ["/area/katsushika"],
  },
  // 業種のページ（/industries/*・/meo/○○-meo）の検索語は、lib/data/industryGuides/ の keywords が持つ
  {
    url: "/faq",
    primaryKeyword: "MEO SEO FAQ",
    secondaryKeywords: ["MEO よくある質問", "SEO よくある質問", "ホームページ制作 FAQ", "Web集客 疑問"],
    searchIntent: "依頼前の不安・疑問を解消したい",
    targetUser: "問い合わせ前に疑問を解決したいユーザー",
    conversionGoal: "問い合わせページへの遷移",
    parentPage: "/",
    childPages: ["/faq/meo-basics", "/faq/seo-basics", "/faq/cost-payment", "/faq/results"],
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
