/**
 * 毎日の自動投稿（Vercel Cron ＋ Vercel Blob。2026-12-07 から本番）の試験。外部に何も送らない（Claude も Blob も偽物）。
 *   npx tsx scripts/test-daily-post-blob.ts
 * 偽の Claude（下の fakeClient）と、メモリーの中の Blob（lib/blog-blob.ts の memoryBlobOps）で、本物の流れ
 * （lib/daily-post.ts の runDailyPost → lib/daily-post-store.ts の BlobStore）を動かす。content/blog は試験用の仮の記事を使う。
 * 確かめること：
 *   1. 記事は Blob の blog/posts/<日付>/<slug>.md になる（content/blog と同じ前付け）。サイトの読み方で読める。鍵は残らない
 *   2. 同じ日の2回目は何もしない（Claude を呼ばない）。その日の記事を見つけられる（予備の回の公開の確認に使う）
 *   3. 同じ時刻に2つ動いても、公開は1本だけ（Vercel Cron は同じ回を2回呼ぶことがある）
 *   4. 実行中の鍵があれば何もしない／15分より古い鍵は引き継いで公開する
 *   5. API の失敗 → 何も置かない。鍵も消す（予備の回がやり直せる）
 *   6. content/blog にその日の記事があれば何もしない（GitHub の方式と二重にしない）
 *   7. テーマは content/blog・content/blog-archive・Blob のどれかで使ったものを選ばない
 *   8. content/blog を読めない（関数に同梱されていない）ときは書かない
 *   9. GitHub の方式（FileStore）は content/blog/<日付>-<slug>.md に同じ形の記事を書く
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import type Anthropic from "@anthropic-ai/sdk";
import matter from "gray-matter";
import { LOCKS_PREFIX, POSTS_PREFIX, lockPath, memoryBlobOps, parseRunPath, runPath } from "../lib/blog-blob";
import { readBlobPosts } from "../lib/blog";
import { TOPICS, runDailyPost, todayStr } from "../lib/daily-post";
import { BlobStore, FileStore, LOCK_STALE_MS } from "../lib/daily-post-store";

const ARTICLE = `# 試験の記事\n\n${"中小企業のWeb集客について、具体的な手順を順番に説明します。".repeat(20)}\n\n## 見出し\n\n本文です。\n`;

/** 偽の Claude：説明文（JSON）と本文を返す。fail で例外。calls で呼ばれた回数を数える */
function fakeClient() {
  const state = { fail: false, calls: 0 };
  const client = {
    messages: {
      async create(params: { output_config?: { format?: unknown } }) {
        state.calls++;
        await new Promise((r) => setTimeout(r, 5));
        if (state.fail) throw new Error("偽の API の失敗");
        const text = params.output_config?.format
          ? JSON.stringify({ description: "試験の説明文です。中小企業のWeb集客で確かめたい手順と、つまずきやすい所を、順番にまとめて説明しています。" })
          : ARTICLE;
        return { content: [{ type: "text", text }], stop_reason: "end_turn" };
      },
    },
  };
  return { state, client: client as unknown as Anthropic };
}

/** 試験用の content/blog と content/blog-archive（実際の記事に頼らない） */
function makeContent(): { dir: string; archive: string; root: string } {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "cypress-daily-"));
  const dir = path.join(root, "blog");
  const archive = path.join(root, "blog-archive");
  fs.mkdirSync(dir);
  fs.mkdirSync(archive);
  const write = (d: string, name: string, slug: string, category: string) =>
    fs.writeFileSync(path.join(d, name), matter.stringify("本文\n", { title: `既存の記事 ${slug}`, slug, description: "説明", date: "2026-01-01", category, tags: ["a"] }));
  write(dir, "2026-01-01-content-seo-basics.md", TOPICS[0].slug, TOPICS[0].category);
  write(dir, "2026-01-02-technical-seo-intro.md", TOPICS[1].slug, TOPICS[1].category);
  write(archive, "2026-01-03-internal-link-strategy-20260103.md", TOPICS[2].slug, TOPICS[2].category);
  return { dir, archive, root };
}

async function main() {
  delete process.env.BLOB_READ_WRITE_TOKEN;
  delete process.env.BLOB_STORE_ID;
  const { dir, archive, root } = makeContent();
  const ops = memoryBlobOps();
  const store = () => new BlobStore(ops, dir, archive);
  const fake = fakeClient();
  const run = () => runDailyPost({ store: store(), client: fake.client, deadline: Date.now() + 60_000, log: () => {} });
  const results: string[] = [];
  const ok = (name: string) => results.push(`✓ ${name}`);
  const today = todayStr();
  const posts = () => [...ops.files.keys()].filter((p) => p.startsWith(POSTS_PREFIX));
  const todays = () => posts().filter((p) => p.startsWith(`${POSTS_PREFIX}${today}/`));
  const locks = () => [...ops.files.keys()].filter((p) => p.startsWith(LOCKS_PREFIX));
  const clearToday = () => todays().forEach((p) => ops.files.delete(p));
  const used = new Set([TOPICS[0].slug, TOPICS[1].slug, TOPICS[2].slug]);

  try {
    // 1. 公開
    const r1 = await run();
    assert.equal(r1.status, "published", JSON.stringify(r1));
    assert.deepEqual(todays(), [`${POSTS_PREFIX}${today}/${r1.slug}.md`], "Blob に記事が1本だけ（日付のフォルダの下）");
    assert.deepEqual(locks(), [], "鍵は消えている");
    assert.ok(!used.has(r1.slug!), "使ったテーマを選ばない（content/blog・archive）");
    const md = ops.files.get(todays()[0])!.body;
    const { data, content } = matter(md);
    assert.deepEqual(Object.keys(data), ["title", "slug", "description", "date", "category", "tags"], "content/blog と同じ前付け");
    assert.equal(data.date, today);
    assert.equal(data.slug, r1.slug);
    assert.equal(content.trim(), ARTICLE.trim());
    const read = await readBlobPosts(await ops.list(POSTS_PREFIX), (e) => ops.read(e.pathname));
    assert.equal(read.length, 1);
    assert.equal(read[0].slug, r1.slug);
    assert.equal(read[0].title, r1.title);
    assert.equal(read[0].date, today);
    ok(`記事は Blob の記事になり、サイトの読み方で読める（${todays()[0]}）`);

    // 2. 同じ日の2回目
    const calls = fake.state.calls;
    const r2 = await run();
    assert.equal(r2.status, "skipped");
    assert.equal(fake.state.calls, calls, "Claude を呼んでいない");
    const found = await store().todaysPost(today);
    assert.equal(found?.slug, r1.slug);
    assert.equal(found?.title, r1.title, "題名も読める（予備の回が本番の h1 と比べる）");
    ok(`同じ日の2回目は何もしない（${r2.reason}）・その日の記事を見つけられる`);

    // 3. 同時に2つ
    clearToday();
    const [a, b] = await Promise.all([run(), run()]);
    assert.deepEqual([a.status, b.status].sort(), ["published", "skipped"], `同時に2つ動いても公開は1本：${a.status}/${b.status}`);
    assert.equal(todays().length, 1);
    assert.deepEqual(locks(), []);
    ok(`同じ時刻に2つ動いても公開は1本（もう1つは「${(a.status === "skipped" ? a : b).reason}」）`);

    // 4. 実行中の鍵／古い鍵
    clearToday();
    await ops.create(lockPath(today), JSON.stringify({ runId: "other", startedAt: new Date().toISOString() }), "application/json");
    const c4 = fake.state.calls;
    const r4a = await run();
    assert.equal(r4a.status, "skipped");
    assert.match(r4a.reason ?? "", /ほかで動いています/);
    assert.equal(fake.state.calls, c4, "Claude を呼んでいない");
    ops.age(lockPath(today), LOCK_STALE_MS + 60_000);
    const r4b = await run();
    assert.equal(r4b.status, "published", JSON.stringify(r4b));
    assert.deepEqual(locks(), [], "引き継いだ鍵も消える");
    ok("実行中の鍵があれば何もしない／15分より古い鍵は引き継いで公開する");

    // 5. API の失敗
    clearToday();
    fake.state.fail = true;
    const r5 = await run();
    fake.state.fail = false;
    assert.equal(r5.status, "failed");
    assert.match(r5.reason ?? "", /偽の API の失敗/);
    assert.equal(todays().length, 0, "記事を置いていない");
    assert.deepEqual(locks(), [], "鍵を消している（予備の回がやり直せる）");
    assert.ok(r5.slug, "どのテーマで落ちたかを返す（実行の記録の名前に使う）");
    ok(`API の失敗は何も置かず、鍵も消す（${r5.reason}）`);

    // 6. content/blog にその日の記事
    const gitToday = path.join(dir, `${today}-git-post.md`);
    fs.writeFileSync(gitToday, matter.stringify("本文\n", { title: "Git の記事", slug: "git-post", description: "x", date: today, category: "seo", tags: [] }));
    const c6 = fake.state.calls;
    const r6 = await run();
    assert.equal(r6.status, "skipped");
    assert.equal(fake.state.calls, c6);
    assert.equal((await store().todaysPost(today))?.source, "local");
    fs.rmSync(gitToday);
    ok("content/blog にその日の記事があれば何もしない（GitHub の方式と二重にしない）");

    // 7. Blob の記事のテーマも選ばない（前の日の Blob の記事）
    const next = await run();
    assert.equal(next.status, "published");
    // 今日の記事を「前の日の Blob の記事」に置き換える（中身はそのまま）
    const body7 = ops.files.get(`${POSTS_PREFIX}${today}/${next.slug}.md`)?.body;
    assert.ok(body7, "公開した記事を読める");
    clearToday();
    await ops.create(`${POSTS_PREFIX}2026-01-05/${next.slug}.md`, body7, "text/markdown");
    const r7 = await run();
    assert.equal(r7.status, "published");
    assert.notEqual(r7.slug, next.slug, "Blob の記事で使ったテーマを選ばない");
    assert.equal(todays().length, 1, "前の日の Blob の記事は「今日の記事」に数えない");
    ok(`Blob の記事のテーマは選ばない（${next.slug} の次は ${r7.slug}）`);

    // 8. content/blog を読めないときは書かない
    clearToday();
    const empty = fs.mkdtempSync(path.join(os.tmpdir(), "cypress-empty-"));
    const r8 = await runDailyPost({ store: new BlobStore(ops, empty, empty), client: fake.client, log: () => {} });
    assert.equal(r8.status, "failed");
    assert.match(r8.reason ?? "", /content\/blog/);
    assert.equal(todays().length, 0);
    assert.deepEqual(locks(), []);
    fs.rmSync(empty, { recursive: true, force: true });
    ok("content/blog を読めないときは書かない（重複記事を作らない）");

    // 9. GitHub の方式（FileStore）
    const fileRun = await runDailyPost({ store: new FileStore(dir, archive), client: fake.client, log: () => {} });
    assert.equal(fileRun.status, "published");
    const written = path.join(dir, `${today}-${fileRun.slug}.md`);
    assert.ok(fs.existsSync(written), "content/blog/<日付>-<slug>.md");
    assert.deepEqual(Object.keys(matter(fs.readFileSync(written, "utf8")).data), ["title", "slug", "description", "date", "category", "tags"]);
    const again = await runDailyPost({ store: new FileStore(dir, archive), client: fake.client, log: () => {} });
    assert.equal(again.status, "skipped", "同じ日の2回目は書かない");
    ok(`GitHub の方式は content/blog に同じ形で書く（${path.basename(written)}）`);

    // 実行の記録の名前
    assert.deepEqual(parseRunPath(runPath(today, "100012", "main", "published", "gbp-video")), { date: today, time: "100012", slot: "main", status: "published", topicId: "gbp-video" });
    assert.equal(runPath(today, "150001", "backup", "skipped"), `blog/runs/${today}/150001-backup-skipped.json`);
    assert.deepEqual(parseRunPath(runPath(today, "150001", "backup", "skipped")), { date: today, time: "150001", slot: "backup", status: "skipped", topicId: undefined });
    assert.equal(parseRunPath(`blog/posts/${today}/x.md`), null);
    ok("実行の記録の名前（blog/runs/<日付>/<時刻>-<回>-<結果>[-<slug>].json）");
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
  console.log(results.join("\n"));
  console.log(`\n${results.length} 件の試験に合格しました。`);
}

main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
