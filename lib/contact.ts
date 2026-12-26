/**
 * 問い合わせ窓口の連絡先。ヘッダー・フッター・会社概要・CTA・APIルートで共有する。
 * 表示箇所が増えても値が散らばらないよう、ここだけを正とする。
 */
export const CONTACT_EMAIL = "info@cypress-all.co.jp";
export const CONTACT_MAILTO = `mailto:${CONTACT_EMAIL}`;
/**
 * 電話窓口。AIチャットの回答（lib/chatbot.ts）でのみ案内する。
 * ヘッダー・フッター・各ページ・構造化データには掲載しない方針（2026-10 オーナー指示）。
 */
export const CONTACT_TEL = "090-2360-0052";
export const CONTACT_TEL_HREF = "tel:09023600052";
export const CONTACT_HOURS = "平日 10:00 – 18:00";
export const CONTACT_REPLY_TIME = "2営業日以内";

/** お問い合わせ種別。フォームの選択肢とAPI側の検証・件名生成で共有する。 */
export const INQUIRY_TYPES = [
  { value: "general", label: "何から始めるかの相談" },
  { value: "homepage", label: "ホームページ制作について" },
  { value: "seo", label: "SEO対策について" },
  { value: "meo", label: "MEO対策について" },
  { value: "aio", label: "AIO対策（AI検索対策）について" },
  { value: "sns", label: "SNS運用について" },
  { value: "ai", label: "AIの活用・業務の自動化について" },
  { value: "package", label: "Web集客パッケージについて" },
  { value: "reskilling", label: "リスキリング研修について" },
  { value: "ai-dx-training", label: "AI・DX研修について" },
  { value: "chatgpt-training", label: "ChatGPT・生成AI研修について" },
  { value: "web-marketing-training", label: "Webマーケティング研修について" },
  { value: "subsidy-training", label: "人材開発支援助成金を活用した研修について" },
  { value: "training-referral", label: "研修会社の紹介について" },
  { value: "partner-training", label: "提携研修会社への相談について" },
  { value: "partner", label: "販売パートナー制度について" },
  { value: "agent", label: "取次店制度について" },
  { value: "startup", label: "葛飾区での創業・Web集客について" },
  { value: "recruit", label: "採用に関するお問い合わせ" },
  { value: "other", label: "その他" },
] as const;

export type InquiryTypeValue = (typeof INQUIRY_TYPES)[number]["value"];

export const INQUIRY_TYPE_LABELS: Record<string, string> = Object.fromEntries(
  INQUIRY_TYPES.map((t) => [t.value, t.label])
);

export function isInquiryType(value: string): value is InquiryTypeValue {
  return value in INQUIRY_TYPE_LABELS;
}

/**
 * フォームの上に、押すだけで選べる形で並べる用件（この6つで、ほとんどの相談が収まる）。
 * ここに無い種別は「そのほかのご用件」の一覧から選ぶ。
 */
export const MAIN_TOPICS: readonly { value: InquiryTypeValue; label: string }[] = [
  { value: "homepage", label: "ホームページの制作・作り直し" },
  { value: "meo", label: "Googleマップ（MEO）" },
  { value: "seo", label: "検索（SEO）" },
  { value: "aio", label: "AIの検索（AIO）" },
  { value: "sns", label: "SNSの運用" },
  { value: "general", label: "まだ決まっていない" },
];

/** 上の6つのほかの種別（「そのほかのご用件」の一覧） */
export const OTHER_TOPICS = INQUIRY_TYPES.filter((t) => !MAIN_TOPICS.some((m) => m.value === t.value));

/** 直前に見ていたページを覚えておく場所（components/shared/LastPage.tsx が書き、フォームが読む。このタブの中だけ） */
export const LAST_PAGE_KEY = "cypress:last-page";

/** フォームの「ご相談の内容」に、はじめから入れておく文章を置く場所（/meo/meo-audit の点検の結果など。このタブの中だけ。送ったら消す） */
export const CONTACT_DRAFT_KEY = "cypress:contact-draft";

/** 直前に見ていたページから、相談の種別を決める（上から順に、最初に当てはまったもの） */
const PATH_TOPICS: readonly [RegExp, InquiryTypeValue][] = [
  [/^\/recruit/, "recruit"],
  [/^\/agent/, "agent"],
  [/start-business|startup|sogyo/, "startup"],
  [/^\/partner/, "partner"],
  [/reskilling/, "reskilling"],
  [/training|kenshu|jinzai/, "training-referral"],
  [/(^|[/-])(meo|gbp|google-business|google-map|googlemap|google-post|kuchikomi|review)/, "meo"],
  [/(^|[/-])(aio|llmo|llm|ai-overview|ai-search|chatgpt|perplexity|gemini|generative)/, "aio"],
  [/(^|[/-])(sns|instagram|line|tiktok|youtube|facebook)(?![a-z])/, "sns"],
  [/(^|[/-])(seo|search-console|keyword|internal-link)/, "seo"],
  [/(^|[/-])(web-design|homepage|website|renewal|landing-page|corporate-site|wordpress|nextjs)/, "homepage"],
  [/^\/(services\/)?ai(\/|$)/, "ai"],
];

export function topicFromPath(path: string): InquiryTypeValue | undefined {
  return PATH_TOPICS.find(([re]) => re.test(path))?.[1];
}

/**
 * 研修関連の種別。選択時のみ提携研修会社への情報共有の同意欄を表示し、
 * 同意がない場合は共有しない運用とする（個人情報保護法上の第三者提供）。
 */
export const TRAINING_TYPES: ReadonlySet<string> = new Set([
  "reskilling",
  "ai-dx-training",
  "chatgpt-training",
  "web-marketing-training",
  "subsidy-training",
  "training-referral",
  "partner-training",
]);
