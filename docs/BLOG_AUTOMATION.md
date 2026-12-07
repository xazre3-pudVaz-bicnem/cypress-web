# 毎日のブログ記事の自動投稿

Web マーケティングのブログ記事（/blog）を、1日1本書いてサイトに出す仕組み。
**2026-12-07 から、Vercel の中で完結する**：Vercel Cron が毎朝 `/api/cron/daily-post` を呼び、記事を書いて
**Vercel Blob**（非公開のストア `cypress-web-blog`・東京 hnd1）に置き、サイトは ISR で描き直す。
GitHub への push も再デプロイも要らない（依頼者の方針。12/5 夕方から GitHub のアカウントの制限で Actions と Vercel への push の通知が止まったため）。

書く中身（テーマの選び方・プロンプト・モデル・説明文）は、12/5 まで GitHub Actions で動いていた `scripts/generate-daily-post.ts` と同じ
（処理を `lib/daily-post.ts` に移し、GitHub の方式と Vercel Cron の両方から使う）。12/5 までの方針どおり、書いた記事はそのまま公開する（下書きにしない）。

## 流れ

```text
Vercel Cron（vercel.json の crons。本番のデプロイだけで動く。チームは Pro＝指定の分に動く）
  毎朝 10:00（日本時間。UTC 1:00）  /api/cron/daily-post
  予備 15:00（日本時間。UTC 6:00）  /api/cron/daily-post?slot=backup（同じ path を2つ書くと1つしか登録されないので、クエリで分ける）
  → app/api/cron/daily-post/route.ts（Authorization: Bearer CRON_SECRET を確かめる。maxDuration 800 秒）
  → lib/daily-post.ts の runDailyPost（保存先は lib/daily-post-store.ts の BlobStore）
      1. その日（日本時間）の記事が Vercel Blob（blog/posts/<日付>/）か content/blog（<日付>-….md）にあれば、何もしない
      2. その日の鍵 blog/locks/<日付>.json を「無いときだけ作る」（同時に2つ動かさない。Vercel Cron は同じ回を2回呼ぶことがある）
      3. 既存の記事（content/blog・content/blog-archive・Blob）を読む
      4. テーマを選ぶ：lib/daily-post.ts の TOPICS のうち、まだ記事に使っていない slug を、記事の少ないカテゴリから。
         使い切ったら Claude に新しいテーマを提案させる（既存のタイトルと近すぎる案は理由を伝えて出し直させる。最大4回）
      5. Claude（claude-sonnet-4-6）に本文を書かせる → 説明文（meta description）を書かせる（失敗したら本文の最初の段落）
      6. 前付けつきの Markdown（content/blog と同じ形）にして、blog/posts/<日付>/<slug>.md に置く（上書きしない）。
         保存の直前にもう一度その日の記事を探す。どの結果でも鍵を消す
  → 公開したら：revalidateTag("blob-posts")・revalidatePath("/", "layout")（応答を返したあとに効く）。
    トップの新着・ブログの一覧・カテゴリ・記事・sitemap.xml・llms.txt が、次に開かれたときに新しい記事を出す
  → 実行の記録：blog/runs/<日付>/<時刻>-<回>-<結果>[-<slug>].json（結果は published・skipped・failed。失敗の理由も）
  → 予備の回：その日の記事があれば、本番の https://www.cypress-all.co.jp/blog/<slug> が 200・転送なし・h1 が題名と同じかを確かめる
    （Cron が呼ぶデプロイの URL はチームの保護でログインの画面になるので、公開のドメインで）。出ていなければ描き直しをもう一度指示する
```

サイトの読み出し（`lib/blog.ts` の `getAllPosts` など）は、content/blog（12/5 までの記事）と Blob の記事を合わせる。
同じ slug は content/blog を優先する（Blob の記事を content/blog に移したときに二重にならない）。Blob の一覧は1時間キャッシュし、公開の合図ですぐ捨てる。
記事を出すページ（トップ・ブログの一覧・カテゴリ・記事・llms.txt）は `revalidate = 3600`（公開の合図が届かなくても1時間で新しい記事が出る）。
sitemap.xml だけは要求ごとに作る（`app/sitemap.ts` は force-dynamic。中身は BLOB_TAG のキャッシュに1時間・デプロイごとに別の鍵）。
Vercel のビルド（Next.js 16 のビルドアダプター）は、ビルドで作った /sitemap.xml をただの静的ファイルにするため、revalidate では新しくならない。
Blob が読めないときは例外にする（ISR は前のページを出しつづけ、ビルドは止まる＝「記事が消えた一覧」を配らない）。
記事のページ（/blog/[slug]）は、ビルドのあとに増えた slug もその場で描く（dynamicParams の既定のまま）。

content/blog は、公開のあとに描き直す関数と自動投稿の関数に同梱している（`next.config.ts` の `outputFileTracingIncludes`）。
同梱が外れると一覧から content/blog の記事が消え、自動投稿はテーマの重複を見られない → 自動投稿は content/blog を読めなければ書かずに失敗にする。

## 設定（Vercel のプロジェクト cypress-web の環境変数。Production）

| 名前 | 内容 |
| --- | --- |
| `ANTHROPIC_API_KEY` | **必須**。このプロジェクトの環境変数（Sensitive。チャットボットと同じ） |
| `CRON_SECRET` | **必須**。Vercel Cron が `Authorization: Bearer` で送る値（Sensitive）。無いと 401 で何もしない |
| `BLOB_READ_WRITE_TOKEN` | **必須**。Blob のストア `cypress-web-blog` をつないだときに Vercel が入れた（2026-12-07） |

モデル（`claude-sonnet-4-6`）・テーマの一覧は `lib/daily-post.ts` に書いてある（環境変数では変えない）。
effort は指定していない（Sonnet 4.6 の既定＝high）。鍵の値はチャットに貼らない。

## 手で動かす・記録を見る・止める

- 手で動かす（本番の Cron をその場で1回）：プロジェクト cypress-web につないだフォルダで
  `vercel crons run /api/cron/daily-post`（Git Bash では前に `MSYS_NO_PATHCONV=1`）。その日の記事がすでにあれば、公開の確認だけをする
- 記録：Vercel のダッシュボード → Storage → `cypress-web-blog` → Browse の `blog/runs/<日付>/`（公開した記事は `blog/posts/<日付>/`）。
  ログは Vercel の Logs で `blog.daily` を検索
- 止める：`vercel.json` の `crons` を消して公開し直す（または Vercel のダッシュボード → Settings → Cron Jobs で無効にする）

## Blob の記事を Git に移すとき（GitHub が直ったら・任意）

`blog/posts/<日付>/<slug>.md` を、中身はそのまま `content/blog/<日付>-<slug>.md` として置いてコミットする。
移したあとは Blob の側を消してよい（残しても content/blog が優先され、二重にはならない）。

## 予備：GitHub の方式（使っていない）

`.github/workflows/daily-blog.yml` は 2026-12-07 に schedule を外した。手で動かすときは入力の `legacy` に `yes` と入れたときだけ、
`scripts/generate-daily-post.ts` が content/blog に書いて main へ push する（中身は同じ `lib/daily-post.ts`。保存先が `FileStore`）。
Vercel Cron と同時に動かさない。このスクリプトは Blob の記事を見ないので、動かす前に Blob の記事を content/blog に移しておく。

## 試験

`npx tsx scripts/test-daily-post-blob.ts`：偽の Claude とメモリーの中の Blob で、公開・同じ日の2回目・同時に2つ・鍵の引き継ぎ・API の失敗・
content/blog の記事との二重投稿の防止・テーマの重複の防止・content/blog を読めないとき・GitHub の方式の保存を確かめる（外部に何も送らない）。
