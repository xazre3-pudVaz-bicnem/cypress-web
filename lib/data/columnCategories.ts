import type { InquiryTypeValue } from "@/lib/contact";

/**
 * コラムの分類。一覧（/column）・カテゴリ（/column/category/…）・記事（/column/…）の3種類のページは、すべてここから組み立てる。
 * コラムのデータ側の category の名前（表記の違いを含む）は match に並べる。どこにも入らない名前は「集客の進め方と選び方」に入れる。
 */
export interface ColumnCategoryDef {
  slug: string;
  en: string;
  /** 画面に出す名前 */
  name: string;
  match: readonly string[];
  /** カテゴリのページの題名と説明 */
  title: string;
  description: string;
  lead: string;
  /** はじめに読むとよいコラム（slug と、すすめる理由） */
  start: readonly { slug: string; why: string }[];
  /** くわしい説明・サービスのページ */
  service: { href: string; label: string };
  /** お問い合わせの種別（フォームで、はじめから選んでおく） */
  contact: InquiryTypeValue;
}

export const COLUMN_CATEGORIES: readonly ColumnCategoryDef[] = [
  {
    slug: "meo",
    en: "Google Maps",
    name: "Googleマップ（MEO）",
    match: ["MEO", "MEO対策"],
    title: "MEO対策のコラム｜Googleマップの始め方・口コミ・見直し",
    description: "GoogleマップとGoogleビジネスプロフィールで、近くのお客様に見つけてもらうためのコラムです。始め方、口コミの返信、順位が伸びないときの見直し、広告との使い分けをまとめています。",
    lead: "Googleマップで近くのお客様に見つけてもらうための、始め方・口コミ・見直しのコラムです。まずGoogleビジネスプロフィールの登録と、営業時間・カテゴリ・写真の整理から始めてください。",
    start: [
      { slug: "meo-first-steps", why: "登録から、はじめの1か月にすることまで" },
      { slug: "review-acquisition-guide", why: "決まりを守った、口コミのお願いのしかた" },
      { slug: "meo-not-improving-reasons", why: "続けているのに表示が伸びないとき" },
    ],
    service: { href: "/meo", label: "MEO対策のくわしい説明" },
    contact: "meo",
  },
  {
    slug: "seo",
    en: "SEO",
    name: "検索（SEO）",
    match: ["SEO", "SEO対策", "Search Console改善"],
    title: "SEO対策のコラム｜ページの作り方・見直し・Search Console",
    description: "検索から見つけてもらうためのコラムです。検索意図に合うページの作り方、記事の書き直し、サイトの内側の整え方、Search Consoleの数字の見方と直し方を、自社で進められる順にまとめています。",
    lead: "検索から見つけてもらうための、ページの作り方と見直し方のコラムです。記事を増やす前に、いまあるページが検索した人の知りたいことに答えているかを確かめるところから始めます。",
    start: [
      { slug: "search-intent-basics", why: "どの言葉で、どのページを作るかを決める" },
      { slug: "sme-seo-internal-design", why: "作ったままのホームページで、最初に直すところ" },
      { slug: "search-console-query-analysis", why: "実際に検索されている言葉の調べ方" },
    ],
    service: { href: "/seo", label: "SEO対策のくわしい説明" },
    contact: "seo",
  },
  {
    slug: "web-design",
    en: "Web Design",
    name: "ホームページ制作",
    match: ["ホームページ制作"],
    title: "ホームページ制作のコラム｜必要なページ・作り直し・表示速度",
    description: "ホームページを作るとき、作り直すときのコラムです。必要なページと載せる内容、制作会社の選び方、作り直しで検索の順位を落とさない手順、表示を速くする方法をまとめています。",
    lead: "はじめて作るとき、作り直すときに、決めておくことのコラムです。デザインの前に、だれに何を伝えて、どこから連絡してもらうかを決めておくと、作り直しが減ります。",
    start: [
      { slug: "sme-website-essentials", why: "会社やお店のホームページに要るもの" },
      { slug: "homepage-renewal-checklist", why: "作り直すか、直して使うかの決め方" },
      { slug: "katsushika-web-design-company-guide", why: "制作会社を比べるときに聞くこと" },
    ],
    service: { href: "/web-design", label: "ホームページ制作のくわしい説明" },
    contact: "homepage",
  },
  {
    slug: "sns",
    en: "Social Media",
    name: "SNSの運用",
    match: ["SNS", "SNS運用"],
    title: "SNS運用のコラム｜Instagram・TikTok・X・YouTubeの続け方",
    description: "お店や会社がSNSを続けるためのコラムです。Instagram・TikTok・X・YouTubeショートの使い分け、投稿の題材、効果の見方、運用を外に頼むときの確認をまとめています。",
    lead: "お店や会社がSNSを無理なく続けるためのコラムです。すべてのSNSを始めるより、お客様が見ているものを1つ選び、ホームページや地図につなげるほうが続きます。",
    start: [
      { slug: "sns-strategy-for-sme", why: "どのSNSを、何のために使うかを決める" },
      { slug: "instagram-local-strategy", why: "近くのお客様に来てもらう使い方" },
      { slug: "sns-failure-reasons-guide", why: "続かない・成果が出ないときの見直し" },
    ],
    service: { href: "/sns", label: "SNS運用のくわしい説明" },
    contact: "sns",
  },
  {
    slug: "industries",
    en: "Industries",
    name: "業種ごとの集客",
    match: ["業種別", "業種別集客", "業種別Web集客"],
    title: "業種別の集客のコラム｜飲食店・美容室・医院・工務店・士業など",
    description: "飲食店・美容室・医院・整骨院・工務店・不動産・士業・塾など、業種ごとの集客のコラムです。お客様が探すときの言葉と、先に載せておくとよい情報を、業態別の表にまとめています。",
    lead: "同じ集客でも、来る前に知りたいことは業種で変わります。お客様が探すときの言葉と、先に載せておくとよい情報を、業種・業態ごとにまとめました。",
    start: [
      { slug: "katsushika-restaurant-meo", why: "カフェ・居酒屋・ラーメンなど9つの業態" },
      { slug: "katsushika-komuten-reform", why: "工務店・リフォーム・設備・塗装" },
      { slug: "katsushika-clinic-shukyaku", why: "医院・歯科・動物病院と、広告の決まり" },
    ],
    service: { href: "/industries", label: "業種別のページの一覧" },
    contact: "general",
  },
  {
    slug: "local-seo",
    en: "Local",
    name: "地域ごとの集客",
    match: ["地域SEO", "地域別"],
    title: "地域の集客のコラム｜地域名での探され方と、葛飾区の駅別ガイド",
    description: "地域名で探される店や会社のためのコラムです。対応エリアのページの作り方、店名・住所・電話のそろえ方、複数の店の進め方と、亀有・金町・新小岩・立石・柴又など葛飾区の駅ごとの集客をまとめています。",
    lead: "地域名で探す人に、見つけてもらうためのコラムです。対応エリアのページは、地名だけを入れ替えて増やさず、その地域のお客様に伝えることがある分だけ作ります。",
    start: [
      { slug: "area-page-local-seo", why: "対応エリアのページの作り方" },
      { slug: "citation-nap-local-seo", why: "店名・住所・電話のそろえ方" },
      { slug: "kameari-meo-shukyaku", why: "駅ごとの集客の考え方（亀有の例）" },
    ],
    service: { href: "/area", label: "対応エリアのページ" },
    contact: "general",
  },
  {
    slug: "web-marketing",
    en: "Strategy",
    name: "集客の進め方と選び方",
    match: ["Web集客戦略", "Webマーケティング", "課題解決", "比較・検討", "比較・選び方", "業種別の進め方"],
    title: "Web集客のコラム｜何から始めるか・予算・効果の測り方・頼み方",
    description: "ホームページ・地図・SNS・広告をどの順番で進めるかを決めるためのコラムです。問い合わせが来ない原因の調べ方、予算の立て方、GA4での効果の測り方、会社に頼むときの確認をまとめています。",
    lead: "何から始めるか、いくらかけるか、だれに頼むかを決めるためのコラムです。新しい施策を足す前に、いま問い合わせがどこから来ているかを数えるところから始めます。",
    start: [
      { slug: "web-marketing-basics-for-sme", why: "はじめに整えるものと、その順番" },
      { slug: "why-inquiries-not-coming", why: "問い合わせが来ない原因の調べ方" },
      { slug: "web-marketing-outsource-guide", why: "会社に頼む前に決めておくこと" },
    ],
    service: { href: "/services", label: "サービスの一覧" },
    contact: "general",
  },
  {
    slug: "training",
    en: "AI & Training",
    name: "AIの活用と研修",
    match: ["AI", "AI活用", "研修・人材育成"],
    title: "AIの活用と研修のコラム｜使い方・研修の選び方・助成金",
    description: "仕事での生成AIの使い方と、社員向けのAI・DX・Web集客の研修を選ぶときのコラムです。サイプレスは研修会社をご紹介する窓口で、研修の実施と助成金の申請の代行は行っていません。",
    lead: "仕事での生成AIの使い方と、社員向けの研修を選ぶときのコラムです。サイプレスは研修会社をご紹介する窓口です。研修の実施と、助成金の申請の代行は行っていません。",
    start: [
      { slug: "chatgpt", why: "ChatGPTを仕事で使い始めるときに" },
      { slug: "ai-gbp-posts-guide", why: "お店の投稿づくりにAIを使う" },
      { slug: "chatgpt-training-company", why: "研修会社を比べるときに聞くこと" },
    ],
    service: { href: "/training", label: "研修のご紹介のくわしい説明" },
    contact: "training-referral",
  },
];

const OTHER = COLUMN_CATEGORIES.find((c) => c.slug === "web-marketing")!;

/** コラムの category の名前から、分類を引く */
export function columnCategory(name: string): ColumnCategoryDef {
  return COLUMN_CATEGORIES.find((c) => c.match.includes(name)) ?? OTHER;
}
