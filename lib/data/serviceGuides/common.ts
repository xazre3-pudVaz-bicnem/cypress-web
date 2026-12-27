import type { Source } from "@/lib/data/katsushikaPrograms";
import { AI_SOURCES } from "@/lib/data/aiSearch";

/** サービスのページ（/services/…）と、その上の案内のページ（/web-design・/seo・/sns・/ai）で、公式の案内を読み直した日 */
export const SERVICE_CHECKED_AT = "2026-12-27";

const google = (path: string, name: string): Source => ({ label: `${name}｜Google検索セントラル`, href: `https://developers.google.com/search/docs/${path}?hl=ja` });
const whitepaper = (page: string, name: string): Source => ({
  label: `令和8年版 情報通信白書「${name}」｜総務省`,
  href: `https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/r08/html/${page}.html`,
});

const webmasters = (id: string, name: string): Source => ({ label: `${name}｜Search Consoleヘルプ`, href: `https://support.google.com/webmasters/answer/${id}?hl=ja` });
const ads = (id: string, name: string): Source => ({ label: `${name}｜Google広告ヘルプ`, href: `https://support.google.com/google-ads/answer/${id}?hl=ja` });
const law = (id: string, name: string): Source => ({ label: `${name}｜e-Gov法令検索`, href: `https://laws.e-gov.go.jp/law/${id}` });

/** サービスのページで使う、公式の案内と調査 */
export const S = {
  hireSeo: AI_SOURCES.hireSeo,
  genAi: AI_SOURCES.genAiContent,
  genAiBlog: { label: "AI生成コンテンツに関するGoogle検索のガイダンス｜Google検索セントラル ブログ", href: "https://developers.google.com/search/blog/2023/02/google-search-and-ai-content?hl=ja" },
  spam: AI_SOURCES.spam,
  technical: AI_SOURCES.technical,
  howSearch: google("fundamentals/how-search-works", "Googleの検索エンジンの仕組み、検索結果と掲載順位について"),
  titleLink: google("appearance/title-link", "検索結果のタイトルリンクについて"),
  snippet: google("appearance/snippet", "スニペットの管理・メタ ディスクリプションについて"),
  links: google("crawling-indexing/links-crawlable", "GoogleのSEOリンクに関するベスト プラクティス"),
  qualify: google("crawling-indexing/qualify-outbound-links", "外部リンクのrel属性（nofollow/ugc/sponsored）"),
  noindex: google("crawling-indexing/block-indexing", "noindexを使用して検索インデックス登録をブロックする"),
  robots: google("crawling-indexing/robots/intro", "robots.txtの概要とガイド"),
  sitemaps: google("crawling-indexing/sitemaps/overview", "サイトマップについて"),
  canonical: google("crawling-indexing/consolidate-duplicate-urls", "rel=\"canonical\" などを利用して正規ページを指定する方法"),
  redirects: google("crawling-indexing/301-redirects", "リダイレクトとGoogle検索"),
  urls: google("crawling-indexing/url-structure", "Google検索におけるURL構造のベスト プラクティス"),
  images: google("appearance/google-images", "画像のSEOベスト プラクティス"),
  recrawl: google("crawling-indexing/ask-google-to-recrawl", "クロール・インデックス登録リクエスト"),
  interstitials: google("appearance/avoid-intrusive-interstitials", "煩わしいインタースティシャルやダイアログを避ける"),
  notFound: webmasters("7474347", "Google検索で自分のページが見つからない場合"),
  manualActions: webmasters("9044175", "［手動による対策］レポート"),
  diffResults: { label: "Google検索の検索結果が他のユーザーと異なる理由｜Google検索ヘルプ", href: "https://support.google.com/websearch/answer/12412910?hl=ja" },
  wpReading: { label: "表示設定画面｜WordPress サポートフォーラム", href: "https://ja.wordpress.org/support/article/settings-reading-screen/" },
  drops: google("monitor-debug/debugging-search-traffic-drops", "Google検索トラフィックの減少をデバッグする"),
  coreUpdates: google("appearance/core-updates", "Google検索のコア アップデート"),
  jobPosting: google("appearance/structured-data/job-posting", "求人情報（JobPosting）の構造化データ"),
  scIndex: webmasters("7440203", "ページ インデックス登録レポート"),
  scVerify: webmasters("9008080", "サイトの所有権を確認する"),
  scInspect: webmasters("9012289", "URL検査ツール"),
  scLinks: webmasters("9049606", "リンクレポート"),
  scManual: webmasters("9044175", "[手動による対策]レポート"),
  scUsers: webmasters("7687615", "所有者、ユーザー、権限の管理"),
  scDisavow: webmasters("2648487", "サイトへのリンクを否認する"),
  keywordPlanner: ads("7337243", "キーワード プランナーを使う"),
  adsAuction: ads("6366577", "Google広告のオークションの仕組み"),
  adsBudget: ads("2375454", "入札単価と予算の設定"),
  adsQuality: ads("6167118", "検索キャンペーンの品質スコアについて"),
  adsTerms: ads("2472708", "検索語句レポートについて"),
  adsNegative: ads("2453972", "除外キーワードについて"),
  adsInvalid: ads("42995", "無効なクリック: 定義"),
  trends: { label: "Googleトレンドのデータに関するよくある質問｜Googleトレンド ヘルプ", href: "https://support.google.com/trends/answer/4365533?hl=ja" },
  psi: { label: "PageSpeed Insightsについて｜Google for Developers", href: "https://developers.google.com/speed/docs/insights/v5/about?hl=ja" },
  optimizeLcp: { label: "Largest Contentful Paint を最適化する｜web.dev", href: "https://web.dev/articles/optimize-lcp?hl=ja" },
  optimizeCls: { label: "Cumulative Layout Shift の最適化｜web.dev", href: "https://web.dev/articles/optimize-cls?hl=ja" },
  gaKeyEvents: { label: "キーイベントについて｜Googleアナリティクス ヘルプ", href: "https://support.google.com/analytics/answer/9267568?hl=ja" },
  gaEngagement: { label: "エンゲージメント率と直帰率｜Googleアナリティクス ヘルプ", href: "https://support.google.com/analytics/answer/12195621?hl=ja" },
  mailSender: { label: "メール送信者のガイドライン｜Gmailヘルプ", href: "https://support.google.com/mail/answer/81126?hl=ja" },
  vercelTerms: { label: "Terms of Service｜Vercel", href: "https://vercel.com/legal/terms" },
  wpRequirements: { label: "必須要件｜WordPress.org 日本語", href: "https://ja.wordpress.org/about/requirements/" },
  wpHardening: { label: "Hardening WordPress｜WordPress Developer Resources", href: "https://developer.wordpress.org/advanced-administration/security/hardening/" },
  wpReleases: { label: "リリースアーカイブ｜WordPress.org 日本語", href: "https://ja.wordpress.org/download/releases/" },
  wpUpdate: { label: "WordPressのアップグレード｜WordPress サポートフォーラム", href: "https://ja.wordpress.org/support/article/updating-wordpress/" },
  phpVersions: { label: "Supported Versions（PHPの版ごとのサポート期間）｜PHP", href: "https://www.php.net/supported-versions.php" },
  nextSupport: { label: "Next.js Support Policy｜Next.js by Vercel", href: "https://nextjs.org/support-policy" },
  recruitRules: { label: "労働者の募集ルールが変わります（求人企業の皆さま）｜厚生労働省", href: "https://www.mhlw.go.jp/content/001250189.pdf" },
  recruitSix: {
    label: "労働者の募集広告に必要な表示（募集主の氏名・住所・連絡先・業務内容・就業場所・賃金）｜厚生労働省",
    href: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/koyou/haken-shoukai/r0604anteisokukaisei1_00006.html",
  },
  employmentSecurity: law("322AC0000000141", "職業安定法"),
  equalOpportunity: law("347AC0000000113", "雇用の分野における男女の均等な機会及び待遇の確保等に関する法律"),
  ageRule: law("341AC0000000132", "労働施策の総合的な推進並びに労働者の雇用の安定及び職業生活の充実等に関する法律"),
  fairHiring: { label: "公正な採用選考の基本｜厚生労働省", href: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/koyou/newpage_56780.html" },
  fairLabel: law("337AC0000000134", "不当景品類及び不当表示防止法"),
  doublePrice: { label: "二重価格表示｜消費者庁", href: "https://www.caa.go.jp/policies/policy/representation/fair_labeling/representation_regulation/double_price/" },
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
  igPro: { label: "Instagramのプロアカウントについて｜Instagramヘルプセンター", href: "https://help.instagram.com/138925576505882" },
  igSearchEngines: { label: "検索エンジンがInstagramで公開された写真や動画をインデックス化する理由｜Instagramヘルプセンター", href: "https://help.instagram.com/147542625391305" },
  igPhotoSize: { label: "Instagramでシェアする写真の画像解像度｜Instagramヘルプセンター", href: "https://help.instagram.com/1631821640426723" },
  igReelsSize: { label: "Instagramリールのサイズとアスペクト比｜Instagramヘルプセンター", href: "https://help.instagram.com/1038071743007909" },
  igTwoFactor: { label: "二段階認証でMetaアカウントの安全を確保する｜Instagramヘルプセンター", href: "https://help.instagram.com/566810106808145" },
  igHacked: { label: "不正アクセスされたInstagramプロフィールを復旧し、安全に保つ方法｜Instagramヘルプセンター", href: "https://help.instagram.com/149494825257596" },
  ipaLogin: { label: "インターネットサービスへの不正ログインによる被害が増加中｜IPA", href: "https://www.ipa.go.jp/security/anshin/attention/2025/mgdayori20250828.html" },
  lineAiChatbot: { label: "「AIチャットボット(β)」機能とは｜LINEヤフー for Business", href: "https://www.lycbiz.com/jp/column/line-official-account/service-information/ai-chatbot/" },
  chatbotCase: { label: "Moffatt v. Air Canada: A Misrepresentation by an AI Chatbot（カナダの裁定の解説）｜McCarthy Tétrault", href: "https://www.mccarthy.ca/en/insights/blogs/techlex/moffatt-v-air-canada-misrepresentation-ai-chatbot" },
  claudePrompt: { label: "プロンプトのベストプラクティス｜Claude Platform Docs", href: "https://platform.claude.com/docs/ja/build-with-claude/prompt-engineering/claude-prompting-best-practices" },
  appsScriptQuota: { label: "Google サービスの割り当て（Apps Script）｜Google for Developers", href: "https://developers.google.com/apps-script/guides/services/quotas?hl=ja" },
  appsScriptTrigger: { label: "インストール可能なトリガー（決まった時刻の実行と、失敗のお知らせ）｜Google for Developers", href: "https://developers.google.com/apps-script/guides/triggers/installable?hl=ja" },
  powerAutomateWin: { label: "Windows 11 で Power Automate の使用を開始する｜Microsoft Learn", href: "https://learn.microsoft.com/ja-jp/power-automate/desktop-flows/getting-started-windows-11" },
  powerAutomateAccounts: { label: "前提条件と制限（サインイン アカウントの比較）｜Microsoft Learn", href: "https://learn.microsoft.com/ja-jp/power-automate/desktop-flows/requirements" },
  zapierPricing: { label: "Plans & Pricing｜Zapier", href: "https://zapier.com/pricing" },
  n8nPricing: { label: "n8n Plans and Pricing｜n8n", href: "https://n8n.io/pricing/" },
  lineNotifyEnd: { label: "LINE Notify提供終了のお知らせ｜LINEヤフー", href: "https://notify-bot.line.me/closing-announce" },
  lineApiPricing: { label: "Messaging APIの料金（通数の数え方）｜LINE Developers", href: "https://developers.line.biz/ja/docs/messaging-api/pricing/" },
  lineMembers: { label: "権限設定｜LINE公式アカウント マニュアル", href: "https://www.lycbiz.com/jp/manual/OfficialAccountManager/account-settings_permission/" },
  lineTypes: { label: "LINE公式アカウントのアカウント種別｜LINEヤフー for Business", href: "https://www.lycbiz.com/jp/service/line-official-account/account-type/" },
  lineGreeting: { label: "あいさつメッセージ｜LINE公式アカウント マニュアル", href: "https://www.lycbiz.com/jp/manual/OfficialAccountManager/greeting-message/" },
  lineRichMenu: { label: "リッチメニュー｜LINE公式アカウント マニュアル", href: "https://www.lycbiz.com/jp/manual/OfficialAccountManager/rich-menus/" },
  linePlan: { label: "LINE公式アカウントの料金プラン｜LINEヤフー for Business", href: "https://www.lycbiz.com/jp/service/line-official-account/plan/" },
  lineVerified: { label: "「認証済アカウント」とは？｜LINEヤフー for Business", href: "https://www.lycbiz.com/jp/service/line-official-account/verified-account/" },
  lineFriends: { label: "友だち追加ガイド｜LINE公式アカウント マニュアル", href: "https://www.lycbiz.com/jp/manual/OfficialAccountManager/gain-friends/" },
  lineResponse: { label: "応答設定｜LINE公式アカウント マニュアル", href: "https://www.lycbiz.com/jp/manual/OfficialAccountManager/account-settings_response/" },

  leaseGuide: { label: "小口リースを安心してご活用いただくために（パンフレット・PDF）｜リース事業協会", href: "https://www.leasing.or.jp/leases/docs/keihatupam.pdf" },
  leaseWebsite: { label: "小口リース取引に係る問題事例の解消を目指して（ホームページのリース・PDF）｜リース事業協会", href: "https://www.leasing.or.jp/leases/docs/081126taiousaku.pdf" },
  leaseReport: { label: "小口リース取引に係る自主規制規則の実施状況（2026年7月〜9月・PDF）｜リース事業協会", href: "https://www.leasing.or.jp/leases/docs/trk_261216.pdf" },
  leaseDesk: { label: "小口リース対応（リース相談窓口）｜リース事業協会", href: "https://www.leasing.or.jp/leases/" },
  kakekomi: { label: "中小受託取引に関する相談窓口「取引かけこみ寺」｜千葉県", href: "https://www.pref.chiba.lg.jp/sanshin/torihiki-kakekomi.html" },
  yorozu: { label: "よろず支援拠点全国本部｜中小企業基盤整備機構", href: "https://yorozu.smrj.go.jp/" },

  taxCut: {
    label: "飲食料品に係る消費税率引下げ特設サイト｜国税庁",
    href: "https://www.nta.go.jp/taxes/shiraberu/zeimokubetsu/shohi/keigenzeiritsu/zeiritsuhikisage.htm",
  },
  taxCutQa: {
    label: "飲食料品に係る2年間の消費税率引下げに関するQ&A（令和8年12月改訂・PDF）｜国税庁",
    href: "https://www.nta.go.jp/taxes/shiraberu/zeimokubetsu/shohi/keigenzeiritsu/pdf/0026008-127_qa.pdf",
  },
  taxCases: {
    label: "消費税の軽減税率制度に関するQ&A（個別事例編）問39「送料」・問121「店内飲食と持ち帰りの価格表示」（PDF）｜国税庁",
    href: "https://www.nta.go.jp/taxes/shiraberu/zeimokubetsu/shohi/keigenzeiritsu/pdf/qa/03-01.pdf",
  },
  totalPrice: { label: "No.6902「総額表示」の義務付け｜国税庁", href: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shohi/6902.htm" },
  registerNotice: { label: "スマートレジ類型・POSレジ類型の交付規程と公募要領｜デジタル化・AI導入補助金事務局", href: "https://it-shien.smrj.go.jp/news/40373" },
  registerLeaflet: {
    label: "変化の時代に対応できるスマートレジの導入を支援します（チラシ・PDF）｜中小企業庁",
    href: "https://www.chusho.meti.go.jp/pamflet/support/hojyokin/digital_ai_shohizei.pdf",
  },
  merchantPrice: { label: "価格 [price]（ページの価格と、送る商品データの価格の一致）｜Google Merchant Centerヘルプ", href: "https://support.google.com/merchants/answer/6324371?hl=ja" },
} satisfies Record<string, Source>;

/** 出典の下に添える一言 */
export const SERVICE_NOTE = "公式の案内や調査は、あとから変わることがあります。くいちがうときは、それぞれのページの最新の内容を優先してください。";

/** ご相談のあとの流れで使う言い方（営業日・返事の早さは lib/contact.ts と同じ） */
export const REPLY = "2営業日以内にお返事";
