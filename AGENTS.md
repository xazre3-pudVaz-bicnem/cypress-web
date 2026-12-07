<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## 自動投稿（毎日のブログ記事。2026-12-07 から Vercel の中で完結：依頼者の方針。GitHub のアカウントの制限で Actions と push の通知が止まったため）
- **Vercel Cron（vercel.json の crons：テーマの補充 07:15・毎朝 10:00・予備 15:00 日本時間）→ `app/api/cron/daily-post` → テーマを選ぶ・書く（`lib/daily-post.ts`）→ Vercel Blob（非公開のストア cypress-web-blog）に置く → ISR で描き直す**。GitHub への push も再デプロイも要らない
- **テーマは尽きない**（2026-12-07 夜から）：用意したテーマ（`lib/daily-post.ts` の TOPICS）が先、使い切ったら Claude が考えて機械の検査と「既存のページと検索意図が同じでないか」の Claude の確認を通ったテーマ（Blob の `blog/state/topics-auto.json` の reviewedAt があり retired でないもの。古いものから）。毎朝 07:15 の `?slot=topics` の回が、未使用 30 件未満なら補充する（Claude 2 回＝案を出す・重なりを確かめる。30 件以上なら呼ばない）。記事の回でテーマが1つも無ければ、その場で1回だけ補充。仕組み・検査（重なり・事実・禁止の語・固定ページの検索語）は `lib/daily-post-topics.ts`
- **季節の見張り**（2026-12-08 から。`lib/season-guard.ts`）：題名とタグの季節の語（梅雨・夏の日差し・花粉・紅葉・台風など）で、季節に合わない題材を出さない。①選ぶとき：季節の 14 日前より前の題材は飛ばす（外さない・失敗にしない・順番も変えない。季節が来たら選ばれる。実行の記録に seasonDeferred と題名）。②数えるとき：補充の判断の「未使用」は、今日選べるものだけ。③テーマ案のプロンプトに、記事になる月の範囲の一文（`seasonPromptLine`）。④案の検査：記事になる頃（今日選べる未使用の数だけ先から 45 日）に合わない季節の案は「季節が合わない（…）」で落とす。地名・店名などの誤検出は `extraNeutral`（`lib/season-guard.ts`）に足す。春夏秋冬雪桜の 1 字は、漢字の熟語の中では数えない。試験：`npx tsx scripts/test-season-guard.ts`。
- **下書きにしない**：本文の検査（stop_reason が end_turn か＝途中で切れていない・断られていない、1,500 文字以上、見出し 2 個以上）を通った記事はそのまま公開。落ちた記事は公開も下書きもせず、同じ回で別のテーマで書き直す（最大 3 テーマ。落ちた本文と理由は `blog/runs/` の記録にだけ）。検査をゆるめない
- サイトは content/blog（12/5 までの記事）と Blob の記事を合わせて出す（`lib/blog.ts`。同じ slug は content/blog を優先）。記事を一覧・リンクする所は `lib/blog.ts` の関数だけを使う
- GitHub Actions の方式（`.github/workflows/daily-blog.yml`）は schedule を外した（入力 legacy=yes のときだけ動く）。**2つの方式を同時に動かさない**
- 手で動かす：`vercel crons run /api/cron/daily-post`。記録：Vercel → Storage → cypress-web-blog → Browse の `blog/runs/`。止める：vercel.json の crons を消して公開し直す
- 本番への公開は、GitHub → Vercel の自動の公開が止まっているあいだは `vercel deploy --prod`（cypress-web にリンクした、Git のコミットだけを取り出したフォルダから。.env.local などを送らない）
- **モデル**（2026-12-07 夜から。依頼者「費用が無駄にかさんでるサイトは安く抑えれるようにして　なるべくクオリティを落とさずに」）：本文・説明文と重なりの確認は claude-sonnet-5-5（12/7 までの claude-sonnet-4-6 と同じく考える段階なし＝`thinking: {type: "between_tools"}`・effort high）、テーマ案は claude-haiku-5-5（adaptive・effort high・ストリーミング・max_tokens 64,000）。`lib/daily-post-claude.ts`。max_tokens は 12/7 の 1.3 倍以上（16,000 を超えたらストリーミング）。新しいモデルへの要求が 400 invalid_request_error／404 not_found_error で断られたら、その段だけ 12/7 のモデルと形で1回やり直し、記録に `modelFallback`。temperature・top_p・top_k・budget_tokens・prefill・`thinking: {type: "disabled"}`（5.5 では 400）を送らない。プロンプトのキャッシュは使わない（同じ前置きを2回送らない・system が 1,024 トークン未満）。費用は記録の `costUsd`（目安：記事 1 本 約 0.06 ドル・テーマの補充 1 回 約 0.17 ドル）
- 仕組み・設定・試験（`npx tsx scripts/test-daily-post-blob.ts`・`npx tsx scripts/test-daily-post-topics.ts`・`npx tsx scripts/test-daily-post-models.ts`）は docs/BLOG_AUTOMATION.md
