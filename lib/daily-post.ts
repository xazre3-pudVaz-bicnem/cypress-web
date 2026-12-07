/**
 * 毎日1記事を自動生成する（12/5 まで GitHub Actions で動いていた scripts/generate-daily-post.ts の処理を、そのままここへ移した）。
 *
 *   本番（2026-12-07 から）：Vercel Cron → app/api/cron/daily-post/route.ts → runDailyPost（保存先は BlobStore＝Vercel Blob）
 *   予備（GitHub の方式。Vercel Cron を止めたときだけ）：scripts/generate-daily-post.ts → runDailyPost（保存先は FileStore＝content/blog）
 *
 * 手順：その日の記事があれば何もしない → 鍵 → テーマを選ぶ → 本文 → 本文の検査 → 説明文（meta description）
 *       → 前付けつきの Markdown にして保存（上書きしない）
 * テーマ：用意したテーマ（TOPICS）のうち未使用のものが先（12/5 までと同じ選び方）。使い切ったら、Claude が考えて検査を通った
 *       テーマ（Vercel Blob の blog/state/topics-auto.json。lib/daily-post-topics.ts。毎朝の topics の回が 30 件を切ったら補充する。
 *       既存のページと検索意図が重ならないことを Claude が確かめたものだけ）を古いものから。それも無ければ、その場で1回だけ補充する（2026-12-07 依頼者「補充しなくても全てのページ完全自動で投稿されるように」）。
 * 本文の検査に落ちた記事（途中で切れた・断られた・短すぎる など）は公開も下書きもしない。同じ実行の中で別のテーマで書き直す
 *       （最大 3 テーマ。落ちた記事と理由は実行の記録にだけ残す。落ちたテーマはその日はもう試さない。依頼者「下書きせずにそのまま反映」）。
 * 保存先の違いは lib/daily-post-store.ts。記事の形は Git の content/blog と同じ（Blob の記事はそのまま content/blog に移せる）。
 * Claude の呼び出し（役割ごとのモデル・12/7 までのモデルに戻す安全網・費用の記録）は lib/daily-post-claude.ts。
 */

import Anthropic from "@anthropic-ai/sdk";
import matter from "gray-matter";
import {
  PREVIOUS_MODEL,
  THINKING_OFF,
  WRITER_MODEL,
  callClaude,
  callOptionsUntil,
  newTrack,
  stopCategory,
  stopLabel,
  textOf,
  trackSummary,
  type ApiCall,
  type CallOptions,
  type CallUsage,
  type ClaudeTrack,
  type ModelFallback,
  type StepRequest,
} from "./daily-post-claude";
import type { TopicsRunResult } from "./daily-post-topics";
import { inSeason, seasonOf } from "./season-guard";

export { callOptionsUntil, type CallOptions } from "./daily-post-claude";

// ─── 設定 ────────────────────────────────────────────────────────────────────

/**
 * 記事本文・説明文を書くモデル（2026-12-07 夜まで claude-sonnet-4-6。テーマ案・重なりの確認のモデルは lib/daily-post-claude.ts）。
 * 12/7 までと同じく考える段階なし（thinking: between_tools）・effort high
 */
export const MODEL = WRITER_MODEL;
/** 本文・説明文の effort（12/7 までは指定なし＝claude-sonnet-4-6 の既定の high） */
const WRITER_EFFORT = "high";
export const CATEGORIES = ["seo", "meo", "aio", "web-design", "sns", "ai"];

export const SITE = {
  name: "株式会社サイプレス",
  url: "https://www.cypress-all.co.jp",
  keywords: "ホームページ制作 SEO MEO AIO",
  area: "全国",
  business: "ホームページ制作・SEO対策・MEO対策・AIO対策",
};

/**
 * Claude がテーマを考えるとき（lib/daily-post-topics.ts）に拠り所にしてよいサイトの事実。記事を書くプロンプトがすでに使っている
 * 内容（上の SITE と、執筆ルールの「読者」）だけで、新しい事実は足さない。テーマ案は factsUsed にここの id を書き、検査で確かめる
 */
export const SITE_FACTS: { id: string; text: string }[] = [
  { id: "company", text: `${SITE.name}は${SITE.business}を提供する会社` },
  { id: "readers", text: "ブログの読者は中小企業の経営者・担当者" },
  { id: "area", text: `対応エリアは${SITE.area}` },
  { id: "categories", text: "ブログのカテゴリは SEO対策・MEO対策・AIO対策・Web制作・SNS運用・AI活用" },
];

/**
 * 1回の実行で試すテーマの数の上限。記事が検査に落ちたら、下書きにせず、別のテーマで書き直す
 * （2026-12-07 依頼者「下書きせずにそのまま反映」。2本目からは、残り時間に収まるときだけ始める）
 */
const MAX_TOPIC_ATTEMPTS = 3;

/**
 * 本文の max_tokens。2,000〜3,500文字の記事に十分な余裕を取る（12/7 の昼まで 4096。いちばん長い記事は 3,912 文字で、上限に近かった）。
 * 12/7 夜まで claude-sonnet-4-6 で 16,000。claude-sonnet-5-5 は同じ文を約 3 割多いトークンで数えるので 1.3 倍の 20,800 以上の 21,000
 * （16,000 を超えるのでストリーミングで受け取る）
 */
export const ARTICLE_MAX_TOKENS = 21_000;
/** 12/7 までの本文の max_tokens（claude-sonnet-4-6。安全網で 12/7 の形に戻すときに使う） */
export const PREVIOUS_ARTICLE_MAX_TOKENS = 16_000;
/** 説明文の max_tokens（12/7 まで 512。claude-sonnet-5-5 では 1.3 倍以上かつ 16,000 以上。16,000 ちょうどはストリーミングなしで送れる） */
export const DESCRIPTION_MAX_TOKENS = 16_000;
const PREVIOUS_DESCRIPTION_MAX_TOKENS = 512;

/** 本文の検査の下限（12/7 までの 78 本は 2,429〜3,912 文字・見出し 4〜11 個。これを下回るのは書き損じ） */
const MIN_ARTICLE_CHARS = 1_500;
const MIN_ARTICLE_H2 = 2;

// ─── トピックプール ────────────────────────────────────────────────────────────

export interface Topic {
  title: string;
  slug: string;
  category: string;
  tags: string[];
}

/**
 * Claude が考えて検査を通ったテーマ（Vercel Blob の blog/state/topics-auto.json。lib/daily-post-topics.ts）。
 * 記事を書くときは TOPICS と同じ項目（title・slug・category・tags）だけを使う（書き方・検査は同じ）
 */
export interface AutoTopic extends Topic {
  source: "auto";
  /** 一覧に足した時刻（ISO）。古いものから使う */
  createdAt: string;
  /** 狙う検索語（固定ページ・コラムが受け持つ語とは別） */
  keyword: string;
  /** 検索する人が知りたいこと */
  searchIntent: string;
  /** 拠り所にしたサイトの事実（SITE_FACTS の id） */
  factsUsed: string[];
  /**
   * 既存のページと検索意図が重ならないことを Claude が確かめた時刻（lib/daily-post-topics.ts の reviewSameIntent）。
   * これが無いテーマは記事に使わない（12/7 の最初の補充の 15 件は、次の topics の回で確かめる）
   */
  reviewedAt?: string;
  /** 確かめた結果、既存のページと検索意図が同じだったテーマ（一覧には残すが、記事には使わない） */
  retired?: boolean;
  retiredReason?: string;
}

export const TOPICS: Topic[] = [
  // SEO
  { title: "コンテンツSEOとは何か：検索上位を取るための記事設計の基本", slug: "content-seo-basics", category: "seo", tags: ["SEO対策", "コンテンツSEO", "キーワード", "ライティング"] },
  { title: "テクニカルSEOの基礎：Core Web Vitalsとサイト構造の最適化", slug: "technical-seo-intro", category: "seo", tags: ["テクニカルSEO", "Core Web Vitals", "サイト速度", "構造化データ"] },
  { title: "内部リンク戦略：SEO効果を最大化するリンク設計の考え方", slug: "internal-link-strategy", category: "seo", tags: ["内部リンク", "SEO対策", "サイト設計"] },
  { title: "構造化データ（Schema.org）の実装でSEOと検索表示を強化する方法", slug: "schema-org-implementation", category: "seo", tags: ["構造化データ", "Schema.org", "JSON-LD", "SEO対策"] },
  { title: "タイトルタグとmeta descriptionの最適化：クリック率を上げる書き方", slug: "title-meta-optimization", category: "seo", tags: ["titleタグ", "meta description", "SEO対策", "CTR向上"] },
  { title: "E-E-A-T強化ガイド：Googleに評価される専門性・信頼性の示し方", slug: "eeat-guide", category: "seo", tags: ["E-E-A-T", "専門性", "信頼性", "SEO対策"] },
  { title: "ロングテールキーワードの見つけ方と活用法：SEO初心者が上位表示を狙う方法", slug: "long-tail-keyword-strategy", category: "seo", tags: ["キーワード戦略", "ロングテール", "SEO対策", "中小企業"] },
  { title: "被リンク（外部リンク）の増やし方：中小企業でも実践できるリンク獲得の方法", slug: "backlink-acquisition", category: "seo", tags: ["被リンク", "外部リンク", "ドメイン評価", "SEO対策"] },
  { title: "Googleサーチコンソールの使い方：SEO改善に役立てるデータの読み方", slug: "search-console-guide", category: "seo", tags: ["サーチコンソール", "SEO分析", "改善施策", "キーワード調査"] },
  { title: "ページ速度がSEOに与える影響：Lighthouseスコアを90点以上に改善する方法", slug: "page-speed-seo", category: "seo", tags: ["ページ速度", "Lighthouse", "Core Web Vitals", "SEO対策"] },
  { title: "ローカルSEOとMEOの違い：地域ビジネスが取り組むべき施策の整理", slug: "local-seo-vs-meo", category: "seo", tags: ["ローカルSEO", "MEO対策", "地域集客", "中小企業"] },
  { title: "SEOで問い合わせを増やすために：CV率と検索流入を両立するサイト設計", slug: "seo-conversion-design", category: "seo", tags: ["SEO対策", "CV率", "問い合わせ増加", "Webデザイン"] },
  // MEO
  { title: "Googleビジネスプロフィールの完全最適化ガイド：順位を上げるための全手順", slug: "gbp-optimization-complete", category: "meo", tags: ["GBP", "Googleビジネスプロフィール", "MEO対策", "マップ集客"] },
  { title: "口コミを増やす正しい方法：Googleマップ評価を高めるための施策", slug: "google-review-strategy", category: "meo", tags: ["口コミ対策", "Googleレビュー", "MEO対策", "集客"] },
  { title: "MEO対策の効果が出るまでの期間と改善サイクルの作り方", slug: "meo-timeline-pdca", category: "meo", tags: ["MEO対策", "順位改善", "PDCA", "期間"] },
  { title: "飲食店がGoogleマップで集客を増やすためのMEO施策まとめ", slug: "restaurant-meo-tactics", category: "meo", tags: ["飲食店", "MEO対策", "マップ集客", "飲食マーケティング"] },
  { title: "美容室・サロンのMEO対策：Googleマップからの予約を増やす方法", slug: "beauty-salon-meo", category: "meo", tags: ["美容室", "サロン", "MEO対策", "予約獲得"] },
  { title: "整骨院・整体院がMEOで新規患者を獲得する方法", slug: "osteopathic-meo", category: "meo", tags: ["整骨院", "整体院", "MEO対策", "患者獲得"] },
  { title: "Googleビジネスプロフィールの写真投稿がMEO順位に与える影響", slug: "gbp-photo-strategy", category: "meo", tags: ["GBP写真", "MEO対策", "写真投稿", "Googleマップ"] },
  { title: "NAP統一とは何か：MEO対策で住所・電話番号の一致が重要な理由", slug: "nap-consistency-meo", category: "meo", tags: ["NAP統一", "MEO対策", "サイテーション", "ローカルSEO"] },
  { title: "競合分析でMEO対策を強化する：上位表示店舗から学ぶ施策の見つけ方", slug: "meo-competitor-analysis", category: "meo", tags: ["競合分析", "MEO対策", "マップ順位", "改善施策"] },
  // AIO
  { title: "AIO対策（AI検索最適化）とは：ChatGPTやGeminiに引用されるためのWeb戦略", slug: "aio-overview", category: "aio", tags: ["AIO対策", "AI検索", "ChatGPT対策", "Gemini"] },
  { title: "llms.txtとは何か：AIに正確に情報を伝えるためのファイル設置方法", slug: "llms-txt-guide", category: "aio", tags: ["llms.txt", "AIO対策", "AI検索", "構造化データ"] },
  { title: "FAQコンテンツがAI検索に引用されやすい理由と最適なFAQ設計方法", slug: "faq-for-ai-search", category: "aio", tags: ["FAQ最適化", "AIO対策", "AI引用", "構造化データ"] },
  { title: "Perplexity・Claude・ChatGPTから引用されるサイトの共通点", slug: "ai-citation-factors", category: "aio", tags: ["AIO対策", "AI引用", "Perplexity", "ChatGPT"] },
  { title: "エンティティ最適化とは：Googleナレッジグラフに登録されるための方法", slug: "entity-optimization", category: "aio", tags: ["エンティティ最適化", "ナレッジグラフ", "AIO対策", "SEO対策"] },
  // Web制作
  { title: "中小企業のホームページ制作で失敗しないための5つのポイント", slug: "sme-website-tips", category: "web-design", tags: ["ホームページ制作", "中小企業", "Webデザイン", "注意点"] },
  { title: "LP（ランディングページ）制作で問い合わせを増やす設計の基本", slug: "landing-page-design", category: "web-design", tags: ["LP制作", "ランディングページ", "CV率向上", "Webデザイン"] },
  { title: "モバイルファーストとは：スマホ対応がSEOと集客に与える影響", slug: "mobile-first-web", category: "web-design", tags: ["モバイルファースト", "スマホ対応", "SEO対策", "ホームページ制作"] },
  { title: "コーポレートサイト制作のチェックリスト：公開前に確認すべき20項目", slug: "corporate-site-checklist", category: "web-design", tags: ["コーポレートサイト", "ホームページ制作", "チェックリスト", "Web制作"] },
  { title: "Next.jsでホームページを制作するメリットとWordPressとの比較", slug: "nextjs-vs-wordpress", category: "web-design", tags: ["Next.js", "WordPress", "ホームページ制作", "パフォーマンス"] },
  { title: "問い合わせフォームの最適化：入力のハードルを下げてCV率を上げる方法", slug: "contact-form-optimization", category: "web-design", tags: ["問い合わせフォーム", "CV率", "UX改善", "ホームページ制作"] },
  { title: "採用サイト制作で応募者を増やすための構成と設計のポイント", slug: "recruit-site-design", category: "web-design", tags: ["採用サイト", "採用マーケティング", "ホームページ制作", "人材採用"] },
  // SNS
  { title: "Instagram運用で集客につなげる方法：地域ビジネス向けの投稿戦略", slug: "instagram-local-business", category: "sns", tags: ["Instagram", "SNS運用", "地域集客", "コンテンツ戦略"] },
  { title: "LINE公式アカウントの活用法：顧客との関係づくりと来店促進", slug: "line-official-guide", category: "sns", tags: ["LINE公式", "SNS運用", "顧客管理", "リピーター"] },
  { title: "MEO対策とSNSを連動させる集客戦略：GBPとInstagramの相乗効果", slug: "meo-sns-synergy", category: "sns", tags: ["MEO対策", "Instagram", "SNS連動", "集客"] },
  // AI活用
  { title: "中小企業でもできるAI活用：業務効率化の具体的な始め方", slug: "ai-for-sme", category: "ai", tags: ["AI活用", "業務効率化", "中小企業", "DX"] },
  { title: "n8nとMakeを使ったマーケティング業務の自動化：具体的なワークフロー事例", slug: "n8n-make-automation", category: "ai", tags: ["n8n", "Make", "業務自動化", "マーケティング自動化"] },
  { title: "AIブログ自動生成の仕組みと注意点：品質を保ちながらコンテンツを増やす方法", slug: "ai-blog-automation", category: "ai", tags: ["AIブログ", "コンテンツ自動生成", "AI活用", "SEO対策"] },
  // 2026-10-26 追加（既存のブログ・コラムと検索意図が重ならないことを確認済み）
  { title: "検索結果のサイト名が違う｜店舗サイトの表示を確認する手順と修正依頼", slug: "search-site-name-correction", category: "seo", tags: ["サイト名","検索結果","店舗サイト"] },
  { title: "ファビコンが検索結果に出ない｜店舗サイトで確認したい設定と画像条件", slug: "search-favicon-display-check", category: "seo", tags: ["ファビコン","検索結果","画像設定"] },
  { title: "検索結果の古い情報を消したい｜削除依頼とページ更新の使い分け方", slug: "outdated-search-content-removal", category: "seo", tags: ["検索結果","情報削除","ページ更新"] },
  { title: "サイト内検索の活用法｜店舗サイトで顧客が探している情報を調べる手順", slug: "internal-search-demand-analysis", category: "seo", tags: ["サイト内検索","検索需要","顧客理解"] },
  { title: "画像検索の効果測定｜商品写真から店舗サイトへの流入を確認する手順", slug: "image-search-traffic-measurement", category: "seo", tags: ["画像検索","商品写真","流入分析"] },
  { title: "指名検索数の調べ方｜店名の検索需要とサイト訪問数を分けて確認する", slug: "brand-search-demand-tracking", category: "seo", tags: ["指名検索","店名検索","検索需要"] },
  { title: "被リンク営業メールの見分け方｜店舗が掲載依頼を受けた際の確認項目", slug: "backlink-outreach-email-review", category: "seo", tags: ["被リンク","営業メール","掲載依頼"] },
  { title: "検索順位の測り方｜店主のスマホ検索と順位計測で結果が違う理由", slug: "search-ranking-measurement-differences", category: "seo", tags: ["検索順位","順位計測","検索環境"] },
  { title: "無断転載された記事への対応｜自社ブログを守る証拠保存と削除依頼", slug: "copied-blog-content-response", category: "seo", tags: ["無断転載","ブログ運営","削除依頼"] },
  { title: "検索流入の季節変動の調べ方｜店舗の閑散期と順位下落を見分ける手順", slug: "seasonal-search-traffic-diagnosis", category: "seo", tags: ["検索流入","季節変動","順位下落"] },
  { title: "GBPオーナー権限の引き継ぎ｜退職者が管理している店舗情報の移管手順", slug: "gbp-ownership-staff-handover", category: "meo", tags: ["オーナー権限","担当者退職","店舗情報"] },
  { title: "GBPの動画確認で準備するもの｜店舗の所在地と管理権限を示す撮影手順", slug: "gbp-video-verification-preparation", category: "meo", tags: ["動画確認","オーナー確認","店舗撮影"] },
  { title: "GBPの停止に対応するには｜再審査を依頼する前の情報整理と証拠準備", slug: "gbp-suspension-appeal-preparation", category: "meo", tags: ["プロフィール停止","再審査","証拠資料"] },
  { title: "Googleマップのピン位置修正｜裏口に案内される店舗の確認と対応手順", slug: "maps-entrance-pin-correction", category: "meo", tags: ["ピン位置","店舗入口","経路案内"] },
  { title: "GBPの特別営業時間の設定｜祝日や臨時休業の来店間違いを防ぐ管理方法", slug: "gbp-special-hours-management", category: "meo", tags: ["特別営業時間","臨時休業","祝日営業"] },
  { title: "GBPの重複登録を見つけたら｜同じ店舗が二つ表示される場合の対応手順", slug: "gbp-duplicate-listing-resolution", category: "meo", tags: ["重複登録","店舗情報","地図表示"] },
  { title: "Googleマップの閉業表示が誤り｜営業中の店舗が確認すべき修正手順", slug: "maps-incorrect-closure-correction", category: "meo", tags: ["閉業表示","営業再開","情報修正"] },
  { title: "GBPの予約リンクが間違っている｜外部予約先の確認と修正の進め方", slug: "gbp-booking-link-correction", category: "meo", tags: ["予約リンク","外部予約","情報修正"] },
  { title: "GBPの情報が勝手に変わる｜営業時間や電話番号の変更を確認する運用", slug: "gbp-unexpected-information-changes", category: "meo", tags: ["情報変更","営業時間","電話番号"] },
  { title: "GBPのメニュー更新方法｜飲食店の価格改定と売り切れ商品の管理手順", slug: "gbp-restaurant-menu-updates", category: "meo", tags: ["メニュー管理","価格改定","飲食店"] },
  { title: "AI検索の引用元を調べる方法｜自社サイトへのリンクを記録する手順", slug: "ai-search-citation-tracking", category: "aio", tags: ["生成検索","引用元","引用記録"] },
  { title: "AI検索の回答が毎回違う｜店舗の掲載状況を比較するための調査条件", slug: "ai-search-answer-variability", category: "aio", tags: ["生成検索","回答比較","掲載調査"] },
  { title: "AI検索の流入を測るには｜参照元別の訪問と問い合わせを確認する方法", slug: "ai-referral-traffic-measurement", category: "aio", tags: ["生成検索","参照元","流入計測"] },
  { title: "AI検索の引用内容が古い｜価格改定後に確認したい情報源と更新手順", slug: "ai-search-outdated-price-audit", category: "aio", tags: ["生成検索","古い情報","価格改定"] },
  { title: "AI検索の引用と社名言及の違い｜店舗の掲載実績を集計する際の基準", slug: "ai-citations-versus-brand-mentions", category: "aio", tags: ["引用評価","社名言及","効果測定"] },
  { title: "AI検索の競合引用調査｜他店を紹介する回答の出典を整理する手順", slug: "ai-competitor-citation-research", category: "aio", tags: ["競合調査","引用元","店舗比較"] },
  { title: "AI検索の質問リストの作り方｜来店前の相談を使った掲載確認の準備", slug: "ai-search-test-question-design", category: "aio", tags: ["調査設計","来店相談","掲載確認"] },
  { title: "AI検索の誤回答を報告するには｜店舗情報の間違いを記録する手順", slug: "ai-search-error-reporting", category: "aio", tags: ["誤回答","店舗情報","問題報告"] },
  { title: "AI検索対策の提案書の見方｜引用保証や独自スコアを判断する確認項目", slug: "ai-search-proposal-review", category: "aio", tags: ["提案書","引用保証","業者選定"] },
  { title: "AI検索のアクセスログ調査｜自社サイトへの巡回状況を確認する方法", slug: "ai-crawler-access-log-audit", category: "aio", tags: ["巡回調査","アクセスログ","サイト管理"] },
  { title: "ホームページの保守契約で確認すること｜更新作業と障害対応の範囲", slug: "website-maintenance-contract-scope", category: "web-design", tags: ["保守契約","更新作業","障害対応"] },
  { title: "ホームページのバックアップ｜店舗担当者が復元に備えて残すデータ", slug: "website-backup-recovery-preparation", category: "web-design", tags: ["バックアップ","復元","サイト保守"] },
  { title: "ドメインの名義確認と移管準備｜制作会社を変更する際の引き継ぎ手順", slug: "domain-ownership-transfer-preparation", category: "web-design", tags: ["ドメイン移管","名義確認","制作会社変更"] },
  { title: "問い合わせメールが届かない｜店舗サイトの送信テストと原因の切り分け", slug: "contact-email-delivery-troubleshooting", category: "web-design", tags: ["メール不達","送信テスト","問い合わせ対応"] },
  { title: "ホームページの文字を読みやすくする｜高齢のお客様に配慮した配色設計", slug: "website-readable-text-colors", category: "web-design", tags: ["文字の読みやすさ","配色","高齢者対応"] },
  { title: "キーボードで操作できるサイトへ｜店舗ページの公開前に確認する手順", slug: "website-keyboard-navigation-check", category: "web-design", tags: ["キーボード操作","アクセシビリティ","公開前確認"] },
  { title: "ホームページの更新権限の分け方｜スタッフの誤操作を防ぐ管理設計", slug: "website-editor-permission-design", category: "web-design", tags: ["更新権限","誤操作防止","サイト管理"] },
  { title: "教室の振替案内ページの作り方｜欠席連絡から受講までを伝える構成", slug: "school-makeup-lesson-page", category: "web-design", tags: ["教室サイト","振替案内","欠席連絡"] },
  { title: "修理店の持ち込み案内ページ｜受付前に必要な準備と預かり条件の伝え方", slug: "repair-shop-dropoff-page", category: "web-design", tags: ["修理店","持ち込み案内","受付条件"] },
  { title: "ホームページの修正依頼の書き方｜制作会社に伝わる指示と確認手順", slug: "website-revision-request-guide", category: "web-design", tags: ["修正依頼","制作会社","確認手順"] },
  { title: "LINE公式のリッチメニュー設計｜予約と営業案内を迷わず選べる配置", slug: "line-rich-menu-layout", category: "sns", tags: ["公式ライン","リッチメニュー","営業案内"] },
  { title: "LINE公式のショップカード設計｜来店特典と利用条件の決め方を解説", slug: "line-shop-card-design", category: "sns", tags: ["公式ライン","ショップカード","来店特典"] },
  { title: "LINE公式のあいさつメッセージ｜友だち追加直後に伝える店舗案内の型", slug: "line-welcome-message-design", category: "sns", tags: ["公式ライン","あいさつメッセージ","友だち追加"] },
  { title: "LINE公式のクーポン運用｜店頭での使用確認とスタッフ共有の進め方", slug: "line-coupon-redemption-workflow", category: "sns", tags: ["公式ライン","クーポン","店頭運用"] },
  { title: "Instagramの乗っ取り対策｜店舗アカウントの復旧に備える管理手順", slug: "instagram-account-security-preparation", category: "sns", tags: ["インスタグラム","乗っ取り対策","アカウント管理"] },
  { title: "Instagram共同投稿の進め方｜商店街の隣店と企画する際の役割分担", slug: "instagram-local-collaboration-posts", category: "sns", tags: ["インスタグラム","共同投稿","商店街"] },
  { title: "Instagramの写真掲載許可｜お客様の施術写真を投稿する前の確認事項", slug: "instagram-customer-photo-consent", category: "sns", tags: ["インスタグラム","写真掲載","施術写真"] },
  { title: "Instagramの字幕の付け方｜音声なしでも伝わる店舗動画の編集手順", slug: "instagram-video-caption-workflow", category: "sns", tags: ["インスタグラム","動画字幕","店舗動画"] },
  { title: "SNS担当者の引き継ぎ方法｜退職前に整理する権限と投稿素材の管理", slug: "social-media-staff-handover", category: "sns", tags: ["担当者交代","権限管理","投稿素材"] },
  { title: "SNS投稿の承認フローの作り方｜店長不在でも確認できる運用手順", slug: "social-post-approval-workflow", category: "sns", tags: ["投稿承認","店舗運営","確認手順"] },
  { title: "AI議事録の導入手順｜店舗ミーティングの決定事項と担当者を整理する", slug: "ai-meeting-minutes-workflow", category: "ai", tags: ["議事録作成","店舗会議","担当者管理"] },
  { title: "AIへの個人情報入力を防ぐ方法｜店舗スタッフ向け匿名化の作業手順", slug: "ai-input-data-anonymization", category: "ai", tags: ["個人情報","匿名化","入力ルール"] },
  { title: "AIで接客ロールプレイを作る｜新人スタッフの練習と振り返りの進め方", slug: "ai-customer-service-roleplay", category: "ai", tags: ["接客練習","新人教育","振り返り"] },
  { title: "AIで作業マニュアルを作る｜店舗の引き継ぎメモを手順書に整える方法", slug: "ai-store-procedure-manuals", category: "ai", tags: ["作業手順書","引き継ぎ","店舗運営"] },
  { title: "AI翻訳で接客案内を作る｜料金と利用条件の誤訳を減らす確認手順", slug: "ai-service-translation-review", category: "ai", tags: ["自動翻訳","接客案内","誤訳確認"] },
  { title: "AIでアンケートを分類する｜店舗の自由記述から改善要望を整理する手順", slug: "ai-survey-comment-classification", category: "ai", tags: ["アンケート分析","自由記述","改善要望"] },
  { title: "AIで表計算の数式を作る｜店舗の売上集計で計算ミスを見つける確認方法", slug: "ai-spreadsheet-formula-validation", category: "ai", tags: ["表計算","売上集計","数式確認"] },
  { title: "AIの回答に根拠がないとき｜業務利用前に出典と原文を照合する手順", slug: "ai-answer-source-verification", category: "ai", tags: ["回答検証","出典確認","業務利用"] },
  { title: "AI活用の時間削減を測る方法｜店舗業務で修正時間も含めて比較する", slug: "ai-work-time-savings-measurement", category: "ai", tags: ["時間削減","効果測定","修正作業"] },
  { title: "AIプロンプトの社内共有方法｜店舗ごとの指示文を整理して更新する運用", slug: "ai-prompt-library-management", category: "ai", tags: ["指示文","社内共有","更新管理"] },
];

// ─── ヘルパー ──────────────────────────────────────────────────────────────────

export interface ExistingPost {
  slug: string;
  title: string;
  category: string;
}

/** テーマの出どころ（用意したテーマ＝TOPICS／Claude が考えたテーマ＝blog/state/topics-auto.json） */
export const topicSource = (t: Topic): "curated" | "auto" => ((t as Partial<AutoTopic>).source === "auto" ? "auto" : "curated");

/**
 * 次に書くテーマ。
 * 1. 用意したテーマ（TOPICS）のうち未使用のものを、記事の少ないカテゴリから（12/5 までと同じ選び方）
 * 2. 使い切ったら、Claude が考えたテーマ（autoTopics）のうち未使用のものを、一覧に足した順（古いもの）から
 * exclude：今日すでに記事が検査で落ちたテーマと、この実行で試したテーマ（同じ日に同じテーマで書き直さない）。
 * 書けるテーマが無ければ null（以前は使い切ると、その場で Claude に1つ提案させていた。いまは lib/daily-post-topics.ts の補充）
 */
function seasonRecord(existing: ExistingPost[], autoTopics: AutoTopic[] | null, today: string): Pick<RunResult, "seasonDeferred" | "seasonDeferredTitles"> {
  const d = seasonDeferredTopics(existing, autoTopics ?? [], today);
  return { seasonDeferred: d.length, seasonDeferredTitles: d.slice(0, 5).map((x) => x.title) };
}

export function pickTopic(
  existing: ExistingPost[],
  autoTopics: AutoTopic[] = [],
  exclude: ReadonlySet<string> = new Set(),
  today: string = todayStr(),
): Topic | null {
  const usedSlugs = new Set(existing.map((p) => p.slug));
  // 季節が合わない題材は飛ばすだけ（外さない・失敗にしない）。季節が来たらまた選ばれ、順番も変わらない
  const available = TOPICS.filter((t) => !usedSlugs.has(t.slug) && !exclude.has(t.slug) && topicSelectable(t, today));

  if (available.length > 0) {
    // カテゴリをバランス良く選ぶ（記事数が少ないカテゴリを優先）
    const categoryCount: Record<string, number> = {};
    for (const p of existing) categoryCount[p.category] = (categoryCount[p.category] || 0) + 1;
    available.sort((a, b) => (categoryCount[a.category] || 0) - (categoryCount[b.category] || 0));
    return available[0];
  }

  return unusedAutoTopics(existing, autoTopics).find((t) => !exclude.has(t.slug) && topicSelectable(t, today)) ?? null;
}

/**
 * 季節の見張り（2026-12-08 から。lib/season-guard.ts）。題名＋タグの季節の語で判断する。
 * 季節が合わない（季節の 14 日前より前）題材は、選ばず・数えない。作った日と書く日がずれるので、題材の生成でも同じ語を見る
 */
export const topicSeasonText = (t: Pick<Topic, "title" | "tags">) => [t.title, ...t.tags].join(" ");
export const topicSelectable = (t: Pick<Topic, "title" | "tags">, today: string) => inSeason(seasonOf(topicSeasonText(t)).months, today);

/** いま季節が合わないので飛ばしている題材（未使用のもの。数と題名を実行の記録に残す） */
export function seasonDeferredTopics(existing: ExistingPost[], autoTopics: AutoTopic[], today: string = todayStr()): { slug: string; title: string; words: string[]; months: number[] }[] {
  const usedSlugs = new Set(existing.map((p) => p.slug));
  return [...TOPICS.filter((t) => !usedSlugs.has(t.slug)), ...unusedAutoTopics(existing, autoTopics)]
    .map((t) => ({ t, s: seasonOf(topicSeasonText(t)) }))
    .filter(({ s }) => !inSeason(s.months, today))
    .map(({ t, s }) => ({ slug: t.slug, title: t.title, words: s.words, months: s.months }));
}

/** まだ記事になっていない Claude のテーマ（検索意図の確認が済み・外していないものだけ。一覧に足した順。同じ時刻なら一覧の順） */
export function unusedAutoTopics(existing: ExistingPost[], autoTopics: AutoTopic[]): AutoTopic[] {
  const usedSlugs = new Set(existing.map((p) => p.slug));
  return autoTopics
    .map((t, i) => ({ t, i }))
    .filter(({ t }) => !usedSlugs.has(t.slug) && Boolean(t.reviewedAt) && !t.retired)
    .sort((a, b) => a.t.createdAt.localeCompare(b.t.createdAt) || a.i - b.i)
    .map(({ t }) => t);
}

/** まだ記事になっていない Claude のテーマのうち、検索意図の確認がまだのもの（毎朝の topics の回が確かめる） */
export function pendingAutoTopics(existing: ExistingPost[], autoTopics: AutoTopic[]): AutoTopic[] {
  const usedSlugs = new Set(existing.map((p) => p.slug));
  return autoTopics.filter((t) => !usedSlugs.has(t.slug) && !t.reviewedAt && !t.retired);
}

/** まだ記事になっていないテーマの数（用意したテーマ＋確認の済んだ Claude のテーマ）。毎朝の補充の判断に使う */
export function countUnusedTopics(existing: ExistingPost[], autoTopics: AutoTopic[], today: string = todayStr()): number {
  const usedSlugs = new Set(existing.map((p) => p.slug));
  // 今日選べるものだけ数える（季節が合わないものを数えると、補充が止まって投稿が止まる）
  return TOPICS.filter((t) => !usedSlugs.has(t.slug) && topicSelectable(t, today)).length + unusedAutoTopics(existing, autoTopics).filter((t) => topicSelectable(t, today)).length;
}

const DESCRIPTION_SCHEMA = {
  type: "object",
  properties: { description: { type: "string" } },
  required: ["description"],
  additionalProperties: false,
};

/**
 * 検索結果に出る説明文（meta description）。本文の要点を 80〜120 文字で書かせる。
 * 説明文の生成に失敗しても記事の投稿は止めない（最初の段落を文の区切りで切ったものを使う）
 */
async function generateDescription(client: Anthropic, topic: Topic, body: string, call: CallOptions, track: ClaudeTrack, log: (msg: string) => void): Promise<string> {
  try {
    return await requestDescription(client, topic, body, call, track, log);
  } catch (err) {
    console.warn("説明文の生成に失敗したため、本文の最初の段落を使います:", err);
    return fallbackDescription(body);
  }
}

/** 説明文の要求（新しい形と 12/7 までの形。プロンプトは 12/7 と同じ） */
export function descriptionRequest(topic: Topic, body: string): StepRequest {
  const messages: Anthropic.MessageParam[] = [
    {
      role: "user",
      content: `次のブログ記事の、検索結果に表示する説明文（meta description）を書いてください。
- 日本語で80〜120文字、1〜2文
- 記事を読むと分かることを具体的に書く（「この記事では」で始めない）
- キーワード「${topic.tags.slice(0, 2).join("」「")}」を自然に含める
- 「必ず」「絶対」「No.1」など誇張した表現は使わない

タイトル: ${topic.title}

本文:
${body}`,
    },
  ];
  const format = { type: "json_schema" as const, schema: DESCRIPTION_SCHEMA };
  return {
    step: "description",
    next: { model: WRITER_MODEL, max_tokens: DESCRIPTION_MAX_TOKENS, messages, thinking: THINKING_OFF, output_config: { effort: WRITER_EFFORT, format } },
    stream: false,
    previous: { model: PREVIOUS_MODEL, max_tokens: PREVIOUS_DESCRIPTION_MAX_TOKENS, messages, output_config: { format } },
  };
}

async function requestDescription(client: Anthropic, topic: Topic, body: string, call: CallOptions, track: ClaudeTrack, log: (msg: string) => void): Promise<string> {
  const { message } = await callClaude(client, descriptionRequest(topic, body), call, track, log);
  if (message.stop_reason === "end_turn") {
    const description = (JSON.parse(textOf(message)) as { description: string }).description.trim();
    if (description.length >= 50 && description.length <= 140) return description;
  } else {
    log(`説明文を最後まで受け取れませんでした（stop_reason: ${stopLabel(message)}）。本文の最初の段落を使います`);
  }
  return fallbackDescription(body);
}

/** 説明文を生成できなかったときの代わり: 最初の段落を文の区切りで切る（途中で切れた文を残さない） */
export function fallbackDescription(body: string): string {
  const paragraph = body.split("\n").find((line) => line.trim() && !line.startsWith("#"))?.trim() ?? "";
  if (paragraph.length <= 120) return paragraph;
  const cut = paragraph.slice(0, 120);
  const end = Math.max(cut.lastIndexOf("。"), cut.lastIndexOf("！"), cut.lastIndexOf("？"));
  return end >= 40 ? cut.slice(0, end + 1) : `${cut}…`;
}

/** 日本時間の日付（YYYY-MM-DD） */
export function todayStr(now = new Date()): string {
  // JST (UTC+9)
  const jst = new Date(now.getTime() + 9 * 60 * 60 * 1000);
  return jst.toISOString().slice(0, 10);
}

// ─── 記事生成 ─────────────────────────────────────────────────────────────────

/**
 * 本文を書いた結果。stopReason が end_turn 以外（max_tokens＝上限で途中で切れた・refusal＝断られた）の本文は公開しない。
 * stopCategory は断られたときの区分（stop_details.category）、model は書いたモデル（安全網で 12/7 のモデルに戻したときはそちら）
 */
export type Article = { body: string; stopReason: string | null; stopCategory?: string | null; outputTokens?: number; model?: string };

/** 本文の要求（新しい形と 12/7 までの形。プロンプトは 12/7 と同じ） */
export function articleRequest(topic: Topic): StepRequest {
  const systemPrompt = `あなたは${SITE.name}のWebマーケティング専門ブログの執筆者です。
${SITE.name}は${SITE.business}を提供する会社です。

記事執筆のルール:
- 日本語で書く
- 2,000〜3,500文字の専門記事にする
- SEO的に有益で具体的な内容にする
- 読者は中小企業の経営者・担当者
- 見出し（## ）を使って読みやすく構成する
- 具体的な施策・手順・チェックポイントを含める
- 「〜することで○倍になります」「必ず」「絶対」「No.1」「保証」など根拠のない表現は使わない
- ホームページ制作・SEO・MEO・SNS運用・広告運用代行などのサービスの料金・費用相場・月額の金額は書かない（${SITE.name}の料金も、一般的な相場も）。費用に触れるときは、費用が何で決まるかと、無料相談で個別に見積もることだけを書く
- AIが書いた感の強いテンプレート的な文章は避ける
- 締めには${SITE.name}への誘導を自然に入れる（押し売り感なく）
- Markdownの本文のみを出力し、frontmatterは出力しない
- 出力全体をコードブロックで囲まない（Markdownをそのまま出力）。ただし本文中でファイルの記述例やコード例を示すときは、その部分だけコードブロック（\`\`\`）で囲む（例の中の「#」の行が記事の見出しとして表示されないように）`;

  const userPrompt = `以下のテーマで専門記事を書いてください。

テーマ: ${topic.title}
カテゴリ: ${topic.category}
対象キーワード: ${topic.tags.join("・")}

記事の構成例:
1. 導入（テーマの重要性・読者のメリット）
2. 本論（3〜5つの章で具体的な内容）
3. まとめ・次のステップ

本文のみ出力してください（frontmatterは不要）。`;

  const messages: Anthropic.MessageParam[] = [{ role: "user", content: userPrompt }];
  return {
    step: "article",
    next: { model: WRITER_MODEL, max_tokens: ARTICLE_MAX_TOKENS, system: systemPrompt, messages, thinking: THINKING_OFF, output_config: { effort: WRITER_EFFORT } },
    stream: true,
    previous: { model: PREVIOUS_MODEL, max_tokens: PREVIOUS_ARTICLE_MAX_TOKENS, messages, system: systemPrompt },
  };
}

async function generatePost(client: Anthropic, topic: Topic, call: CallOptions, track: ClaudeTrack, log: (msg: string) => void): Promise<Article> {
  const { message, model } = await callClaude(client, articleRequest(topic), call, track, log);
  // 断られたときは本文が空のこともある。text の塊だけを集め（先頭が thinking の塊のこともある）、止まった理由と一緒に返す（検査は checkArticle）
  const body = textOf(message).trim();
  return { body, stopReason: message.stop_reason ?? null, stopCategory: stopCategory(message), outputTokens: message.usage?.output_tokens, model };
}

/**
 * 本文の検査。どれかに当たった記事は公開も下書きもしない（同じ実行の中で別のテーマで書き直す）。
 * - 最後まで書き終えていない：stop_reason が end_turn 以外（max_tokens＝上限で途中で切れた／refusal＝断られた など）
 * - 空・短すぎる・見出し（## ）が足りない・全体をコードブロックや前付けで囲んだ（12/7 までの 78 本は一度も当たらない、書き損じの下限）
 */
export function checkArticle(a: Article): string[] {
  const problems: string[] = [];
  if (a.stopReason === "max_tokens") problems.push(`本文が上限（${ARTICLE_MAX_TOKENS} トークン）で途中で切れました（stop_reason: max_tokens）`);
  else if (a.stopReason === "refusal") problems.push(`Claude が執筆を断りました（stop_reason: refusal・category: ${a.stopCategory ?? "なし"}）`);
  else if (a.stopReason !== "end_turn") problems.push(`本文を最後まで書き終えていません（stop_reason: ${a.stopReason}）`);
  if (!a.body) {
    problems.push("本文が空です");
    return problems;
  }
  if (a.body.length < MIN_ARTICLE_CHARS) problems.push(`本文が短すぎます（${a.body.length} 文字。${MIN_ARTICLE_CHARS} 文字以上）`);
  const h2 = (a.body.match(/^## /gm) ?? []).length;
  if (h2 < MIN_ARTICLE_H2) problems.push(`見出し（## ）が足りません（${h2} 個。${MIN_ARTICLE_H2} 個以上）`);
  const first = a.body.split("\n")[0].trim();
  if (first.startsWith("```") || first === "---") problems.push("本文の全体をコードブロックか前付けで囲んでいます");
  return problems;
}

/** 保存する記事のファイル（前付けつき Markdown）。content/blog の記事と Vercel Blob の記事で同じ形 */
export function buildPostFile(topic: Topic, body: string, description: string, today: string): string {
  return matter.stringify(body, {
    title: topic.title,
    slug: topic.slug,
    description,
    date: today,
    category: topic.category,
    tags: topic.tags,
  });
}

// ─── 保存先と実行 ─────────────────────────────────────────────────────────────

export type LockResult = { ok: true; ref: string } | { ok: false; reason: string };

/** Claude が考えたテーマを足した結果（lib/daily-post-store.ts の addAutoTopics） */
export type AddTopicsResult = { added: AutoTopic[]; dropped: { topic: AutoTopic; reason: string }[]; pool: AutoTopic[] };

/** 最近、記事が検査で落ちたテーマ（テーマを考えるときに避ける） */
export type FailedTopic = { date: string; slug: string; title: string; problems: string[] };

/** 記事の保存先（Vercel Blob＝BlobStore／content/blog＝FileStore。lib/daily-post-store.ts） */
export interface PostStore {
  kind: "blob" | "file";
  /** その日（日本時間）の記事がすでにあれば ok: false。無ければ鍵を取る（同時に2つ動かさない） */
  acquireLock(today: string): Promise<LockResult>;
  /** 既存の記事（テーマの重複チェック用。content/blog・重複としてまとめた content/blog-archive・Blob） */
  listExisting(): Promise<ExistingPost[]>;
  /** 記事を保存する（上書きしない）。どの結果でも鍵を外す */
  save(ref: string, today: string, slug: string, file: string): Promise<{ slug: string; location: string }>;
  /** 鍵を外す（失敗したとき） */
  release(ref: string): Promise<void>;
  /** 今日すでに記事が検査で落ちたテーマ（slug）。同じ日に同じテーマで書き直さない（予備の回は別のテーマで書く） */
  failedTopicsToday(today: string): Promise<Set<string>>;
  /** 最近 days 日に記事が検査で落ちたテーマ */
  recentFailedTopics(days: number): Promise<FailedTopic[]>;
  /** Claude が考えたテーマの一覧（無ければ []。形の壊れた一覧は例外＝書き換えない） */
  readAutoTopics(): Promise<AutoTopic[]>;
  /**
   * Claude が考えたテーマを一覧に足す（一覧の鍵を取り、今の一覧を読み直して足す。今ある項目は消さない）。
   * conflict は読み直した一覧と重なる案の理由（重ならなければ null）
   */
  addAutoTopics(topics: AutoTopic[], conflict: (topic: AutoTopic, current: AutoTopic[]) => string | null): Promise<AddTopicsResult>;
  /** 一覧の項目に印を付ける（slug が同じ項目に fields を重ねる。一覧の鍵を持って読み直す。項目は消さない）。付けたあとの一覧 */
  updateAutoTopics(updates: { slug: string; fields: Partial<AutoTopic> }[]): Promise<AutoTopic[]>;
  /** テーマの補充の記録を残す（Blob は blog/runs/<日付>/<時刻>-topics-<結果>.json）。残した場所 */
  recordTopicsRun(result: TopicsRunResult): Promise<string | undefined>;
}

/** 検査に落ちた1本（公開も下書きもしない。実行の記録にだけ残す） */
export type FailedAttempt = {
  slug: string;
  title: string;
  source: "curated" | "auto";
  /** 落ちた理由 */
  problems: string[];
  stopReason: string | null;
  /** 断られたときの区分（stop_details.category） */
  stopCategory?: string | null;
  /** 書いたモデル */
  model?: string;
  chars: number;
  seconds: number;
  /** 落ちた記事の本文（実行の記録にだけ残す） */
  article: string;
};

export type RunResult = {
  status: "published" | "skipped" | "failed";
  /** 見送り・失敗の理由 */
  reason?: string;
  date: string;
  slug?: string;
  title?: string;
  category?: string;
  /** テーマの出どころ（用意したテーマ／Claude が考えたテーマ） */
  topicSource?: "curated" | "auto";
  /** 保存した場所（Blob の pathname か、content/blog のファイル） */
  location?: string;
  /** 本文の文字数 */
  chars?: number;
  /** 説明文の文字数 */
  descriptionChars?: number;
  /** 検査に落ちた試し（この実行で、公開した記事の前に落ちたもの・全部落ちたときはその全部） */
  failedAttempts?: FailedAttempt[];
  /** テーマが1つも残っていなかったため、この実行の中で補充したときの結果（記録は blog/runs/…-topics-…json。費用もそちら） */
  replenish?: { status: string; added: number; rejected: number; record?: string; reason?: string; costUsd?: number };
  /** 季節が合わないため今日は飛ばした未使用の題材の数と題名（最大5）。外していない・季節が来たら選ばれる */
  seasonDeferred?: number;
  seasonDeferredTitles?: string[];
  /** 本文・説明文を書くモデル */
  model: string;
  /** Claude の呼び出しごとのモデル・止まり方・トークン・費用（本文と説明文。その場の補充は replenish の記録） */
  apiCalls?: ApiCall[];
  /** apiCalls の合計のトークン */
  usage?: CallUsage;
  /** apiCalls の合計の費用の目安（米ドル） */
  costUsd?: number;
  /** 安全網で 12/7 までのモデルに戻した段（新しいモデルへの要求が 400／404 で断られたときだけ） */
  modelFallback?: ModelFallback[];
  durationMs: number;
};

/**
 * 1日1本の記事を書いて保存する。
 * deadline（Date.now() の値）があれば、Claude の呼び出しをその時刻までに収める（Vercel の関数の上限のため）。
 * 記事が検査に落ちたら、別のテーマで書き直す（最大 MAX_TOPIC_ATTEMPTS テーマ。2本目からは
 * 「経過時間＋いちばん長かった1本×1.3＋60秒」が締め切りまでに収まるときだけ始める）。client は試験用
 */
export async function runDailyPost(opts: { store: PostStore; client?: Anthropic; deadline?: number; log?: (msg: string) => void }): Promise<RunResult> {
  const started = Date.now();
  const log = opts.log ?? ((msg: string) => console.log(msg));
  const today = todayStr();
  const base = { date: today, model: MODEL };
  const lock = await opts.store.acquireLock(today);
  if (!lock.ok) {
    log(`今日は書きません: ${lock.reason}`);
    return { ...base, status: "skipped", reason: lock.reason, durationMs: Date.now() - started };
  }

  let topic: Topic | null = null;
  let saving = false;
  const failedAttempts: FailedAttempt[] = [];
  let replenish: RunResult["replenish"];
  const track = newTrack(); // Claude の呼び出しごとのモデル・トークン・費用と、安全網の記録（実行の記録に残す）
  try {
    if (!opts.client && !process.env.ANTHROPIC_API_KEY) {
      throw new Error("ANTHROPIC_API_KEY が設定されていません");
    }
    const client = opts.client ?? new Anthropic();
    const call = callOptionsUntil(opts.deadline);

    const existing = await opts.store.listExisting();
    log(`既存記事: ${existing.length}件（重複としてまとめた記事を含む）`);
    const failedToday = await opts.store.failedTopicsToday(today);
    if (failedToday.size > 0) log(`今日すでに検査で落ちたテーマ（今日は使わない）: ${[...failedToday].join(", ")}`);
    const tried = new Set<string>();
    let autoTopics: AutoTopic[] | null = null; // 用意したテーマを使い切ったときだけ読む
    let longestMs = 0;

    for (let n = 1; n <= MAX_TOPIC_ATTEMPTS; n++) {
      if (n > 1 && opts.deadline !== undefined) {
        const elapsed = Date.now() - started;
        if (elapsed + 1.3 * longestMs + 60_000 >= opts.deadline - started) {
          log(`残り時間が足りないため、${n} 本目のテーマは試しません`);
          break;
        }
      }
      const exclude = new Set([...failedToday, ...tried]);
      topic = pickTopic(existing, [], exclude, today);
      if (!topic) {
        // 一覧を読めなくても止めない（その場の補充に進む。補充は一覧を鍵つきで読み直してから足すので、今ある項目は消えない）
        autoTopics ??= await opts.store.readAutoTopics().catch((e) => {
          log(`Claude が考えたテーマの一覧を読めませんでした: ${e instanceof Error ? e.message : String(e)}`);
          return [] as AutoTopic[];
        });
        topic = pickTopic(existing, autoTopics, exclude, today);
      }
      if (!topic && !replenish) {
        // 用意したテーマも Claude のテーマも残っていない（ふだんは毎朝の topics の回が補充している）→ その場で1回だけ補充する
        // （案を出す1回＋既存のページとの重なりを確かめる1回。確かめて通ったテーマだけ使う）
        const { replenishTopics } = await import("./daily-post-topics");
        const r = await replenishTopics({ store: opts.store, client, call, existing, pool: autoTopics ?? [], trigger: "inline", log });
        replenish = { status: r.result.status, added: r.result.added.length, rejected: r.result.rejected.length, record: r.result.record, reason: r.result.reason, costUsd: r.result.costUsd };
        autoTopics = r.pool;
        topic = pickTopic(existing, autoTopics, exclude, today);
      }
      if (!topic) {
        if (failedAttempts.length === 0) {
          throw new Error(`書けるテーマがありません（用意したテーマも Claude が考えたテーマも残っておらず、その場の補充も ${replenish?.status ?? "—"}：${replenish?.reason ?? ""}）`);
        }
        log("ほかに試せるテーマがありません");
        break;
      }
      tried.add(topic.slug);
      const source = topicSource(topic);
      log(`生成トピック（${n}/${MAX_TOPIC_ATTEMPTS}・${source === "auto" ? "Claude が考えたテーマ" : "用意したテーマ"}）: ${topic.title} (${topic.slug})`);

      log("Claude API で記事を生成中...");
      const t0 = Date.now();
      const article = await generatePost(client, topic, call, track, log);
      const problems = checkArticle(article);
      if (problems.length > 0) {
        const ms = Date.now() - t0;
        longestMs = Math.max(longestMs, ms);
        failedAttempts.push({
          slug: topic.slug,
          title: topic.title,
          source,
          problems,
          stopReason: article.stopReason,
          ...(article.stopCategory ? { stopCategory: article.stopCategory } : {}),
          model: article.model,
          chars: article.body.length,
          seconds: Math.round(ms / 100) / 10,
          article: article.body,
        });
        log(`記事が検査に落ちました（公開も下書きもしません）: ${problems.join("・")}`);
        continue;
      }
      log(`生成完了: ${article.body.length}文字`);

      const description = await generateDescription(client, topic, article.body, call, track, log);
      log(`説明文: ${description}`);

      saving = true; // ここから先の失敗では、save が自分で鍵を外す（外したあとの鍵を二重に消さない）
      const saved = await opts.store.save(lock.ref, today, topic.slug, buildPostFile(topic, article.body, description, today));
      log(`✓ 記事を保存しました: ${saved.location}`);
      return {
        ...base,
        model: article.model ?? MODEL, // 安全網で 12/7 のモデルに戻して書いたときは、そちら
        status: "published",
        slug: saved.slug,
        title: topic.title,
        category: topic.category,
        topicSource: source,
        location: saved.location,
        chars: article.body.length,
        descriptionChars: description.length,
        ...(failedAttempts.length > 0 ? { failedAttempts } : {}),
        ...(replenish ? { replenish } : {}),
        ...seasonRecord(existing, autoTopics, today),
        ...trackSummary(track),
        durationMs: Date.now() - started,
      };
    }

    // どのテーマの記事も検査に落ちた：公開も下書きもしない（落ちた記事と理由は実行の記録に残る。予備の回は別のテーマで書く）
    await opts.store.release(lock.ref);
    const last = failedAttempts[failedAttempts.length - 1];
    return {
      ...base,
      status: "failed",
      reason: `記事が検査に落ちました（${failedAttempts.length} 本。公開も下書きもしていません）：${failedAttempts
        .map((a) => `${a.slug}＝${a.problems.join("・")}`)
        .join(" ／ ")}`.slice(0, 500),
      slug: last?.slug,
      title: last?.title,
      failedAttempts,
      ...(replenish ? { replenish } : {}),
      ...seasonRecord(existing, autoTopics, today),
      ...trackSummary(track),
      durationMs: Date.now() - started,
    };
  } catch (err) {
    if (!saving) await opts.store.release(lock.ref);
    console.error("エラー:", err);
    return {
      ...base,
      status: "failed",
      reason: (err instanceof Error ? err.message : String(err)).slice(0, 500),
      slug: topic?.slug,
      title: topic?.title,
      category: topic?.category,
      ...(failedAttempts.length > 0 ? { failedAttempts } : {}),
      ...(replenish ? { replenish } : {}),
      ...trackSummary(track),
      durationMs: Date.now() - started,
    };
  }
}
