import { timingSafeEqual } from "node:crypto";
import { revalidatePath, revalidateTag } from "next/cache";
import { BLOB_TAG, isBlobConfigured, runPath, vercelBlobOps } from "@/lib/blog-blob";
import { MODEL, SITE, runDailyPost, todayStr, type RunResult } from "@/lib/daily-post";
import { BlobStore } from "@/lib/daily-post-store";
import { verifyPublishedPage, type PageCheck } from "@/lib/daily-post-verify";

/**
 * 毎日1本のブログ記事の自動投稿（Vercel Cron：vercel.json の crons）。**2026-12-07 から本番**
 * （GitHub のアカウントの制限で Actions と Vercel への push の通知が止まったため、Vercel の中で完結させる。依頼者の方針）。
 *
 *   毎朝 10:00（日本時間）GET /api/cron/daily-post             … テーマを選ぶ → 書く → 説明文 → Vercel Blob に保存 → サイトを描き直す（ISR）
 *   予備 15:00            GET /api/cron/daily-post?slot=backup … その日の記事が無ければ書く。あれば本番のページで公開を確かめる
 *                                                                （ずれていれば描き直しをもう一度指示する）
 * 中身は 12/5 まで GitHub Actions が動かしていた scripts/generate-daily-post.ts と同じ（lib/daily-post.ts）。
 *
 * 認証：Authorization: Bearer CRON_SECRET（Vercel Cron が自動で付ける）。手で動かすとき：`vercel crons run /api/cron/daily-post`
 * 失敗しても Vercel は再試行しない → 予備の回。関数の上限：チームは Pro（Fluid compute）＝ 800 秒。Claude の呼び出しは 560 秒までに収める。
 * 毎回の結果は Vercel Blob の blog/runs/<日付>/<時刻>-<回>-<結果>[-<slug>].json に残す。ログは Vercel の Logs で "blog.daily" を検索。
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
 * 「/」の layout は全ページに付くので、トップ・ブログの一覧・カテゴリ・記事がまとめて描き直される。
 * sitemap.xml は、ほかのサイト（チセレ・摩天楼）で revalidateTag と「/」の layout だけでは新しい記事が載らなかった（2026-12-07）
 * → 経路でも、その layout でも描き直す（Next.js 16 では片方だけだとタグの「/」の付き方が合わないことがある）。
 * 記事の一覧を出す llms.txt も同じにする。どれも revalidate = 3600 なので、届かなくても1時間で新しくなる
 */
function refreshSite() {
  revalidateTag(BLOB_TAG, { expire: 0 });
  revalidatePath("/", "layout");
  for (const p of ["/sitemap.xml", "/llms.txt"]) {
    revalidatePath(p, "layout");
    revalidatePath(p);
  }
}

/** 実行の記録を Blob に残す（失敗しても本体は止めない） */
async function recordRun(slot: string, result: RunResult, check?: PageCheck) {
  if (!isBlobConfigured()) return;
  const now = new Date();
  const time = new Date(now.getTime() + 9 * 3600 * 1000).toISOString().slice(11, 19).replaceAll(":", "");
  const body = { at: now.toISOString(), slot, ...result, check };
  await vercelBlobOps()
    .create(runPath(todayStr(now), time, slot, result.status, result.slug), JSON.stringify(body, null, 2), "application/json")
    .catch((e) => console.warn("[blog] 実行の記録を残せませんでした", e));
}

export async function GET(req: Request) {
  if (!authorized(req)) return Response.json({ ok: false, error: "unauthorized" }, { status: 401 });
  const started = Date.now();
  const url = new URL(req.url);
  const slot = url.searchParams.get("slot") === "backup" ? "backup" : "main";

  let result: RunResult;
  let check: PageCheck | undefined;
  if (!isBlobConfigured()) {
    result = { status: "failed", reason: "BLOB_READ_WRITE_TOKEN が設定されていません（記事の置き場所が無い）", date: todayStr(), model: MODEL, durationMs: 0 };
  } else {
    result = await runDailyPost({ store: new BlobStore(), deadline: started + BUDGET_MS });
    if (result.status === "published") {
      refreshSite();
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
  console.log(JSON.stringify({ evt: "blog.daily", slot, ...result, check }));

  return Response.json(
    { ok: result.status !== "failed" && (check?.ok ?? true), slot, ...result, check },
    { status: result.status === "failed" ? 500 : 200 },
  );
}
