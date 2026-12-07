/**
 * ブログのテーマの補充（2026-12-07 から。依頼者「補充しなくても全てのページ完全自動で投稿されるようにして」）。
 *
 * 用意したテーマ（lib/daily-post.ts の TOPICS）を使い切っても毎日の記事が止まらないように、Claude に新しいテーマを考えさせ、
 * 機械の検査を通ったものだけを Vercel Blob の blog/state/topics-auto.json に足していく（消さない）。毎日の記事は
 * 「用意したテーマ → ここのテーマ（古いものから）」の順に使う（書き方・本文の検査は用意したテーマと同じ）。
 *
 *   毎朝 07:15（日本時間）GET /api/cron/daily-post?slot=topics … 未使用のテーマが 30 件を切っていたら補充する（Claude は最大 2 回）。
 *                                                                30 件以上なら Claude を呼ばずに skipped
 *   記事の回の中 … 用意したテーマもここのテーマも残っていなければ、その場で1回だけ補充してから書く（lib/daily-post.ts）
 *   記録 … blog/runs/<日付>/<時刻>-topics-<added|skipped|failed>.json（件数・足した題名・外した案と理由・使ったトークンと費用・秒数）
 *
 * 検査（どれかに当たった案は足さない。理由は記録に残す）
 *   - 形：題名 20〜48 文字・slug は英小文字とハイフン（2〜8語）・カテゴリはサイトの6つ・検索語・タグ 3〜5 個・検索意図・factsUsed
 *   - factsUsed：lib/daily-post.ts の SITE_FACTS（記事を書くプロンプトがすでに使っている事実だけ）の id であること
 *   - 禁止の語（題名・検索語・タグ）：数字・料金や費用・時期や催し・根拠のない表現（記事を書くルールと同じ「必ず」「絶対」など）・社名・地域名
 *   - 重なり：slug が記事（content/blog・content/blog-archive・Blob）・用意したテーマ・ここのテーマと同じ／
 *     題名が、記事・用意したテーマ・ここのテーマ・コラム（/column）・同じ回のほかの案と近い（文字の 2-gram の Dice 係数が TITLE_DICE_REJECT 以上）／
 *     検索語が、固定ページ（lib/data/seoKeywordMap.ts・priorityPages.ts・seoPriorityPages.ts）・コラムの主キーワード・ここのテーマが受け持つ語と同じ
 */

import Anthropic from "@anthropic-ai/sdk";
import { PRIORITY_PAGES } from "./data/priorityPages";
import { SEO_KEYWORD_MAP } from "./data/seoKeywordMap";
import { SEARCH_CONSOLE_PRIORITY_PAGES } from "./data/seoPriorityPages";
import {
  CATEGORIES,
  MODEL,
  SITE,
  SITE_FACTS,
  TOPICS,
  callOptionsUntil,
  countUnusedTopics,
  todayStr,
  type AutoTopic,
  type CallOptions,
  type ExistingPost,
  type FailedTopic,
  type PostStore,
} from "./daily-post";

/** 未使用のテーマ（用意したテーマ＋ここのテーマ）がこれを下回ったら、毎朝の回が補充する */
export const MIN_UNUSED_TOPICS = 30;
/** 毎朝の回で Claude を呼ぶ回数の上限（1回目で足りなければ、外した理由を伝えてもう1回） */
export const MAX_CALLS_PER_RUN = 2;
/**
 * 題名の近さ（文字の 2-gram の Dice 係数）がこれ以上の案は、言い換えた同じテーマとして外す。
 * 2026-12-07 に既存の題名で測った値：ブログの題名（用意したテーマ 99 本と content/blog・content/blog-archive の記事、重複を除いて 100 本）
 * どうしの最大が 0.500（「Googleビジネスプロフィールの完全最適化ガイド…」と「Googleビジネスプロフィールの写真投稿が…」）
 * → 決まり「最大＋0.05 と 0.5 の小さい方」で 0.5。（コラムの題名どうしは最大 0.906、ブログとコラムの間は最大 0.833。コラムは比べる相手に入れるだけ）
 */
export const TITLE_DICE_REJECT = 0.5;
/** 1回に出させる案の数 */
const CANDIDATES_PER_CALL = 16;
/** 案（JSON）の max_tokens。16 案で 4,000 トークン前後。非ストリーミングの上限（21,333）の下 */
const TOPICS_MAX_TOKENS = 16_000;
/** 最近落ちたテーマとして避ける日数 */
const RECENT_FAILED_DAYS = 14;
/** 費用の目安（claude-sonnet-4-6：100 万トークンあたり 入力 $3・出力 $15） */
const PRICE_PER_MTOK = { input: 3, output: 15 };

// ─── 文字の比べ方 ───────────────────────────────────────────────────────────

/** 題名の比べ方：空白・かっこ・区切りの記号を除き、小文字にする */
const normTitle = (s: string) =>
  s
    .normalize("NFKC")
    .replace(/[\s「」『』（）()【】［］[\]：:・、。，,．.！？!?｜|〜~…\-－―—"'“”‘’]/g, "")
    .toLowerCase();

function bigrams(s: string): Set<string> {
  const t = normTitle(s);
  const g = new Set<string>();
  for (let i = 0; i < t.length - 1; i++) g.add(t.slice(i, i + 2));
  return g;
}

function diceOf(a: Set<string>, b: Set<string>): number {
  if (a.size === 0 || b.size === 0) return 0;
  let common = 0;
  for (const x of a) if (b.has(x)) common++;
  return (2 * common) / (a.size + b.size);
}

/** 題名の近さ（文字の 2-gram の Dice 係数、0〜1） */
export const titleDice = (a: string, b: string) => diceOf(bigrams(a), bigrams(b));

/** 検索語の比べ方：全角半角をそろえ、小文字にし、語の並びを問わない（「戸塚区 給湯器」と「給湯器 戸塚区」は同じ） */
export const normalizeKeyword = (s: string) =>
  s
    .normalize("NFKC")
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .sort()
    .join(" ");

// ─── 禁止の語 ─────────────────────────────────────────────────────────────────

const AREA_RE =
  /東京|都内|葛飾|亀有|金町|新小岩|柴又|足立|江戸川|墨田|江東|荒川|台東|千代田|中央区|港区|新宿|渋谷|豊島|文京|品川|目黒|世田谷|大田区|杉並|中野区|練馬|板橋|北区|神奈川|埼玉|千葉|横浜|川崎|大阪|名古屋|京都|福岡|札幌|全国|都道府県|市区町村/;

/** 題名・検索語・タグに入れない語（記事を書くルール・サイトの方針・「事実の無い数・日付・催しを書かない」から） */
export const BANNED_IN_TOPIC: { re: RegExp; why: string }[] = [
  { re: /[0-9０-９]/, why: "数字（数・年・日付・金額はサイトの事実に無い）" },
  { re: /料金|費用|相場|価格|値段|月額|年額|見積|無料|格安|安い|割引|値引|万円|千円/, why: "料金・費用（サイトに料金は載せない方針）" },
  { re: /キャンペーン|セール|期間限定|イベント|今年|来年|昨年|今月|来月|年末|年始|最新|速報|新機能/, why: "時期・催し・新しさ（何年たっても読めるテーマにする）" },
  { re: /必ず|絶対|no\.?\s*1|ナンバーワン|保証|倍|最強|日本一|業界初|唯一|確実|激増|爆増/i, why: "根拠のない表現（記事を書くルールで使わない語）" },
  { re: /サイプレス|cypress/i, why: "社名（自社の宣伝をテーマにしない）" },
  { re: AREA_RE, why: "地域名（地域の検索語は地域ページとコラムが受け持つ）" },
];

// ─── 材料（既存の記事・テーマ・コラム・固定ページの検索語） ─────────────────────

type TitleRef = { title: string; where: string; grams: Set<string> };

export type TopicContext = {
  today: string;
  existing: ExistingPost[];
  pool: AutoTopic[];
  recentFailed: FailedTopic[];
  columns: { slug: string; title: string; keyword?: string }[];
  /** 正規化した検索語 → 受け持つページ */
  owned: Map<string, string>;
  /** プロンプトに載せる「固定ページが受け持つ検索語」 */
  ownedForPrompt: string[];
};

/** コラム（/column）の題名と主キーワード。データが大きい（約 4MB）ので、補充するときだけ読む */
async function loadColumns(): Promise<{ slug: string; title: string; keyword?: string }[]> {
  const [{ ALL_COLUMN_TOPICS }, { COLUMNS }] = await Promise.all([import("./data/column"), import("./data/columns")]);
  const out = new Map<string, { slug: string; title: string; keyword?: string }>();
  for (const c of ALL_COLUMN_TOPICS) out.set(c.slug, { slug: c.slug, title: c.title, keyword: c.primaryKeyword });
  for (const c of COLUMNS) if (!out.has(c.slug)) out.set(c.slug, { slug: c.slug, title: c.title });
  return [...out.values()];
}

export async function buildTopicContext(existing: ExistingPost[], pool: AutoTopic[], recentFailed: FailedTopic[]): Promise<TopicContext> {
  const columns = await loadColumns();
  const owned = new Map<string, string>();
  const ownedForPrompt: string[] = [];
  const own = (kw: string, owner: string, show: boolean) => {
    const k = normalizeKeyword(kw);
    if (!k || owned.has(k)) return;
    owned.set(k, owner);
    if (show) ownedForPrompt.push(`- ${kw} → ${owner}`);
  };
  for (const p of SEO_KEYWORD_MAP) for (const kw of [p.primaryKeyword, ...p.secondaryKeywords]) own(kw, p.url, true);
  for (const p of PRIORITY_PAGES) for (const kw of [p.primaryKeyword, ...p.secondaryKeywords, ...p.searchConsoleQueries]) own(kw, p.url, true);
  for (const p of SEARCH_CONSOLE_PRIORITY_PAGES) for (const kw of p.targetQueries) own(kw, p.url.replace(SITE.url, "") || "/", true);
  // コラムの主キーワードとここのテーマの検索語も受け持ち（コラムは題名をプロンプトに載せるので、語は載せない）
  for (const c of columns) if (c.keyword) own(c.keyword, `/column/${c.slug}`, false);
  for (const t of pool) if (t.keyword) own(t.keyword, `テーマ「${t.title}」`, false);
  return { today: todayStr(), existing, pool, recentFailed, columns, owned, ownedForPrompt };
}

/** 案と比べる題名（記事・用意したテーマ・ここのテーマ・コラム） */
function titleRefs(ctx: TopicContext): TitleRef[] {
  const refs: TitleRef[] = [];
  const seen = new Set<string>();
  const add = (title: string, where: string) => {
    if (!title || seen.has(title)) return;
    seen.add(title);
    refs.push({ title, where, grams: bigrams(title) });
  };
  for (const p of ctx.existing) add(p.title, "ブログの記事");
  for (const t of TOPICS) add(t.title, "用意したテーマ");
  for (const t of ctx.pool) add(t.title, "Claude が考えたテーマ");
  for (const c of ctx.columns) add(c.title, "コラム");
  return refs;
}

// ─── Claude に案を出させる ────────────────────────────────────────────────────

const FACT_IDS = SITE_FACTS.map((f) => f.id);

const TOPICS_SCHEMA = {
  type: "object",
  properties: {
    topics: {
      type: "array",
      items: {
        type: "object",
        properties: {
          title: { type: "string", description: "記事タイトル（日本語・28〜40文字）" },
          slug: { type: "string", description: "URL 用（英小文字とハイフンだけ。2〜6語。数字は使わない）" },
          category: { type: "string", enum: CATEGORIES },
          keyword: { type: "string", description: "この記事で狙う検索語を1つ（語の間は半角スペース）" },
          tags: { type: "array", items: { type: "string" }, description: "関連する検索語を3〜5個（keyword を含める）" },
          searchIntent: { type: "string", description: "検索する人が知りたいこと（1文）" },
          factsUsed: { type: "array", items: { type: "string", enum: FACT_IDS }, description: "拠り所にしたサイトの事実の id（1つ以上）" },
        },
        required: ["title", "slug", "category", "keyword", "tags", "searchIntent", "factsUsed"],
        additionalProperties: false,
      },
    },
  },
  required: ["topics"],
  additionalProperties: false,
};

export type RejectedCandidate = { title: string; slug: string; reasons: string[] };

const SEASONS = ["冬", "冬", "春", "春", "春", "夏", "夏", "夏", "秋", "秋", "秋", "冬"];

export function buildTopicsPrompt(ctx: TopicContext, previousRejects: RejectedCandidate[]): string {
  const usedSlugs = new Set(ctx.existing.map((p) => p.slug));
  const posts = [...new Map(ctx.existing.filter((p) => p.title).map((p) => [p.title, p])).values()];
  const curatedLeft = TOPICS.filter((t) => !usedSlugs.has(t.slug));
  const season = SEASONS[Number(ctx.today.slice(5, 7)) - 1] ?? "";
  const list = (items: string[]) => (items.length > 0 ? items.join("\n") : "（なし）");
  return `${SITE.name}のブログ（/blog）で、これから書く記事のテーマ案を ${CANDIDATES_PER_CALL} 個出してください。
今日は ${ctx.today}（日本時間・${season}）です。ただし季節や時事に左右されない、何年たっても読めるテーマにしてください。

# 条件
- 下の「既存のブログ記事」「用意済みのテーマ」「Claude が考えたテーマ」「コラム」のどれとも検索意図が重ならないこと（言い換えや、同じテーマの別の切り口も不可）。案どうしも重ねない
- 中小企業・店舗の担当者が実際に検索しそうな、具体的で絞り込まれたテーマにする（具体的な作業・設定・確認の手順、つまずいたときの直し方、判断の基準など）
- 料金・費用相場・価格・月額・見積もり・無料を主題にしない（サイトに料金は載せない方針）
- タイトル・keyword・tags に数字を使わない（「5つの」「2026年」も不可。製品名も数字の無い呼び方にする：GA4 → Googleアナリティクス）。日付・年・期間限定の話題・キャンペーン・イベント・新機能の速報も不可
- 「必ず」「絶対」「No.1」「保証」「〜倍」「最強」など、根拠のない表現を使わない
- 地域名（都道府県・区市町村・駅名）を入れない（地域の検索語は地域ページとコラムが受け持つ）
- 社名（${SITE.name}）や自社のサービスの宣伝をテーマにしない
- 下の「固定ページが受け持つ検索語」を、そのまま keyword にしない（1つの検索意図には1つのページ）
- カテゴリ（seo / meo / aio / web-design / sns / ai）が偏らないように散らす
- 拠り所にしてよい事実は「サイトの事実」だけ。テーマごとに使った事実の id を factsUsed に書く。サイトの事実に無い実績・数字・資格・事例を前提にしない
- title は 28〜40 文字。検索されやすい具体的な語を前半に置き、「｜」で主題と補足を分けてよい（既存のタイトルの書き方に合わせる）
- slug は英小文字とハイフンだけ（2〜6語。数字は使わない）。既存の slug と同じにしない
- keyword は狙う検索語を1つ（語の間は半角スペース）。tags は関連する語を3〜5個（keyword を含める）。searchIntent は検索する人が知りたいことを1文で

# サイトの事実（id: 内容）
${SITE_FACTS.map((f) => `- ${f.id}: ${f.text}`).join("\n")}

# 固定ページが受け持つ検索語（keyword にしない）
${list(ctx.ownedForPrompt)}

# 既存のブログ記事（タイトル／slug）
${list(posts.map((p) => `- ${p.title}／${p.slug}`))}

# 用意済みでまだ記事にしていないテーマ（これから書く。重ねない）
${list(curatedLeft.map((t) => `- ${t.title}`))}

# Claude が考えたテーマ（まだ記事にしていないものを含む。重ねない）
${list(ctx.pool.map((t) => `- ${t.title}（keyword: ${t.keyword}）`))}

# コラム（/column）のタイトル（重ねない）
${list(ctx.columns.map((c) => `- ${c.title}`))}

# 最近、記事が検査に落ちたテーマ（似たテーマを出さない）
${list(ctx.recentFailed.map((f) => `- ${f.title}：${f.problems.join("・")}`))}${
    previousRejects.length > 0
      ? `\n\n# 前回の案のうち、次の理由で使えなかったもの（同じ問題を繰り返さない）\n${previousRejects
          .map((r) => `- ${r.title}（${r.slug}）：${r.reasons.join("・")}`)
          .join("\n")}`
      : ""
  }`;
}

type Usage = { input_tokens: number; output_tokens: number };

/** Claude に案を出させる（JSON。最後まで書き終えていなければ例外） */
async function requestCandidates(
  client: Anthropic,
  ctx: TopicContext,
  previousRejects: RejectedCandidate[],
  call: CallOptions,
): Promise<{ topics: unknown[]; usage: Usage }> {
  const message = await client.messages.create(
    {
      model: MODEL,
      max_tokens: TOPICS_MAX_TOKENS,
      system: `あなたは${SITE.name}（${SITE.business}を提供する会社）のWebマーケティング専門ブログの編集者です。読者は地域の中小企業の経営者・担当者です。`,
      messages: [{ role: "user", content: buildTopicsPrompt(ctx, previousRejects) }],
      output_config: { format: { type: "json_schema", schema: TOPICS_SCHEMA } },
    },
    call(),
  );
  const usage = { input_tokens: message.usage?.input_tokens ?? 0, output_tokens: message.usage?.output_tokens ?? 0 };
  const block = message.content.find((b) => b.type === "text");
  if (message.stop_reason !== "end_turn" || !block || block.type !== "text") {
    throw Object.assign(new Error(`テーマ案を受け取れませんでした（stop_reason: ${message.stop_reason}）`), { usage });
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(block.text);
  } catch {
    throw Object.assign(new Error("テーマ案の JSON を読めませんでした"), { usage });
  }
  const topics = (parsed as { topics?: unknown }).topics;
  return { topics: Array.isArray(topics) ? topics : [], usage };
}

// ─── 検査 ─────────────────────────────────────────────────────────────────────

const SLUG_RE = /^[a-z]+(?:-[a-z]+){1,7}$/;
const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");

/**
 * 案を機械で検査する。通った案は AutoTopic（tags の先頭は keyword）、落ちた案は理由つき。
 * 案どうしも比べる（先に通った案と近いものは外す）
 */
export function validateCandidates(raw: unknown[], ctx: TopicContext, createdAt: string): { accepted: AutoTopic[]; rejected: RejectedCandidate[] } {
  const accepted: AutoTopic[] = [];
  const rejected: RejectedCandidate[] = [];
  const refs = titleRefs(ctx);
  const takenSlugs = new Set<string>([...ctx.existing.map((p) => p.slug), ...TOPICS.map((t) => t.slug), ...ctx.pool.map((t) => t.slug)]);
  const owned = new Map(ctx.owned);

  for (const item of raw) {
    const c = (item && typeof item === "object" ? item : {}) as Record<string, unknown>;
    const title = str(c.title);
    const slug = str(c.slug).toLowerCase();
    const category = str(c.category);
    const keyword = str(c.keyword).replace(/\s+/g, " ");
    const searchIntent = str(c.searchIntent);
    const rawTags = Array.isArray(c.tags) ? c.tags.map(str).filter(Boolean) : null;
    const factsUsed = Array.isArray(c.factsUsed) ? c.factsUsed.map(str).filter(Boolean) : null;
    const reasons: string[] = [];

    // 形
    if (!title) reasons.push("title が無い");
    else if (title.length < 20 || title.length > 48) reasons.push(`title の長さ ${title.length} 文字（20〜48）`);
    if (!SLUG_RE.test(slug)) reasons.push(`slug「${slug}」の形（英小文字とハイフン、2〜8語）`);
    if (!CATEGORIES.includes(category)) reasons.push(`category「${category}」はサイトのカテゴリに無い`);
    if (keyword.length < 2 || keyword.length > 30) reasons.push(`keyword の長さ（2〜30 文字）`);
    if (searchIntent.length < 5 || searchIntent.length > 150) reasons.push("searchIntent の長さ（5〜150 文字）");
    let tags: string[] = [];
    if (!rawTags) reasons.push("tags が無い");
    else {
      const seen = new Set<string>();
      tags = [keyword, ...rawTags].filter((t) => t && !seen.has(normalizeKeyword(t)) && seen.add(normalizeKeyword(t))).slice(0, 5);
      if (tags.length < 3) reasons.push(`tags が ${tags.length} 個（3〜5）`);
      if (tags.some((t) => t.length > 30)) reasons.push("tags に長すぎる語（30 文字まで）");
    }
    if (!factsUsed || factsUsed.length === 0) reasons.push("factsUsed が無い");
    else {
      const unknown = factsUsed.filter((f) => !FACT_IDS.includes(f));
      if (unknown.length > 0) reasons.push(`factsUsed にサイトの事実に無い id（${unknown.join("・")}）`);
    }

    // 禁止の語（題名・検索語・タグ）
    for (const { re, why } of BANNED_IN_TOPIC) {
      const hit = [title, keyword, ...tags].map((s) => s.match(re)?.[0]).find(Boolean);
      if (hit) reasons.push(`禁止の語「${hit}」：${why}`);
    }

    // 重なり
    if (slug && takenSlugs.has(slug)) reasons.push(`slug「${slug}」はすでに使われている（記事・用意したテーマ・Claude のテーマ・同じ回の案）`);
    if (title) {
      const g = bigrams(title);
      let best: { ref: TitleRef; d: number } | null = null;
      for (const ref of refs) {
        const d = diceOf(g, ref.grams);
        if (!best || d > best.d) best = { ref, d };
      }
      if (best && best.d >= TITLE_DICE_REJECT) reasons.push(`題名が${best.ref.where}「${best.ref.title}」と近い（${best.d.toFixed(2)}）`);
    }
    const nk = normalizeKeyword(keyword);
    if (nk && owned.has(nk)) reasons.push(`検索語「${keyword}」は ${owned.get(nk)} が受け持つ`);

    if (reasons.length > 0) {
      rejected.push({ title, slug, reasons });
      continue;
    }
    const topic: AutoTopic = { title, slug, category, tags, keyword, searchIntent, factsUsed: factsUsed!, source: "auto", createdAt };
    accepted.push(topic);
    takenSlugs.add(slug);
    refs.push({ title, where: "同じ回の案", grams: bigrams(title) });
    owned.set(nk, `同じ回の案「${title}」`);
  }
  return { accepted, rejected };
}

/** 一覧（Blob）を読み直したときの重なり（ほかの実行が先に足したテーマと重なる案を外す） */
export function conflictWithPool(t: AutoTopic, current: AutoTopic[]): string | null {
  if (current.some((x) => x.slug === t.slug)) return `slug「${t.slug}」が一覧のテーマと同じ（ほかの実行が先に足した）`;
  const g = bigrams(t.title);
  for (const x of current) {
    const d = diceOf(g, bigrams(x.title));
    if (d >= TITLE_DICE_REJECT) return `題名が一覧のテーマ「${x.title}」と近い（${d.toFixed(2)}）`;
  }
  const k = normalizeKeyword(t.keyword);
  if (current.some((x) => x.keyword && normalizeKeyword(x.keyword) === k)) return `検索語「${t.keyword}」が一覧のテーマと同じ`;
  return null;
}

// ─── 補充 ─────────────────────────────────────────────────────────────────────

export type TopicsRunResult = {
  status: "added" | "skipped" | "failed";
  reason?: string;
  /** cron＝毎朝の topics の回／inline＝記事の回の中（テーマが1つも残っていなかったとき） */
  trigger: "cron" | "inline";
  date: string;
  /** 未使用のテーマがこれを下回ったら補充する */
  threshold: number;
  unusedBefore: number;
  unusedAfter: number;
  /** Claude を呼んだ回数 */
  calls: number;
  added: { slug: string; title: string; category: string; keyword: string }[];
  rejected: RejectedCandidate[];
  model: string;
  usage: Usage;
  /** 費用の目安（米ドル） */
  costUsd: number;
  seconds: number;
  /** 記録の場所（blog/runs/<日付>/<時刻>-topics-<結果>.json） */
  record?: string;
};

const costOf = (u: Usage) => Math.round(((u.input_tokens * PRICE_PER_MTOK.input + u.output_tokens * PRICE_PER_MTOK.output) / 1e6) * 10_000) / 10_000;

/**
 * テーマを補充する：Claude に案を出させ（最大 maxCalls 回）、検査を通った案を一覧に足す（一覧の鍵を取って読み直し、消さずに足す）。
 * 毎朝の回は、未使用が MIN_UNUSED_TOPICS 件に届いたらそこでやめる。記録を残し、足したあとの一覧を返す。
 * 失敗しても例外にしない（status: failed と理由）。一覧に書けなかったときは、通った案をこの実行の中でだけ使えるように返す
 */
export async function replenishTopics(opts: {
  store: PostStore;
  client: Anthropic;
  call: CallOptions;
  existing: ExistingPost[];
  pool: AutoTopic[];
  maxCalls: number;
  trigger: "cron" | "inline";
  log?: (msg: string) => void;
}): Promise<{ result: TopicsRunResult; pool: AutoTopic[] }> {
  const started = Date.now();
  const log = opts.log ?? ((msg: string) => console.log(msg));
  const date = todayStr();
  let pool = opts.pool;
  const unusedBefore = countUnusedTopics(opts.existing, pool);
  const added: AutoTopic[] = [];
  const rejected: RejectedCandidate[] = [];
  const usage: Usage = { input_tokens: 0, output_tokens: 0 };
  let calls = 0;
  let reason: string | undefined;
  try {
    const recentFailed = await opts.store.recentFailedTopics(RECENT_FAILED_DAYS);
    let previousRejects: RejectedCandidate[] = [];
    for (let i = 1; i <= opts.maxCalls; i++) {
      const ctx = await buildTopicContext(opts.existing, pool, recentFailed);
      calls++;
      log(`テーマ案を考えてもらっています（${i}/${opts.maxCalls} 回目。未使用 ${countUnusedTopics(opts.existing, pool)} 件）`);
      let res: { topics: unknown[]; usage: Usage };
      try {
        res = await requestCandidates(opts.client, ctx, previousRejects, opts.call);
      } catch (e) {
        const u = (e as { usage?: Usage }).usage;
        if (u) {
          usage.input_tokens += u.input_tokens;
          usage.output_tokens += u.output_tokens;
        }
        throw e;
      }
      usage.input_tokens += res.usage.input_tokens;
      usage.output_tokens += res.usage.output_tokens;
      const v = validateCandidates(res.topics, ctx, new Date().toISOString());
      rejected.push(...v.rejected);
      log(`テーマ案 ${res.topics.length} 件：検査を通った ${v.accepted.length} 件・外した ${v.rejected.length} 件`);
      if (v.accepted.length > 0) {
        try {
          const saved = await opts.store.addAutoTopics(v.accepted, conflictWithPool);
          pool = saved.pool;
          added.push(...saved.added);
          rejected.push(...saved.dropped.map((d) => ({ title: d.topic.title, slug: d.topic.slug, reasons: [d.reason] })));
        } catch (e) {
          // 一覧に書けなかった（鍵が取れない・一覧の形が壊れている など）。一覧は書き換えない。この実行の中でだけ使う
          reason = `テーマの一覧に書けませんでした：${e instanceof Error ? e.message : String(e)}`;
          log(reason);
          pool = [...pool, ...v.accepted.filter((t) => !pool.some((x) => x.slug === t.slug))];
          break;
        }
      }
      previousRejects = v.rejected;
      if (countUnusedTopics(opts.existing, pool) >= MIN_UNUSED_TOPICS) break;
    }
    if (added.length === 0 && !reason) reason = "検査を通ったテーマがありませんでした（外した案と理由は rejected）";
  } catch (e) {
    reason = (e instanceof Error ? e.message : String(e)).slice(0, 500);
    log(`テーマの補充に失敗しました：${reason}`);
  }
  const result: TopicsRunResult = {
    status: added.length > 0 ? "added" : "failed",
    ...(reason ? { reason } : {}),
    trigger: opts.trigger,
    date,
    threshold: MIN_UNUSED_TOPICS,
    unusedBefore,
    unusedAfter: countUnusedTopics(opts.existing, pool),
    calls,
    added: added.map((t) => ({ slug: t.slug, title: t.title, category: t.category, keyword: t.keyword })),
    rejected,
    model: MODEL,
    usage,
    costUsd: costOf(usage),
    seconds: Math.round((Date.now() - started) / 100) / 10,
  };
  result.record = await opts.store.recordTopicsRun(result);
  return { result, pool };
}

/**
 * 毎朝の topics の回（/api/cron/daily-post?slot=topics）。未使用のテーマが MIN_UNUSED_TOPICS 件以上なら Claude を呼ばずに skipped。
 * 下回っていれば補充する（Claude は最大 MAX_CALLS_PER_RUN 回）。どの結果でも記録を残す
 */
export async function runTopicsSlot(opts: { store: PostStore; client?: Anthropic; deadline?: number; log?: (msg: string) => void }): Promise<TopicsRunResult> {
  const started = Date.now();
  const date = todayStr();
  const empty = { trigger: "cron" as const, date, threshold: MIN_UNUSED_TOPICS, calls: 0, added: [], rejected: [], model: MODEL, usage: { input_tokens: 0, output_tokens: 0 }, costUsd: 0 };
  let unused = 0;
  try {
    const existing = await opts.store.listExisting();
    const pool = await opts.store.readAutoTopics();
    unused = countUnusedTopics(existing, pool);
    if (unused >= MIN_UNUSED_TOPICS) {
      const result: TopicsRunResult = {
        ...empty,
        status: "skipped",
        reason: `未使用のテーマが ${unused} 件あるため（${MIN_UNUSED_TOPICS} 件以上）、補充しません`,
        unusedBefore: unused,
        unusedAfter: unused,
        seconds: Math.round((Date.now() - started) / 100) / 10,
      };
      result.record = await opts.store.recordTopicsRun(result);
      return result;
    }
    if (!opts.client && !process.env.ANTHROPIC_API_KEY) throw new Error("ANTHROPIC_API_KEY が設定されていません");
    const client = opts.client ?? new Anthropic();
    const { result } = await replenishTopics({
      store: opts.store,
      client,
      call: callOptionsUntil(opts.deadline),
      existing,
      pool,
      maxCalls: MAX_CALLS_PER_RUN,
      trigger: "cron",
      log: opts.log,
    });
    return result;
  } catch (e) {
    const result: TopicsRunResult = {
      ...empty,
      status: "failed",
      reason: (e instanceof Error ? e.message : String(e)).slice(0, 500),
      unusedBefore: unused,
      unusedAfter: unused,
      seconds: Math.round((Date.now() - started) / 100) / 10,
    };
    result.record = await opts.store.recordTopicsRun(result);
    return result;
  }
}
