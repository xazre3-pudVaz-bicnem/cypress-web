import { timingSafeEqual } from "node:crypto";
import { revalidatePath, revalidateTag } from "next/cache";
import { after } from "next/server";
import sitemap from "@/app/sitemap";
import { BLOB_TAG, isBlobConfigured, jstTime, runPath, vercelBlobOps } from "@/lib/blog-blob";
import { MODEL, SITE, runDailyPost, todayStr, type RunResult } from "@/lib/daily-post";
import { REVIEW_MODEL, TOPICS_MODEL, emptyUsage } from "@/lib/daily-post-claude";
import { BlobStore } from "@/lib/daily-post-store";
import { MIN_UNUSED_TOPICS, runTopicsSlot, type TopicsRunResult } from "@/lib/daily-post-topics";
import { verifyPublishedPage, type PageCheck } from "@/lib/daily-post-verify";
import { pingIndexNow } from "@/lib/indexnow";
import { warmPages } from "@/lib/warm-pages";

/**
 * 毎日1本のブログ記事の自動投稿（Vercel Cron：vercel.json の crons）。**2026-12-07 から本番**
 * （GitHub のアカウントの制限で Actions と Vercel への push の通知が止まったため、Vercel の中で完結させる。依頼者の方針）。
 *
 *   毎朝 07:15（日本時間）GET /api/cron/daily-post?slot=topics … テーマの補充（lib/daily-post-topics.ts）。未使用のテーマが 30 件を
 *                                                                切っていれば Claude に考えさせて足す。30 件以上なら Claude を呼ばない
 *   毎朝 10:00            GET /api/cron/daily-post             … テーマを選ぶ → 書く → 本文の検査 → 説明文 → Vercel Blob に保存 → サイトを描き直す（ISR）
 *                                                                検査に落ちた記事は公開も下書きもせず、別のテーマで書き直す（最大 3 テーマ）
 *   予備 15:00            GET /api/cron/daily-post?slot=backup … その日の記事が無ければ書く（朝に落ちたテーマは使わない）。
 *                                                                あれば本番のページで公開を確かめる（ずれていれば描き直しをもう一度指示する）
 * 中身は 12/5 まで GitHub Actions が動かしていた scripts/generate-daily-post.ts と同じ（lib/daily-post.ts）。
 *
 * 認証：Authorization: Bearer CRON_SECRET（Vercel Cron が自動で付ける）。手で動かすとき：`vercel crons run /api/cron/daily-post`
 * 失敗しても Vercel は再試行しない → 予備の回。関数の上限：チームは Pro（Fluid compute）＝ 800 秒。Claude の呼び出しは 560 秒までに収める。
 * 毎回の結果は Vercel Blob の blog/runs/<日付>/<時刻>-<回>-<結果>[-<slug>].json に残す（検査に落ちた記事の本文も、ここにだけ残す）。
 * ログは Vercel の Logs で "blog.daily"・"blog.topics"・"site.warm"・"indexnow" を検索。
 */
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 800;

/** Claude の呼び出しを始めてよい時間（関数の上限 800 秒から、保存・記録・余裕の分を引く） */
const BUDGET_MS = 560_000;

function authorized(req: Request): boolean {
  const secret = process.env.CRON_SECRET;
  if (!secret) return false;
  const got = Buffer.from(req.headers.get("authorization") ?? "");
  const want = Buffer.from(`Bearer ${secret}`);
  return got.length === want.length && timingSafeEqual(got, want);
}

/**
 * サイトを描き直す（応答を返したあとに効く）。記事の一覧のキャッシュ（BLOB_TAG）と、全ページ。
 * 「/」の layout は全ページに付くので、トップ・ブログの一覧・カテゴリ・記事がまとめて描き直される（どれも revalidate = 3600）。
 * 記事の一覧を出す llms.txt（route handler・ISR）は、経路でも、その layout でも描き直す（タグの「/」の付き方の食い違いに備える）。
 * sitemap.xml は revalidatePath では描き直せない（Vercel のビルドでただの静的ファイルになる）→ app/sitemap.ts は要求ごとに作り、
 * 中身を BLOB_TAG のキャッシュに置く。上の revalidateTag(BLOB_TAG) で新しい記事が載る
 */
function refreshSite(published?: string) {
  revalidateTag(BLOB_TAG, { expire: 0 });
  revalidatePath("/", "layout");
  revalidatePath("/llms.txt", "layout");
  revalidatePath("/llms.txt");
  warmSite(published);
}

/**
 * 描き直したページを、応答を返したあとに1度ずつ開いておく（その日に最初に開いた方を、描き直しで待たせない。lib/warm-pages.ts）。
 * 開くのはサイトマップに載せているページだけ。優先度の高いページから。本番の実行だけ。結果はログの "site.warm"。
 * 記事を公開した回は、そのあとで、記事と一覧の URL を Bing などに知らせる（lib/indexnow.ts。結果はログの "indexnow"）
 */
function warmSite(published?: string) {
  if (process.env.VERCEL_ENV !== "production") return;
  after(async () => {
    try {
      const entries = [...(await sitemap())].sort((a, b) => (b.priority ?? 0) - (a.priority ?? 0));
      const r = await warmPages(SITE.url, entries.map((e) => new URL(e.url).pathname));
      console.log(JSON.stringify({ evt: "site.warm", ...r }));
    } catch (e) {
      console.warn("[blog] 描き直したページを先に開いておけませんでした", e);
    }
    if (published) console.log(JSON.stringify({ evt: "indexnow", ...(await pingIndexNow(SITE.url, [`/blog/${published}`, "/blog"])) }));
  });
}

/** 実行の記録を Blob に残す（失敗しても本体は止めない）。検査に落ちた記事の本文も残す */
async function recordRun(slot: string, result: RunResult, check?: PageCheck) {
  if (!isBlobConfigured()) return;
  const now = new Date();
  const body = { at: now.toISOString(), slot, ...result, check };
  await vercelBlobOps()
    .create(runPath(todayStr(now), jstTime(now), slot, result.status, result.slug), JSON.stringify(body, null, 2), "application/json")
    .catch((e) => console.warn("[blog] 実行の記録を残せませんでした", e));
}

/** ログと応答に出す形（検査に落ちた記事の本文は除く。本文は Blob の実行の記録にだけ残す） */
function summary(result: RunResult) {
  if (!result.failedAttempts) return result;
  return { ...result, failedAttempts: result.failedAttempts.map(({ article, ...rest }) => ({ ...rest, articleChars: article.length })) };
}

/** テーマの補充の回（?slot=topics） */
async function topicsSlot(started: number) {
  let result: TopicsRunResult;
  if (!isBlobConfigured()) {
    result = {
      status: "failed",
      reason: "BLOB_READ_WRITE_TOKEN が設定されていません（テーマの一覧の置き場所が無い）",
      trigger: "cron",
      date: todayStr(),
      threshold: MIN_UNUSED_TOPICS,
      unusedBefore: 0,
      unusedAfter: 0,
      calls: 0,
      added: [],
      rejected: [],
      approved: [],
      retired: [],
      pendingAfter: 0,
      model: TOPICS_MODEL,
      reviewModel: REVIEW_MODEL,
      usage: emptyUsage(),
      costUsd: 0,
      apiCalls: [],
      seconds: 0,
    };
  } else {
    result = await runTopicsSlot({ store: new BlobStore(), deadline: started + BUDGET_MS });
  }
  console.log(JSON.stringify({ evt: "blog.topics", slot: "topics", ...result }));
  return Response.json({ ok: result.status !== "failed", slot: "topics", ...result }, { status: result.status === "failed" ? 500 : 200 });
}

export async function GET(req: Request) {
  if (!authorized(req)) return Response.json({ ok: false, error: "unauthorized" }, { status: 401 });
  const started = Date.now();
  const url = new URL(req.url);
  const slotParam = url.searchParams.get("slot");
  if (slotParam === "topics") return topicsSlot(started);
  const slot = slotParam === "backup" ? "backup" : "main";

  let result: RunResult;
  let check: PageCheck | undefined;
  if (!isBlobConfigured()) {
    result = { status: "failed", reason: "BLOB_READ_WRITE_TOKEN が設定されていません（記事の置き場所が無い）", date: todayStr(), model: MODEL, durationMs: 0 };
  } else {
    result = await runDailyPost({ store: new BlobStore(), deadline: started + BUDGET_MS });
    if (result.status === "published") {
      refreshSite(result.slug);
    } else if (result.status === "skipped") {
      // その日の記事がある回：本番のページで公開を確かめる。出ていなければ、描き直しをもう一度指示する
      const today = await new BlobStore().todaysPost(result.date).catch(() => null);
      if (today?.title) {
        check = await verifyPublishedPage(SITE.url, today.slug, today.title);
        if (!check.ok) {
          refreshSite();
          console.error(JSON.stringify({ evt: "blog.verify", ...check }));
        }
      }
    }
  }
  await recordRun(slot, result, check);
  console.log(JSON.stringify({ evt: "blog.daily", slot, ...summary(result), check }));

  return Response.json(
    { ok: result.status !== "failed" && (check?.ok ?? true), slot, ...summary(result), check },
    { status: result.status === "failed" ? 500 : 200 },
  );
}
