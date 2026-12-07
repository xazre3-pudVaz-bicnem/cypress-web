/**
 * テーマの補充（lib/daily-post-topics.ts）と、検査に落ちた記事の書き直し（lib/daily-post.ts）の試験（2026-12-07 から）。
 *   npx tsx scripts/test-daily-post-topics.ts
 * 外部に何も送らない（Claude は scripts/daily-post-test-helpers.ts の偽物、Blob はメモリーの中）。
 * 固定ページの検索語・コラムの題名は、サイトの本物のデータ（lib/data）で比べる。
 * 確かめること：
 *   1. 本文の検査：最後まで書き終えていない（max_tokens＝途中で切れた・refusal＝断られた）・短い・見出しが足りない記事は通さない
 *   2. テーマ案の検査：通る案だけ足す。重なり（記事・用意したテーマ・同じ回の案）・サイトに無い事実・形の崩れ・禁止の語・
 *      固定ページの検索語は外し、理由を残す
 *   3. 未使用のテーマが 30 件以上なら、Claude を呼ばずに skipped（記録を残す）
 *   4. 少なければ補充して Blob に保存する（Claude は 2 回：案を出す・既存のページとの重なりを確かめる）。記録に足した題名・
 *      外した案と理由・重なりで外したテーマ・使ったトークン。重なりの確認を通っていないテーマ（12/7 の最初の補充の 15 件など）は
 *      記事に使わず、次の補充の回で確かめる。確認が失敗したら、新しい案は確認待ちのまま足す
 *   5. 記事の回は、用意したテーマが先、使い切ったら Claude のテーマ（古いものから）
 *   6. 一覧は消さずに足す（形の分からない項目も残す）。壊れた一覧は書き換えない。鍵はどの結果でも消える・古い鍵は引き継ぐ
 *   7. テーマ生成の失敗 → failed の記録・記事は置かない・鍵は残らない
 *   8. テーマが1つも残っていない記事の回は、その場で1回だけ補充して書く（一覧に書けなくても、その回は書ける）
 *   9. 検査に落ちた記事は公開も下書きもせず、同じ回の中で別のテーマで書き直す（最大 3 テーマ）。落ちた記事は実行の記録にだけ。
 *      その日に落ちたテーマは、予備の回でも使わない。残り時間が足りなければ次のテーマを始めない
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import { LOCKS_PREFIX, POSTS_PREFIX, RUNS_PREFIX, TOPICS_AUTO_PATH, TOPICS_LOCK_PATH, jstTime, memoryBlobOps, runPath } from "../lib/blog-blob";
import {
  ARTICLE_MAX_TOKENS,
  TOPICS,
  checkArticle,
  countUnusedTopics,
  pickTopic,
  runDailyPost,
  todayStr,
  type AutoTopic,
  type RunResult,
} from "../lib/daily-post";
import { BlobStore, LOCK_STALE_MS } from "../lib/daily-post-store";
import {
  MIN_UNUSED_TOPICS,
  TITLE_DICE_REJECT,
  buildTopicContext,
  buildTopicsPrompt,
  runTopicsSlot,
  titleDice,
  validateCandidates,
} from "../lib/daily-post-topics";
import { ARTICLE, fakeClient, makeContentDirs, type FakeReply } from "./daily-post-test-helpers";

/** 検査を通るはずの案（本物の固定ページ・コラム・用意したテーマと重ならない題名と検索語。2026-12-07 に Dice を測って確かめた） */
const GOOD = [
  { title: "用語集ページの作り方｜専門用語の説明を検索で見つけてもらう構成", slug: "test-glossary-page-structure", category: "seo", keyword: "用語集ページ 作り方", tags: ["用語集ページ", "専門用語", "サイト構成"], searchIntent: "専門用語をまとめた用語集ページの作り方を知りたい", factsUsed: ["readers", "categories"] },
  { title: "店舗の外観写真の撮り直し｜看板と入口が分かる構図を決める手順", slug: "test-storefront-photo-retake", category: "meo", keyword: "外観写真 撮り方", tags: ["外観写真", "看板", "入口"], searchIntent: "地図で見つけてもらえる外観写真の撮り方を知りたい", factsUsed: ["readers"] },
  { title: "社内の言い回しをそろえる表記ガイド｜AIにも人にも伝わる書き方", slug: "test-style-guide-wording", category: "aio", keyword: "表記ガイド 作り方", tags: ["表記ガイド", "言い回し", "表記ゆれ"], searchIntent: "社内の文章の表記をそろえるガイドの作り方を知りたい", factsUsed: ["categories"] },
  { title: "倉庫の棚番号表を共有する手順｜スタッフが迷わない表記ルールの決め方", slug: "test-shelf-label-rules", category: "web-design", keyword: "棚番号 表記ルール", tags: ["棚番号", "表記ルール", "倉庫管理"], searchIntent: "棚番号の付け方と共有のしかたを知りたい", factsUsed: ["readers"] },
  { title: "地元メディアから取材依頼が来たら｜返事をする前に確かめたいこと", slug: "test-press-request-reply", category: "sns", keyword: "取材依頼 返事", tags: ["取材依頼", "地元メディア", "広報"], searchIntent: "取材の依頼に返事をする前に確かめることを知りたい", factsUsed: ["readers"] },
  { title: "朝礼の連絡事項をチャットで残す方法｜読み落としを減らす書き方の型", slug: "test-morning-chat-notes", category: "ai", keyword: "朝礼 連絡事項 チャット", tags: ["朝礼", "連絡事項", "社内チャット"], searchIntent: "朝礼の連絡をチャットに残すときの書き方を知りたい", factsUsed: ["company"] },
];

/** 外すはずの案と、理由に出るはずの言葉 */
const BAD: { c: Record<string, unknown>; why: RegExp }[] = [
  { c: { ...GOOD[0], slug: "test-dup-title", keyword: "重複の試験 題名", title: TOPICS[5].title }, why: /題名が.*と近い/ },
  { c: { ...GOOD[1], slug: TOPICS[3].slug, keyword: "重複の試験 スラッグ", title: "駐輪場の案内板を作る前に確かめる表示の決まりごとと置き場所" }, why: /slug「.*」はすでに使われている/ },
  { c: { ...GOOD[2], slug: "test-unknown-fact", keyword: "事実の試験 一", title: "受賞歴の見せ方を整える手順｜会社案内の信頼を上げる書き方", factsUsed: ["award"] }, why: /factsUsed にサイトの事実に無い id/ },
  { c: { title: "短い", slug: "Bad_Slug", category: "marketing", keyword: "", tags: "x", searchIntent: "", factsUsed: [] }, why: /title の長さ/ },
  { c: { title: "短い題名の試験", slug: "Bad_Slug" }, why: /slug「bad_slug」の形/ },
  { c: { ...GOOD[3], slug: "test-bad-category", keyword: "カテゴリの試験", title: "名刺の裏面に載せる情報の選び方｜渡した後に検索される工夫", category: "marketing" }, why: /category「marketing」はサイトのカテゴリに無い/ },
  { c: { ...GOOD[4], slug: "test-no-facts", keyword: "事実の試験 二", title: "社用車のステッカーに載せる情報｜見た人が迷わず調べられる表示", factsUsed: [] }, why: /factsUsed が無い/ },
  { c: { ...GOOD[5], slug: "test-banned-price", keyword: "見直し 料金", title: "ホームページの見直しの料金の決まり方｜依頼前に知りたい内訳" }, why: /禁止の語「料金」/ },
  { c: { ...GOOD[5], slug: "test-banned-number", keyword: "見直し 項目", title: "ホームページの見直しで確かめたい5つの項目と進め方の手順" }, why: /禁止の語「5」/ },
  { c: { ...GOOD[5], slug: "test-banned-area", keyword: "写真 整え方", title: "葛飾区の店舗が地図検索で見つけてもらうための写真の整え方" }, why: /禁止の語「葛飾」/ },
  { c: { ...GOOD[5], slug: "test-banned-claim", keyword: "問い合わせ 増やし方", title: "問い合わせが必ず増えるフォームの直し方｜入力欄の見直し手順" }, why: /禁止の語「必ず」/ },
  { c: { ...GOOD[0], slug: "test-owned-keyword", keyword: "MEO対策", title: "地図アプリの経路案内を確かめる手順｜来店前に迷わせない設定" }, why: /検索語「MEO対策」は .* が受け持つ/ },
  { c: { ...GOOD[3], slug: "test-near-duplicate", keyword: "棚番号 ルール 決め方", title: "倉庫の棚番号表を共有する手順｜スタッフが迷わない表記ルールの作り方" }, why: /同じ回の案/ },
];

const ALL_USED = TOPICS.map((t) => ({ slug: t.slug, title: t.title, category: t.category }));

async function main() {
  delete process.env.BLOB_READ_WRITE_TOKEN;
  delete process.env.BLOB_STORE_ID;
  delete process.env.ANTHROPIC_API_KEY;
  const today = todayStr();
  const results: string[] = [];
  const ok = (name: string) => results.push(`✓ ${name}`);
  const roots: string[] = [];
  const content = (posts: typeof ALL_USED) => {
    const c = makeContentDirs(posts);
    roots.push(c.root);
    return c;
  };
  const allUsed = content(ALL_USED);
  const fewUsed = content(ALL_USED.slice(0, 3));
  const quiet = () => {};

  /** 1つの Blob と偽の Claude で動かす道具 */
  function setup(dirs: { dir: string; archive: string }) {
    const ops = memoryBlobOps();
    const fake = fakeClient();
    const store = () => new BlobStore(ops, dirs.dir, dirs.archive);
    const keys = (prefix: string) => [...ops.files.keys()].filter((p) => p.startsWith(prefix));
    const todays = () => keys(`${POSTS_PREFIX}${today}/`);
    const clearToday = () => todays().forEach((p) => ops.files.delete(p));
    const pool = () => {
      const raw = ops.files.get(TOPICS_AUTO_PATH)?.body;
      return raw ? (JSON.parse(raw) as { version: number; topics: Record<string, unknown>[] }) : null;
    };
    const records = (kind: string) => keys(`${RUNS_PREFIX}${today}/`).filter((p) => p.includes(`-${kind}-`));
    const readJson = (p: string) => JSON.parse(ops.files.get(p)!.body) as Record<string, unknown>;
    /** 記事の回（route.ts と同じ形で実行の記録も残す） */
    const post = async (slot: string, deadlineMs = 600_000) => {
      const r = await runDailyPost({ store: store(), client: fake.client, deadline: Date.now() + deadlineMs, log: quiet });
      await ops.create(runPath(today, jstTime(), slot, r.status, r.slug), JSON.stringify({ at: new Date().toISOString(), slot, ...r }), "application/json");
      return r;
    };
    return { ops, fake, store, keys, todays, clearToday, pool, records, readJson, post };
  }
  const noLocks = (ops: ReturnType<typeof memoryBlobOps>) => assert.deepEqual([...ops.files.keys()].filter((p) => p.startsWith(LOCKS_PREFIX)), [], "鍵は残らない");
  const noDrafts = (ops: ReturnType<typeof memoryBlobOps>) =>
    assert.deepEqual([...ops.files.keys()].filter((p) => !/^blog\/(posts|runs|state)\//.test(p)), [], "下書きなど、ほかの場所に何も置かない");

  try {
    // 1. 本文の検査
    const good = { body: ARTICLE.trim(), stopReason: "end_turn" };
    assert.deepEqual(checkArticle(good), []);
    assert.match(checkArticle({ ...good, stopReason: "max_tokens" }).join(), /途中で切れました/, "長さが足りていても、上限で切れた記事は通さない");
    assert.match(checkArticle({ body: "", stopReason: "refusal" }).join(), /断りました/);
    assert.match(checkArticle({ ...good, stopReason: null }).join(), /最後まで書き終えていません/);
    assert.match(checkArticle({ body: ARTICLE.slice(0, 900), stopReason: "end_turn" }).join(), /短すぎます/);
    assert.match(checkArticle({ body: ARTICLE.replace(/^## /gm, "### "), stopReason: "end_turn" }).join(), /見出し/);
    assert.match(checkArticle({ body: `\`\`\`markdown\n${ARTICLE}\n\`\`\``, stopReason: "end_turn" }).join(), /コードブロック/);
    assert.ok(ARTICLE_MAX_TOKENS >= 1.3 * 16_000, "本文の max_tokens は 12/7 まで（16,000）の 1.3 倍以上（5.5 の世代は同じ文を約 3 割多く数える。送り方は scripts/test-daily-post-models.ts）");
    ok("本文の検査：途中で切れた（max_tokens）・断られた（refusal）・短い・見出しが足りない・全体をコードで囲んだ記事は通さない");

    // 2. テーマ案の検査（本物の固定ページ・コラムのデータと比べる）
    const existingAll = ALL_USED.map((p) => ({ slug: p.slug, title: p.title, category: p.category }));
    const ctx = await buildTopicContext(existingAll, [], []);
    assert.ok(ctx.columns.length > 100, "コラムの題名を読めている");
    assert.ok(ctx.owned.size > 50, "固定ページの検索語を読めている");
    const v = validateCandidates([...GOOD, ...BAD.map((b) => b.c)], ctx, "2026-12-07T00:00:00.000Z");
    assert.deepEqual(v.accepted.map((t) => t.slug), GOOD.map((g) => g.slug), JSON.stringify(v.rejected, null, 1));
    assert.equal(v.rejected.length, BAD.length);
    BAD.forEach((b, i) => assert.ok(v.rejected[i].reasons.some((r) => b.why.test(r)), `${b.why}：${JSON.stringify(v.rejected[i])}`));
    for (const t of v.accepted) {
      assert.equal(t.source, "auto");
      assert.equal(t.tags[0], t.keyword, "tags の先頭は狙う検索語（本文の対象キーワードになる）");
      assert.ok(t.tags.length >= 3 && t.tags.length <= 5);
    }
    assert.equal(titleDice("Googleビジネスプロフィールの完全最適化ガイド：順位を上げるための全手順", "Googleビジネスプロフィールの写真投稿がMEO順位に与える影響").toFixed(3), "0.500");
    assert.equal(TITLE_DICE_REJECT, 0.5);
    ok(`テーマ案の検査：${GOOD.length} 案を通し、${BAD.length} 案（題名の重なり・slug の重なり・無い事実・形・カテゴリ・禁止の語・固定ページの検索語・同じ回の近い案）を理由つきで外す`);

    // 3. 未使用が 30 件以上 → Claude を呼ばない
    {
      const s = setup(fewUsed);
      const r = await runTopicsSlot({ store: s.store(), client: s.fake.client, log: quiet });
      assert.equal(r.status, "skipped", JSON.stringify(r));
      assert.equal(s.fake.state.calls, 0, "Claude を呼ばない");
      assert.equal(r.unusedBefore, TOPICS.length - 3);
      assert.ok(r.unusedBefore >= MIN_UNUSED_TOPICS);
      assert.equal(s.records("topics").length, 1);
      assert.match(s.records("topics")[0], /-topics-skipped\.json$/);
      assert.equal(r.record, s.records("topics")[0]);
      assert.equal(r.pendingAfter, 0);
      assert.equal(s.pool(), null, "一覧は作らない");
      noLocks(s.ops);
      ok(`未使用のテーマが ${r.unusedBefore} 件（${MIN_UNUSED_TOPICS} 件以上）なら Claude を呼ばずに skipped（記録 ${r.record}）`);
    }

    // 4〜6. 補充 → 保存 → 記事の回で使う／用意したテーマが先／一覧は消さない・壊れた一覧は書き換えない
    {
      const s = setup(allUsed);
      s.fake.state.candidates = () => [...GOOD, ...BAD.map((b) => b.c)];
      s.fake.state.sameIntent = new Set([GOOD[5].slug]);
      const r = await runTopicsSlot({ store: s.store(), client: s.fake.client, log: quiet });
      assert.equal(r.status, "added", JSON.stringify(r));
      assert.equal(r.unusedBefore, 0);
      assert.equal(r.calls, 2, "案を出す1回＋重なりの確認1回（上限 2 回）");
      assert.equal(s.fake.state.topicCalls, 1);
      assert.equal(s.fake.state.reviewCalls, 1);
      assert.deepEqual(s.fake.state.reviewedSlugs[0], GOOD.map((g) => g.slug), "機械の検査を通った案だけを確かめさせる");
      assert.ok(s.fake.state.topicPrompts[0].includes(TOPICS[0].title), "既存の記事の題名をプロンプトに載せる");
      assert.ok(s.fake.state.reviewPrompts[0].includes(TOPICS[0].title), "重なりの確認にも既存の記事の題名を載せる");
      assert.ok(s.fake.state.reviewPrompts[0].includes("/column"), "コラムと照らし合わせる");
      assert.deepEqual(r.added.map((t) => t.slug), GOOD.slice(0, 5).map((g) => g.slug), "重なりの確認を通った案だけ使えるようにする");
      assert.deepEqual(r.retired.map((t) => t.slug), [GOOD[5].slug]);
      assert.match(r.retired[0].reason, /「試験の既存の記事」と検索意図が同じ/);
      assert.equal(r.rejected.length, BAD.length);
      assert.equal(r.unusedAfter, GOOD.length - 1);
      assert.equal(r.pendingAfter, 0);
      assert.ok(r.usage.input_tokens > 0 && r.costUsd > 0);
      const file = s.pool()!;
      assert.equal(file.version, 1);
      assert.deepEqual(file.topics.map((t) => t.slug), GOOD.map((g) => g.slug), "重なったテーマも一覧には残す（同じ案を二度考えさせない）");
      for (const t of file.topics) assert.ok(t.source === "auto" && t.createdAt && t.keyword && Array.isArray(t.factsUsed) && t.searchIntent && t.reviewedAt);
      assert.equal(file.topics[5].retired, true);
      assert.match(String(file.topics[5].retiredReason), /検索意図が同じ/);
      assert.ok(file.topics.slice(0, 5).every((t) => !t.retired));
      const rec = s.readJson(r.record!);
      assert.equal(rec.slot, "topics");
      assert.equal((rec.added as unknown[]).length, GOOD.length - 1);
      assert.equal((rec.retired as unknown[]).length, 1);
      assert.ok((rec.rejected as { reasons: string[] }[]).every((x) => x.reasons.length > 0), "外した案には理由がある");
      assert.match(r.record!, /-topics-added\.json$/);
      noLocks(s.ops);
      ok(`補充：未使用 0 件 → Claude 2 回（案・重なりの確認）で ${r.added.length} 件を Blob の ${TOPICS_AUTO_PATH} に保存（機械の検査で外した ${r.rejected.length} 案・既存と重なった ${r.retired.length} 件は理由つきで記録）`);

      // 次の補充の回の案は、重なって外したテーマも「外したテーマ」として避けさせる
      const ctxAfter = await buildTopicContext(existingAll, await s.store().readAutoTopics(), []);
      assert.match(buildTopicsPrompt(ctxAfter), new RegExp(`外したテーマ[^#]*${GOOD[5].title.slice(0, 10)}`));

      // 記事の回は Claude のテーマ（古いものから）を使う。補充はしない
      const before = s.fake.state.topicCalls;
      const p = await s.post("main");
      assert.equal(p.status, "published", JSON.stringify(p));
      assert.equal(p.topicSource, "auto");
      assert.equal(p.slug, GOOD[0].slug, "古いものから（同じ時刻なら一覧の順）");
      assert.equal(s.fake.state.topicCalls, before, "テーマが残っているので、その場の補充はしない");
      assert.equal(s.todays().length, 1);
      noLocks(s.ops);
      noDrafts(s.ops);
      ok(`用意したテーマを使い切った記事の回は、Claude のテーマ（${p.slug}）で公開する`);

      // 用意したテーマが残っていれば、そちらが先
      const autoPool = await s.store().readAutoTopics();
      const few = ALL_USED.slice(0, 3);
      const curated = pickTopic(few, autoPool);
      assert.ok(curated && TOPICS.some((t) => t.slug === curated.slug), "用意したテーマが先");
      assert.equal(pickTopic(existingAll, autoPool)?.slug, GOOD[0].slug);
      assert.equal(pickTopic(existingAll, autoPool, new Set([GOOD[0].slug]))?.slug, GOOD[1].slug, "除くテーマは飛ばす");
      assert.equal(countUnusedTopics(existingAll, autoPool), GOOD.length - 1, "重なって外したテーマは数えない");
      assert.equal(pickTopic(existingAll, autoPool, new Set(GOOD.slice(0, 5).map((g) => g.slug))), null, "重なって外したテーマは使わない");
      const sFew = setup(fewUsed);
      sFew.ops.files.set(TOPICS_AUTO_PATH, s.ops.files.get(TOPICS_AUTO_PATH)!);
      const pc = await sFew.post("main");
      assert.equal(pc.status, "published");
      assert.equal(pc.topicSource, "curated", "Claude のテーマがあっても、用意したテーマが残っていればそちら");
      ok(`用意したテーマが残っていれば、そちらが先（${pc.slug}）`);

      // 一覧は消さずに足す（形の分からない項目も残す）・古い鍵は引き継ぐ
      const hand = { note: "手で足した、形の分からない項目" };
      s.ops.files.set(TOPICS_AUTO_PATH, { ...s.ops.files.get(TOPICS_AUTO_PATH)!, body: JSON.stringify({ version: 1, topics: [hand, ...file.topics] }) });
      await s.ops.create(TOPICS_LOCK_PATH, JSON.stringify({ runId: "stopped-run" }), "application/json");
      s.ops.age(TOPICS_LOCK_PATH, LOCK_STALE_MS + 60_000);
      const extra: AutoTopic = { ...(file.topics[0] as unknown as AutoTopic), slug: "test-extra-topic", title: "試験で足すテーマ：駐車場の案内図を描き直す前の確認", keyword: "案内図 描き直し" };
      const added = await s.store().addAutoTopics([extra, { ...extra, slug: "test-extra-topic-two" }], (t, current) => (current.some((x) => x.title === t.title) ? "同じ題名" : null));
      assert.deepEqual(added.added.map((t) => t.slug), ["test-extra-topic"]);
      assert.equal(added.dropped[0].reason, "同じ題名");
      const after = s.pool()!;
      assert.deepEqual(after.topics[0], hand, "形の分からない項目も消さない");
      assert.equal(after.topics.length, file.topics.length + 2);
      noLocks(s.ops);
      ok("一覧は消さずに後ろに足す（形の分からない項目も残す）・15分より古い一覧の鍵は引き継ぎ、終わったら消す");

      // 壊れた一覧は書き換えない（毎朝の回は failed）
      s.ops.files.set(TOPICS_AUTO_PATH, { ...s.ops.files.get(TOPICS_AUTO_PATH)!, body: "{ 壊れた" });
      const broken = await runTopicsSlot({ store: s.store(), client: s.fake.client, log: quiet });
      assert.equal(broken.status, "failed");
      assert.match(broken.reason ?? "", /JSON として読めません/);
      assert.equal(s.ops.files.get(TOPICS_AUTO_PATH)!.body, "{ 壊れた", "壊れた一覧はそのまま");
      assert.match(broken.record ?? "", /-topics-failed\.json$/);
      noLocks(s.ops);
      ok("壊れた一覧は書き換えない（毎朝の回は failed の記録を残す）");
    }

    // 確認待ちの古いテーマ（reviewedAt が無い：12/7 の最初の補充の 15 件と同じ形）は使わず、次の補充の回で確かめる
    {
      const s = setup(allUsed);
      const legacyAt = "2026-12-07T09:31:00.000Z";
      const legacy = GOOD.slice(0, 4).map((g) => ({ ...g, tags: g.tags, source: "auto", createdAt: legacyAt }));
      const unknownEntry = { note: "形の分からない項目" };
      await s.ops.create(TOPICS_AUTO_PATH, JSON.stringify({ version: 1, topics: [...legacy, unknownEntry] }), "application/json");
      const before = await s.store().readAutoTopics();
      assert.equal(before.length, 4);
      assert.equal(countUnusedTopics(existingAll, before), 0, "確認待ちのテーマは数えない");
      assert.equal(pickTopic(existingAll, before), null, "確認待ちのテーマは記事に使わない");

      s.fake.state.candidates = () => GOOD.slice(4);
      s.fake.state.sameIntent = new Set([GOOD[1].slug]);
      s.fake.state.omitVerdict = new Set([GOOD[3].slug]);
      const r = await runTopicsSlot({ store: s.store(), client: s.fake.client, log: quiet });
      assert.equal(r.status, "added", JSON.stringify(r));
      assert.equal(r.calls, 2);
      assert.deepEqual(s.fake.state.reviewedSlugs[0], [...GOOD.slice(4), ...GOOD.slice(0, 4)].map((g) => g.slug), "新しい案と確認待ちのテーマを1回で確かめる");
      assert.deepEqual(r.added.map((t) => t.slug), GOOD.slice(4).map((g) => g.slug));
      assert.deepEqual(r.approved.map((t) => t.slug), [GOOD[0].slug, GOOD[2].slug]);
      assert.deepEqual(r.retired.map((t) => t.slug), [GOOD[1].slug]);
      assert.equal(r.pendingAfter, 1, "返事に無かったテーマは確認待ちのまま");
      assert.equal(r.unusedAfter, 4);
      const file = s.pool()!;
      assert.equal(file.topics.length, 7, "項目は消さない（形の分からない項目も残す）");
      assert.deepEqual(file.topics[4], unknownEntry);
      assert.deepEqual(file.topics.map((t) => t.slug ?? null), [...GOOD.slice(0, 4).map((g) => g.slug), null, ...GOOD.slice(4).map((g) => g.slug)], "並びも変えない");
      assert.ok(file.topics[0].reviewedAt && !file.topics[0].retired);
      assert.equal(file.topics[1].retired, true);
      assert.ok(!file.topics[3].reviewedAt, "返事に無かったテーマには印を付けない");
      const after = await s.store().readAutoTopics();
      assert.equal(pickTopic(existingAll, after)?.slug, GOOD[0].slug, "確かめて通った古いテーマから使う");
      noLocks(s.ops);
      ok(`確認待ちの古いテーマは記事に使わず、次の補充の回で新しい案と一緒に確かめる（通った ${r.approved.length} 件・重なった ${r.retired.length} 件・返事に無く確認待ちのまま ${r.pendingAfter} 件）`);
    }

    // 重なりの確認が失敗 → 新しい案は確認待ちのまま足し（記事には使わない）、次の回で確かめる
    {
      const s = setup(allUsed);
      s.fake.state.candidates = (n) => (n === 1 ? GOOD : []);
      s.fake.state.reviewFail = true;
      const r = await runTopicsSlot({ store: s.store(), client: s.fake.client, log: quiet });
      assert.equal(r.status, "failed", JSON.stringify(r));
      assert.match(r.reason ?? "", /重なりの確認に失敗しました/);
      assert.equal(r.calls, 2);
      assert.equal(r.added.length, 0);
      assert.equal(r.pendingAfter, GOOD.length);
      assert.equal(r.unusedAfter, 0, "確かめていないテーマは数えない");
      assert.equal(s.pool()!.topics.length, GOOD.length, "案は確認待ちとして一覧に残す");
      assert.ok(s.pool()!.topics.every((t) => !t.reviewedAt));
      noLocks(s.ops);
      s.fake.state.reviewFail = false;
      const r2 = await runTopicsSlot({ store: s.store(), client: s.fake.client, log: quiet });
      assert.equal(r2.status, "added", JSON.stringify(r2));
      assert.equal(r2.added.length, 0, "2 回目の案は無い");
      assert.deepEqual(r2.approved.map((t) => t.slug), GOOD.map((g) => g.slug), "確認待ちのテーマを確かめて使えるようにする");
      assert.equal(r2.unusedAfter, GOOD.length);
      assert.equal(r2.pendingAfter, 0);
      noLocks(s.ops);
      ok("重なりの確認が失敗した回は、案を確認待ちのまま残し（記事には使わない）、次の補充の回で確かめる");
    }

    // 7. テーマ生成の失敗
    {
      const s = setup(allUsed);
      s.fake.state.topicsFail = true;
      const r = await runTopicsSlot({ store: s.store(), client: s.fake.client, log: quiet });
      assert.equal(r.status, "failed");
      assert.match(r.reason ?? "", /偽のテーマ生成の失敗/);
      assert.match(r.record ?? "", /-topics-failed\.json$/);
      assert.equal(s.fake.state.reviewCalls, 0, "案が無ければ確認も呼ばない");
      assert.equal(s.pool(), null);
      noLocks(s.ops);
      // 記事の回：テーマが1つも残っておらず、その場の補充も失敗 → 記事は置かない
      const p = await s.post("main");
      assert.equal(p.status, "failed", JSON.stringify(p));
      assert.match(p.reason ?? "", /書けるテーマがありません/);
      assert.equal(p.replenish?.status, "failed");
      assert.equal(s.todays().length, 0, "記事を置いていない");
      assert.equal(s.fake.state.articleCalls, 0, "本文は書かせていない");
      assert.equal(s.records("topics").length, 2, "毎朝の回とその場の補充の、2つの記録");
      noLocks(s.ops);
      noDrafts(s.ops);
      ok(`テーマ生成の失敗は failed の記録だけ（記事は置かない・鍵は残らない。記事の回の理由「${p.reason?.slice(0, 40)}…」）`);
    }

    // 8. テーマが1つも残っていない記事の回は、その場で1回だけ補充して書く
    {
      const s = setup(allUsed);
      s.fake.state.candidates = () => GOOD;
      const p = await s.post("main");
      assert.equal(p.status, "published", JSON.stringify(p));
      assert.equal(p.topicSource, "auto");
      assert.equal(p.replenish?.status, "added");
      assert.equal(p.replenish?.added, GOOD.length);
      assert.equal(s.fake.state.topicCalls, 1, "その場の補充は案を出す1回だけ");
      assert.equal(s.fake.state.reviewCalls, 1, "＋重なりの確認1回");
      assert.equal(s.pool()!.topics.length, GOOD.length, "補充したテーマは一覧に残る（次の日から使う）");
      const rec = s.readJson(p.replenish!.record!);
      assert.equal(rec.trigger, "inline");
      noLocks(s.ops);

      // 一覧が壊れていても、その回は通った案で書ける（一覧は書き換えない）
      const s2 = setup(allUsed);
      s2.fake.state.candidates = () => GOOD;
      s2.ops.files.set(TOPICS_AUTO_PATH, { body: "not json", etag: '"x"', uploadedAt: new Date().toISOString() });
      const p2 = await s2.post("main");
      assert.equal(p2.status, "published", JSON.stringify(p2));
      assert.equal(p2.topicSource, "auto");
      assert.equal(p2.replenish?.status, "failed");
      assert.match(p2.replenish?.reason ?? "", /一覧に書けませんでした/);
      assert.equal(s2.ops.files.get(TOPICS_AUTO_PATH)!.body, "not json");
      noLocks(s2.ops);
      ok("テーマが残っていない記事の回は、その場で1回だけ補充して公開する（一覧が壊れていても、その回は書ける）");
    }

    // 9. 検査に落ちた記事は公開も下書きもせず、別のテーマで書き直す
    {
      const s = setup(fewUsed);
      const truncated: FakeReply = { text: ARTICLE, stop_reason: "max_tokens" }; // 長さは足りているが、上限で切れた
      s.fake.state.articles = [truncated];
      const r = await s.post("main");
      assert.equal(r.status, "published", JSON.stringify(r));
      assert.equal(r.failedAttempts?.length, 1);
      assert.match(r.failedAttempts![0].problems.join(), /max_tokens/);
      assert.equal(r.failedAttempts![0].article, ARTICLE.trim(), "落ちた記事の本文は実行の記録にだけ残す");
      assert.notEqual(r.failedAttempts![0].slug, r.slug, "別のテーマで書き直した");
      assert.equal(s.todays().length, 1);
      assert.ok(s.fake.state.articleMaxTokens.every((m) => m === ARTICLE_MAX_TOKENS), `本文の max_tokens は ${ARTICLE_MAX_TOKENS}`);
      noLocks(s.ops);
      noDrafts(s.ops);
      ok(`途中で切れた記事（stop_reason: max_tokens）は公開せず、同じ回で別のテーマ（${r.slug}）で書き直す`);

      // 3 テーマとも落ちた → 何も置かない。予備の回は、その日に落ちたテーマを使わない
      s.clearToday();
      s.fake.state.articles = [
        { text: "", stop_reason: "refusal" },
        { text: ARTICLE.slice(0, 1200), stop_reason: "max_tokens" },
        { text: ARTICLE.slice(0, 600), stop_reason: "end_turn" },
      ];
      const f = await s.post("main");
      assert.equal(f.status, "failed", JSON.stringify(f));
      assert.equal(f.failedAttempts?.length, 3, "最大 3 テーマ");
      assert.match(f.reason ?? "", /3 本/);
      assert.equal(s.todays().length, 0, "公開もしない");
      noLocks(s.ops);
      noDrafts(s.ops);
      const failedSlugs = new Set([...f.failedAttempts!.map((a) => a.slug), ...r.failedAttempts!.map((a) => a.slug)]);
      assert.deepEqual(await s.store().failedTopicsToday(today), failedSlugs, "実行の記録から、その日に落ちたテーマが分かる");
      const b = await s.post("backup");
      assert.equal(b.status, "published", JSON.stringify(b));
      assert.ok(!failedSlugs.has(b.slug!), "予備の回は、その日に落ちたテーマを使わない");
      const recent = await s.store().recentFailedTopics(14);
      assert.ok(recent.some((x) => x.slug === f.failedAttempts![0].slug && x.problems.length > 0), "最近落ちたテーマ（テーマを考えるときに避ける）");
      ok(`3 テーマとも落ちた回は何も置かない（${f.failedAttempts!.map((a) => a.problems[0].slice(0, 12)).join("／")}）。予備の回は別のテーマ（${b.slug}）で公開`);

      // 残り時間が足りなければ、次のテーマを始めない
      s.clearToday();
      s.fake.state.articles = [{ text: ARTICLE, stop_reason: "max_tokens" }];
      const t: RunResult = await s.post("main", 60_000);
      assert.equal(t.status, "failed");
      assert.equal(t.failedAttempts?.length, 1, "経過＋いちばん長い1本×1.3＋60秒が締め切りを超えるので、2 本目を始めない");
      assert.equal(s.todays().length, 0);
      noLocks(s.ops);
      ok("残り時間が足りなければ、次のテーマを始めない（経過＋いちばん長い1本×1.3＋60秒）");
    }
  } finally {
    for (const r of roots) fs.rmSync(r, { recursive: true, force: true });
  }
  console.log(results.join("\n"));
  console.log(`\n${results.length} 件の試験に合格しました。`);
}

main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
