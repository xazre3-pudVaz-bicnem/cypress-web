# 毎日のブログ記事の自動投稿

Web マーケティングのブログ記事（/blog）を、1日1本書いてサイトに出す仕組み。
**2026-12-07 から、Vercel の中で完結する**：Vercel Cron が毎朝 `/api/cron/daily-post` を呼び、記事を書いて
**Vercel Blob**（非公開のストア `cypress-web-blog`・東京 hnd1）に置き、サイトは ISR で描き直す。
GitHub への push も再デプロイも要らない（依頼者の方針。12/5 夕方から GitHub のアカウントの制限で Actions と Vercel への push の通知が止まったため）。

書く中身（テーマの選び方・プロンプト・モデル・説明文）は、12/5 まで GitHub Actions で動いていた `scripts/generate-daily-post.ts` と同じ
（処理を `lib/daily-post.ts` に移し、GitHub の方式と Vercel Cron の両方から使う）。12/5 までの方針どおり、書いた記事はそのまま公開する（下書きにしない）。

2026-12-07 夜から（依頼者「補充しなくても全てのページ完全自動で投稿されるようにして」「下書きせずにそのまま反映させて」）：
- **テーマは尽きない**：用意したテーマ（`lib/daily-post.ts` の `TOPICS`）を使い切ったら、Claude が考えて機械の検査を通ったテーマ
  （Vercel Blob の `blog/state/topics-auto.json`）を使う。毎朝の `?slot=topics` の回が、未使用が 30 件を切ったら補充する（下の「テーマの補充」）
- **人の確認を待たない**：本文の検査を通った記事はそのまま公開する。検査に落ちた記事（途中で切れた・断られた・短すぎる など）は
  公開も下書きもせず、同じ回の中で別のテーマで書き直す（下の「本文の検査と書き直し」）

## 流れ

```text
Vercel Cron（vercel.json の crons。本番のデプロイだけで動く。チームは Pro＝指定の分に動く）
  毎朝 07:15（日本時間。UTC 22:15） /api/cron/daily-post?slot=topics（テーマの補充。記事は書かない。下の「テーマの補充」）
  毎朝 10:00（日本時間。UTC 1:00）  /api/cron/daily-post
  予備 15:00（日本時間。UTC 6:00）  /api/cron/daily-post?slot=backup（同じ path を2つ書くと1つしか登録されないので、クエリで分ける）
  → app/api/cron/daily-post/route.ts（Authorization: Bearer CRON_SECRET を確かめる。maxDuration 800 秒）
  → lib/daily-post.ts の runDailyPost（保存先は lib/daily-post-store.ts の BlobStore）
      1. その日（日本時間）の記事が Vercel Blob（blog/posts/<日付>/）か content/blog（<日付>-….md）にあれば、何もしない
      2. その日の鍵 blog/locks/<日付>.json を「無いときだけ作る」（同時に2つ動かさない。Vercel Cron は同じ回を2回呼ぶことがある）
      3. 既存の記事（content/blog・content/blog-archive・Blob）を読む
      4. テーマを選ぶ：lib/daily-post.ts の TOPICS のうち、まだ記事に使っていない slug を、記事の少ないカテゴリから（12/5 までと同じ）。
         使い切ったら、Claude が考えたテーマ（blog/state/topics-auto.json）のうち、既存のページとの重なりの確認が済んだ未使用のものを、
         一覧に足した順（古いもの）から。
         それも無ければ、その場で1回だけ補充してから書く。その日に記事が検査で落ちたテーマは使わない
      5. Claude（claude-sonnet-4-6。max_tokens 16,000）に本文を書かせる → 本文の検査（落ちたら公開も下書きもせず、別のテーマで書き直す。
         最大 3 テーマ）→ 説明文（meta description）を書かせる（失敗したら本文の最初の段落）
      6. 前付けつきの Markdown（content/blog と同じ形）にして、blog/posts/<日付>/<slug>.md に置く（上書きしない）。
         保存の直前にもう一度その日の記事を探す。どの結果でも鍵を消す
  → 公開したら：revalidateTag("blob-posts")・revalidatePath("/", "layout")（応答を返したあとに効く）。
    トップの新着・ブログの一覧・カテゴリ・記事・sitemap.xml・llms.txt が、次に開かれたときに新しい記事を出す
  → 実行の記録：blog/runs/<日付>/<時刻>-<回>-<結果>[-<slug>].json（結果は published・skipped・failed。失敗の理由も。
    検査に落ちた記事は、本文と理由を failedAttempts に残す＝ここにだけ残る）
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

## テーマの補充（2026-12-07 から。`lib/daily-post-topics.ts`）

- **毎朝 07:15 の `/api/cron/daily-post?slot=topics`**：未使用のテーマ（用意したテーマ＋確認の済んだ Claude のテーマ）が **30 件未満**なら、
  Claude（記事と同じ claude-sonnet-4-6）を **2 回**呼ぶ：① テーマ案を 16 個出させ、機械の検査（下）を通ったものだけ残す →
  ② 通った案と確認待ちのテーマを、既存のページ（ブログの記事・これから書くテーマ・コラム・固定ページ）と照らし合わせ、
  **検索意図が同じもの**（言い換え・対象を絞っただけ・道具の呼び方を変えただけを含む。迷ったら同じ）を外す。
  ②を通ったテーマには reviewedAt が付き、**記事に使えるのはそれだけ**。同じだったテーマは retired（理由つきで一覧に残し、次の案で避けさせる）。
  30 件に届かなければ次の日の回がまた足す。30 件以上なら Claude を呼ばずに `skipped`（確認待ちのテーマは、次に補充する回がまとめて確かめる）
- **②を足した理由**：12/7 の最初の補充（機械の検査だけ）で足した 15 件に、文字は似ていないが既存の記事・コラムと同じ問いに答える案が
  混ざった（「ChatGPTで会議の議事録を要約する手順」と記事「AI議事録の導入手順…」、「canonicalタグの使い方」とコラム
  「canonicalタグの正しい使い方」など）。この 15 件は reviewedAt が無い＝確認待ちとして扱い、次の補充の回で確かめる
- ②が失敗したら、新しい案は確認待ちのまま一覧に足す（記事には使わない）。返事に無かったテーマも確認待ちのまま
- **記事の回の中**：用意したテーマも Claude のテーマも残っていなければ、その場で1回だけ補充（①＋②）してから書く（ふだんは毎朝の回で足りる）
- **一覧**：`{ "version": 1, "topics": [...] }`。項目は用意したテーマと同じ title・slug・category・tags に、source: "auto"・createdAt・
  keyword（狙う検索語）・searchIntent（検索意図）・factsUsed（拠り所にしたサイトの事実の id）・reviewedAt（②を通った時刻）・
  retired と retiredReason（②で既存と同じだったテーマ）。**足すか印を付けるだけで消さない**（並びも変えない・形の分からない項目もそのまま）。
  書き換えるあいだは鍵 `blog/locks/topics.json` を持つ（無いときだけ作る・15分より古い鍵は ETag が同じときだけ引き継ぐ・どの結果でも消す）。
  鍵を持ったまま一覧を読み直し、ほかの実行が先に足したテーマと重なる案は足さない。形の壊れた一覧は書き換えない（その回は failed）
- **案の材料**：サイトの事実（`lib/daily-post.ts` の `SITE_FACTS`。記事を書くプロンプトがすでに使っている会社・読者・エリア・カテゴリだけ）、
  既存の記事（content/blog・content/blog-archive・Blob）の題名と slug、用意したテーマ、Claude のテーマ、コラム（/column）の題名、
  固定ページが受け持つ検索語（`lib/data/seoKeywordMap.ts`・`priorityPages.ts`・`seoPriorityPages.ts`）、最近 14 日に記事が検査で落ちたテーマ、今日の日付
- **検査**（1つでも当たった案は足さない。理由は記録の rejected に残す）
  - 形：題名 20〜48 文字・slug は英小文字とハイフン・カテゴリはサイトの6つ・検索語・タグ 3〜5 個（先頭は検索語）・検索意図
  - factsUsed が `SITE_FACTS` の id であること
  - 禁止の語（題名・検索語・タグ）：数字／料金・費用・相場・無料など／キャンペーン・イベント・最新など時期の語／
    「必ず」「絶対」「No.1」「保証」「倍」など根拠のない表現／社名／地域名
  - 重なり：slug が既存の記事・用意したテーマ・Claude のテーマと同じ／題名が既存の記事・用意したテーマ・Claude のテーマ・コラム・
    同じ回のほかの案と近い／検索語が固定ページ・コラムの主キーワード・Claude のテーマの検索語と同じ（1つの検索意図には1つの URL）
  - 題名の近さは文字の 2-gram の Dice 係数で、**0.5 以上**は外す。2026-12-07 に既存のブログの題名（用意したテーマと記事、重複を除いて
    100 本）どうしで測った最大は **0.500**（「Googleビジネスプロフィールの完全最適化ガイド…」と「…写真投稿がMEO順位に与える影響」）
    → 決まり「最大＋0.05 と 0.5 の小さい方」で 0.5
- **記録**：`blog/runs/<日付>/<時刻>-topics-<added|skipped|failed>.json`（未使用の件数の前後・Claude を呼んだ回数・足した題名（added）・
  機械の検査で外した案と理由（rejected）・確認待ちから使えるようにしたテーマ（approved）・既存と同じで外したテーマと理由（retired）・
  確認待ちの残り（pendingAfter）・使ったトークンと費用の目安・秒数。trigger は cron＝毎朝の回／inline＝記事の回の中）。ログは `blog.topics`
- 費用の目安：①② それぞれ 約 2〜3 万トークンの入力（既存の題名の一覧）＋数千トークンの出力 ≒ 合わせて 0.2〜0.3 ドル。
  1日1本なら、30 件に届いたあとの補充は数日に1回
- 使いたくないテーマは、一覧（Storage → cypress-web-blog → `blog/state/topics-auto.json`）から手で消してよい。記事になったテーマは、
  記事の slug で「使用済み」と分かる（一覧から消さなくてよい）

## 本文の検査と書き直し（2026-12-07 から）

- 本文は max_tokens 16,000 で書かせる（12/7 まで 4,096。いちばん長い記事 3,912 文字が上限に近かった）。SDK は非ストリーミングで
  21,333 を超えると止めるので、その下
- 検査（`lib/daily-post.ts` の `checkArticle`）：stop_reason が end_turn 以外（**max_tokens＝上限で途中で切れた／refusal＝断られた** など）・
  空・1,500 文字未満・見出し（## ）が 2 個未満・全体をコードブロックか前付けで囲んだ → 公開も下書きもしない。
  12/7 までの 78 本は 2,429〜3,912 文字・見出し 4〜11 個で、どれにも当たらない
- 落ちたら、同じ回の中で別のテーマで書き直す（**最大 3 テーマ**）。2本目からは「経過時間＋いちばん長かった1本×1.3＋60 秒」が
  回の持ち時間（560 秒）に収まるときだけ始める。落ちた記事の本文と理由は、実行の記録の failedAttempts にだけ残す
- その日に落ちたテーマは、その日はもう使わない（予備の回は別のテーマで書く）。テーマを考えるときも、最近落ちたテーマを避ける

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
  `vercel crons run /api/cron/daily-post`（Git Bash では前に `MSYS_NO_PATHCONV=1`）。その日の記事がすでにあれば、公開の確認だけをする。
  テーマの補充は `vercel crons run "/api/cron/daily-post?slot=topics"`（未使用が 30 件以上なら Claude を呼ばない）
- 記録：Vercel のダッシュボード → Storage → `cypress-web-blog` → Browse の `blog/runs/<日付>/`（公開した記事は `blog/posts/<日付>/`）。
  ログは Vercel の Logs で `blog.daily`（記事）・`blog.topics`（テーマの補充）を検索。Claude が考えたテーマの一覧は `blog/state/topics-auto.json`
- 止める：`vercel.json` の `crons` を消して公開し直す（または Vercel のダッシュボード → Settings → Cron Jobs で無効にする）

## Blob の記事を Git に移すとき（GitHub が直ったら・任意）

`blog/posts/<日付>/<slug>.md` を、中身はそのまま `content/blog/<日付>-<slug>.md` として置いてコミットする。
移したあとは Blob の側を消してよい（残しても content/blog が優先され、二重にはならない）。

## 予備：GitHub の方式（使っていない）

`.github/workflows/daily-blog.yml` は 2026-12-07 に schedule を外した。手で動かすときは入力の `legacy` に `yes` と入れたときだけ、
`scripts/generate-daily-post.ts` が content/blog に書いて main へ push する（中身は同じ `lib/daily-post.ts`。保存先が `FileStore`）。
Vercel Cron と同時に動かさない。このスクリプトは Blob の記事を見ないので、動かす前に Blob の記事を content/blog に移しておく。
GitHub の方式は Claude のテーマを保存しない（Blob の一覧も読まない）：用意したテーマを使い切ったあとは、毎回その場で補充して（Claude 1 回）、その回だけ使う。

## 試験

`npx tsx scripts/test-daily-post-blob.ts`：偽の Claude とメモリーの中の Blob で、公開・同じ日の2回目・同時に2つ・鍵の引き継ぎ・API の失敗・
content/blog の記事との二重投稿の防止・テーマの重複の防止・content/blog を読めないとき・GitHub の方式の保存を確かめる（外部に何も送らない）。

`npx tsx scripts/test-daily-post-topics.ts`：本文の検査（途中で切れた max_tokens・断られた refusal を含む）、テーマ案の検査（重なり・無い事実・
形・禁止の語・固定ページの検索語）、未使用 30 件以上で Claude を呼ばない、補充と保存、用意したテーマが先・Claude のテーマは古いものから、
一覧を消さずに足す・壊れた一覧を書き換えない・鍵、テーマ生成の失敗、その場の補充、検査に落ちた記事の書き直し（最大 3 テーマ・その日に
落ちたテーマを使わない・残り時間）を確かめる。固定ページの検索語とコラムの題名は本物のデータ（lib/data）で比べる。偽の Claude は `scripts/daily-post-test-helpers.ts`。
