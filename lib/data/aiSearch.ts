import type { Source } from "@/lib/data/katsushikaPrograms";

/**
 * AI検索の案内ページ（/aio 以下・/seo/structured-data・/services/aio）で使う、公式の資料で確かめた事実。
 *
 * - 各社の仕様は変わりやすい。直すときは、出典を読み直してからここを直し、AI_SEARCH_CHECKED_AT を新しくする。
 * - 書くのは、出典に書いてあることだけ。当社の考えは、ページの中で「当社では」と分かるように書き分ける。
 * - 「必ず載る」「順位が上がる」とは書かない（Google・OpenAI とも、掲載も順位も保証していない）。
 */
export const AI_SEARCH_CHECKED_AT = "2026-12-27";

const G = "https://developers.google.com/search";
const GH = "https://support.google.com";

export const AI_SOURCES = {
  guide: { label: "生成AI機能に向けた最適化のためのGoogleガイド｜Google検索セントラル", href: `${G}/docs/fundamentals/ai-optimization-guide?hl=ja` },
  controls: { label: "Googleで生成AIにコンテンツを使用する方法を管理する｜Google検索セントラル", href: `${G}/docs/fundamentals/gen-ai-controls?hl=ja` },
  attribution: { label: "検索の生成AI機能におけるアトリビューションと事実性｜Google検索セントラル", href: `${G}/docs/fundamentals/gen-ai-attribution-factuality?hl=ja` },
  technical: { label: "Google検索の技術要件｜Google検索セントラル", href: `${G}/docs/essentials/technical?hl=ja` },
  hireSeo: { label: "SEO業者の利用を検討する｜Google検索セントラル", href: `${G}/docs/fundamentals/do-i-need-seo?hl=ja` },
  thirdParty: { label: "サードパーティのSEOツールとアドバイスに関するガイダンス｜Google検索セントラル", href: `${G}/docs/fundamentals/third-party-seo?hl=ja` },
  genAiContent: { label: "生成AIによるコンテンツを使用するためのガイダンス｜Google検索セントラル", href: `${G}/docs/fundamentals/using-gen-ai-content?hl=ja` },
  spam: { label: "Googleウェブ検索のスパムに関するポリシー｜Google検索セントラル", href: `${G}/docs/essentials/spam-policies?hl=ja` },
  updates: { label: "ドキュメントの更新履歴｜Google検索セントラル", href: `${G}/updates?hl=ja` },
  faqHowto: { label: "HowToとよくある質問のリッチリザルトにおける変更（2023年8月）｜Google検索セントラル ブログ", href: `${G}/blog/2023/08/howto-faq-changes?hl=ja` },
  scBlog: { label: "Search Consoleの生成AIレポートの更新（2026年12月1日）｜Google検索セントラル ブログ", href: `${G}/blog/2026/12/search-generative-ai-insights?hl=ja` },
  scReport: { label: "生成AIパフォーマンスレポート（検索）｜Search Consoleヘルプ", href: `${GH}/webmasters/answer/16984139?hl=ja` },
  scSetting: { label: "検索の生成AI設定｜Search Consoleヘルプ", href: `${GH}/webmasters/answer/16908024?hl=ja` },
  gaChannels: { label: "デフォルト チャネル グループ｜Googleアナリティクス ヘルプ", href: `${GH}/analytics/answer/9756891?hl=ja` },
  aiOverview: { label: "AIによる概要で、情報をすばやく簡単に見つける｜Google検索ヘルプ", href: `${GH}/websearch/answer/14901683?hl=ja` },
  aiMode: { label: "AIモードでAIによる回答を取得する｜Google検索ヘルプ", href: `${GH}/websearch/answer/16011537?hl=ja` },
  knowledgePanel: { label: "ナレッジパネルについて｜Googleヘルプ", href: `${GH}/knowledgepanel/answer/9163198?hl=ja` },
  sdGallery: { label: "Google検索がサポートする構造化データ｜Google検索セントラル", href: `${G}/docs/appearance/structured-data/search-gallery?hl=ja` },
  sdIntro: { label: "構造化データのマークアップの概要｜Google検索セントラル", href: `${G}/docs/appearance/structured-data/intro-structured-data?hl=ja` },
  sdOrganization: { label: "組織（Organization）の構造化データ｜Google検索セントラル", href: `${G}/docs/appearance/structured-data/organization?hl=ja` },
  sdLocalBusiness: { label: "ローカルビジネス（LocalBusiness）の構造化データ｜Google検索セントラル", href: `${G}/docs/appearance/structured-data/local-business?hl=ja` },
  sdReview: { label: "クチコミ抜粋の構造化データ｜Google検索セントラル", href: `${G}/docs/appearance/structured-data/review-snippet?hl=ja` },
  openaiBots: { label: "Overview of OpenAI Crawlers｜OpenAI", href: "https://developers.openai.com/api/docs/bots" },
  openaiSearch: { label: "ChatGPTでウェブを検索する｜OpenAIヘルプセンター", href: "https://help.openai.com/ja-jp/articles/9237897-searching-the-web-with-chatgpt" },
  openaiRanking: {
    label: "ChatGPT検索のおすすめ、ランキング、パーソナライズ｜OpenAIヘルプセンター",
    href: "https://help.openai.com/ja-jp/articles/20001763-chatgpt-search-recommendation-ranking-and-personalization",
  },
  perplexityBots: { label: "Perplexity Crawlers｜Perplexity", href: "https://docs.perplexity.ai/docs/resources/perplexity-crawlers" },
  anthropicBots: {
    label: "How site owners can block the crawler｜Claude Help Center",
    href: "https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler",
  },
  bingAi: { label: "AI Performance in Bing Webmaster Tools（2026年2月）｜Bing Blogs", href: "https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/" },
  bingAiJune: {
    label: "New AI Visibility Insights in Bing Webmaster Tools（2026年6月）｜Bing Blogs",
    href: "https://blogs.bing.com/search/2026/6/New-AI-Visibility-Insights-in-Bing-Webmaster-Tools-Intents-Topics-Citation-Share-Compare/",
  },
  llmsTxt: { label: "The /llms.txt file, v2.1", href: "https://llmstxt.org/" },
} satisfies Record<string, Source>;

/** AI のロボット（クローラー）の一覧。robots.txt で、名前ごとに許す・断るを決められる */
export const AI_CRAWLERS: { service: string; search: string; training: string; user: string; note: string }[] = [
  {
    service: "ChatGPT（OpenAI）",
    search: "OAI-SearchBot",
    training: "GPTBot",
    user: "ChatGPT-User",
    note: "OAI-SearchBotを断ると、ChatGPTの検索の回答には出なくなります。GPTBotとは別の設定です。",
  },
  {
    service: "Claude（Anthropic）",
    search: "Claude-SearchBot",
    training: "ClaudeBot",
    user: "Claude-User",
    note: "Claude-SearchBotかClaude-Userを断ると、Claudeの検索で見つかりにくくなることがあります。",
  },
  {
    service: "Perplexity",
    search: "PerplexityBot",
    training: "（学習用のロボットはなし）",
    user: "Perplexity-User",
    note: "どちらのロボットも、AIの学習のためには集めないと説明されています。",
  },
  {
    service: "Google（AIによる概要・AIモード）",
    search: "Googlebot",
    training: "Google-Extended",
    user: "—",
    note: "Google-Extendedを断っても、検索の順位や掲載には影響しません。Geminiアプリなどでの利用を断る設定です。",
  },
];
