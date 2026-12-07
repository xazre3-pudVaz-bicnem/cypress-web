/**
 * 【2026-12-07 から予備】毎日1記事を自動生成して content/blog/ に保存するスクリプト（GitHub の方式）。
 *
 * 本番は Vercel Cron（app/api/cron/daily-post）が書いて Vercel Blob に保存する（GitHub のアカウントの制限で
 * Actions と Vercel への push の通知が止まったため。依頼者の方針）。これは .github/workflows/daily-blog.yml を
 * legacy=yes で手で動かしたときだけ使う（Vercel Cron を止めたときだけ。2つを同時に動かさない）。
 * 処理の中身は Vercel Cron と同じ（lib/daily-post.ts）。その日の記事が content/blog にあれば何もしない。
 * Vercel Blob の記事は見ないので、動かす前に Blob の記事を content/blog に移しておく（docs/BLOG_AUTOMATION.md）。
 *
 * 実行方法:
 *   ANTHROPIC_API_KEY=xxx npx tsx scripts/generate-daily-post.ts
 */

import { runDailyPost } from "../lib/daily-post";
import { FileStore } from "../lib/daily-post-store";

runDailyPost({ store: new FileStore() }).then((result) => {
  if (result.status === "failed") process.exit(1);
});
