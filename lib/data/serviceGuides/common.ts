import type { Source } from "@/lib/data/katsushikaPrograms";
import { AI_SOURCES } from "@/lib/data/aiSearch";

/** サービスのページ（/services/…）と、その上の案内のページ（/web-design・/seo・/sns・/ai）で、公式の案内を読み直した日 */
export const SERVICE_CHECKED_AT = "2026-12-27";

const google = (path: string, name: string): Source => ({ label: `${name}｜Google検索セントラル`, href: `https://developers.google.com/search/docs/${path}?hl=ja` });
const whitepaper = (page: string, name: string): Source => ({
  label: `令和8年版 情報通信白書「${name}」｜総務省`,
  href: `https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/r08/html/${page}.html`,
});

/** サービスのページで使う、公式の案内と調査 */
export const S = {
  hireSeo: AI_SOURCES.hireSeo,
  genAi: AI_SOURCES.genAiContent,
  spam: AI_SOURCES.spam,
  technical: AI_SOURCES.technical,
  howSearch: google("fundamentals/how-search-works", "Googleの検索エンジンの仕組み、検索結果と掲載順位について"),
  titleLink: google("appearance/title-link", "検索結果のタイトルリンクについて"),
  scReport: { label: "検索パフォーマンス レポート（検索結果）｜Search Consoleヘルプ", href: "https://support.google.com/webmasters/answer/7576553?hl=ja" },
  starter: google("fundamentals/seo-starter-guide", "SEOスターターガイド"),
  helpful: google("fundamentals/creating-helpful-content", "有用で信頼性の高い、ユーザーを第一に考えたコンテンツの作成"),
  move: google("crawling-indexing/site-move-with-url-changes", "サイト・ホームページ移行について"),
  mobile: google("crawling-indexing/mobile/mobile-sites-mobile-first-indexing", "モバイルファーストインデックスに関するおすすめの方法"),
  vitals: google("appearance/core-web-vitals", "Core Web VitalsとGoogle検索の検索結果について"),
  pageExperience: google("appearance/page-experience", "ページエクスペリエンスとGoogle検索結果への影響"),

  devices: { label: "令和7年通信利用動向調査の結果｜総務省", href: "https://www.soumu.go.jp/menu_news/s-news/01tsushin02_02000183.html" },
  snsUse: {
    label: "令和7年度 情報通信メディアの利用時間と情報行動に関する調査報告書｜総務省情報通信政策研究所",
    href: "https://www.soumu.go.jp/menu_news/s-news/01iicp01_02000130.html",
  },
  aiPolicy: whitepaper("nd121110", "生成AIの活用方針等"),
  aiOrg: whitepaper("nd121120", "組織的な取組状況"),
  aiUse: whitepaper("nd121130", "生成AIの業務利用状況"),
  aiRisk: whitepaper("nd121140", "懸念されるリスク及びリスク対策のための取組状況"),

  siteSafety: { label: "安全なウェブサイトの運用管理に向けての20ヶ条｜IPA", href: "https://www.ipa.go.jp/security/vuln/websecurity/sitecheck.html" },
  aiTips: { label: "AI利用者のためのセキュリティ豆知識｜IPA", href: "https://www.ipa.go.jp/digital/ai/security/ai_security_tips.html" },
  aiPrivacy: { label: "生成AIサービスの利用に関する注意喚起等について｜個人情報保護委員会", href: "https://www.ppc.go.jp/news/careful_information/230602_AI_utilize_alert/" },
  aiCopyright: { label: "AIと著作権について（AIと著作権に関するチェックリスト＆ガイダンス）｜文化庁", href: "https://www.bunka.go.jp/seisaku/chosakuken/aiandcopyright.html" },
  aiSubsidy: { label: "デジタル化・AI導入補助金の概要｜中小企業庁", href: "https://www.chusho.meti.go.jp/koukai/yosan/r8/digital_ai_summary.pdf" },
  openaiData: { label: "Enterprise privacy at OpenAI｜OpenAI", href: "https://openai.com/enterprise-privacy/" },
  anthropicData: {
    label: "Is my data used for model training?｜Anthropic Privacy Center",
    href: "https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training",
  },

  copyright: { label: "著作権法｜e-Gov法令検索", href: "https://laws.e-gov.go.jp/law/345AC0000000048" },
  privacy: { label: "個人情報の保護に関する法律｜e-Gov法令検索", href: "https://laws.e-gov.go.jp/law/415AC0000000057" },

  mailOrder: { label: "特定商取引に関する法律｜e-Gov法令検索", href: "https://laws.e-gov.go.jp/law/351AC0000000057" },

  igRanking: { label: "Instagram Ranking Explained｜Instagram", href: "https://about.instagram.com/blog/announcements/instagram-ranking-explained" },
  igReach: { label: "リーチ拡大のためのアドバイス｜Instagram for Creators", href: "https://creators.instagram.com/blog/tips-for-improving-your-reach/?locale=ja_JP" },
  igReels: { label: "あらゆる規模のクリエイターの躍進をサポート｜Instagram for Creators", href: "https://creators.instagram.com/blog/helping-creators-of-all-sizes-break-through?locale=ja_JP" },
  igHashtag: { label: "Instagramでハッシュタグを使用する｜Instagramヘルプセンター", href: "https://help.instagram.com/351460621611097" },
  metaSpam: { label: "コミュニティ規定「スパム」｜Meta", href: "https://transparency.meta.com/ja-jp/policies/community-standards/spam/" },
  metaMusic: { label: "音楽ガイドライン｜Meta", href: "https://www.facebook.com/legal/music_guidelines" },
  tiktokMusic: {
    label: "TikTokでの音楽の商業的利用｜TikTokヘルプセンター",
    href: "https://support.tiktok.com/ja/business-and-creator/creator-and-business-accounts/commercial-use-of-music-on-tiktok",
  },
  jasrac: { label: "YouTubeなどの動画投稿（共有）サービスでの音楽利用｜JASRAC", href: "https://www.jasrac.or.jp/users/internet/ugc/" },
  stealth: { label: "ステルスマーケティングに関する規制｜消費者庁", href: "https://www.caa.go.jp/policies/policy/representation/fair_labeling/stealth_marketing/" },
  premium: { label: "景品規制の概要｜消費者庁", href: "https://www.caa.go.jp/policies/policy/representation/fair_labeling/premium_regulation" },
  igShared: { label: "共有アクセス利用規約（Instagram）｜Meta", href: "https://transparency.meta.com/policies/other-policies/instagram-shared-access/" },
  lineMembers: { label: "権限設定｜LINE公式アカウント マニュアル", href: "https://www.lycbiz.com/jp/manual/OfficialAccountManager/account-settings_permission/" },
  linePlan: { label: "LINE公式アカウントの料金プラン｜LINEヤフー for Business", href: "https://www.lycbiz.com/jp/service/line-official-account/plan/" },
} satisfies Record<string, Source>;

/** 出典の下に添える一言 */
export const SERVICE_NOTE = "公式の案内や調査は、あとから変わることがあります。くいちがうときは、それぞれのページの最新の内容を優先してください。";

/** ご相談のあとの流れで使う言い方（営業日・返事の早さは lib/contact.ts と同じ） */
export const REPLY = "2営業日以内にお返事";
