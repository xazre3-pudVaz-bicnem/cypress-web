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
      5. Claude（claude-sonnet-5-5。考える段階なし・effort high・max_tokens 21,000・ストリーミング。下の「モデルと費用」）に本文を
         書かせる → 本文の検査（落ちたら公開も下書きもせず、別のテーマで書き直す。最大 3 テーマ）→ 説明文（meta description）を
         書かせる（失敗したら本文の最初の段落）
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
  Claude を **2 回**呼ぶ：① テーマ案を 16 個出させ（claude-haiku-5-5）、機械の検査（下）を通ったものだけ残す →
  ② 通った案と確認待ちのテーマを、既存のページ（ブログの記事・これから書くテーマ・コラム・固定ページ）と照らし合わせ（claude-sonnet-5-5）、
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
  固定ページが受け持つ検索語（`lib/data/industryGuides`・`meoGuides`・`areaGuides`・`serviceGuides` の `keywords` と、`seoKeywordMap.ts`・`priorityPages.ts`・`seoPriorityPages.ts`）、最近 14 日に記事が検査で落ちたテーマ、今日の日付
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
- 費用の目安：①② それぞれ 約 2.5〜3 万トークンの入力（既存の題名の一覧）＋数千トークンの出力。12/7 の Sonnet 4.6 の実測は
  ① だけで 0.12 ドル・①② で 0.28 ドル → 12/7 夜から（① Haiku 5.5・② Sonnet 5.5）約 0.17 ドル（下の「モデルと費用」）。
  1日1本なら、30 件に届いたあとの補充は 10 日前後に1回
- 使いたくないテーマは、一覧（Storage → cypress-web-blog → `blog/state/topics-auto.json`）から手で消してよい。記事になったテーマは、
  記事の slug で「使用済み」と分かる（一覧から消さなくてよい）

## 本文の検査と書き直し（2026-12-07 から）

- 本文は max_tokens 21,000 で書かせる（12/7 の昼まで 4,096 で、いちばん長い記事 3,912 文字が上限に近かった → 16,000 →
  12/7 夜に 5.5 の世代へ替えたとき 1.3 倍以上に）。16,000 を超えるのでストリーミングで受け取る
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

モデルは `lib/daily-post-claude.ts`、テーマの一覧は `lib/daily-post.ts` に書いてある（環境変数では変えない）。鍵の値はチャットに貼らない。

## モデルと費用（2026-12-07 夜から。`lib/daily-post-claude.ts`）

依頼者「費用が無駄にかさんでるサイトは安く抑えれるようにして　なるべくクオリティを落とさずに」（2026-12-07）で、役割ごとにモデルを替えた。
書く・確かめるところは同じ格（Sonnet）の新しい世代、考えるだけのテーマ案は Haiku にした。プロンプト・検査・回数は 12/7 のまま。

| 役割 | 12/7 まで | 12/7 夜から |
| --- | --- | --- |
| 本文・説明文（書く） | claude-sonnet-4-6（thinking なし・effort の指定なし＝high） | claude-sonnet-5-5（考える段階なし＝`thinking: {type: "between_tools"}`・effort high） |
| 既存のページとの重なりの確認 | claude-sonnet-4-6（同上） | claude-sonnet-5-5（同じ形。確認の基準・プロンプトは 12/7 のまま） |
| テーマ案 | claude-sonnet-4-6（同上） | claude-haiku-5-5（adaptive thinking・effort high・ストリーミング・max_tokens 64,000） |

- 5.5 の世代は同じ文を約 3 割多いトークンで数えるので、max_tokens は 12/7 の 1.3 倍以上にした：本文 21,000（12/7 は 16,000）・
  重なりの確認 21,000（16,000）・説明文 16,000（512）。16,000 を超える要求（本文・確認・テーマ案）はストリーミングで受け取る
- 答えは content の type で text の塊だけを読む（先頭に thinking の塊が来ることがある）。end_turn 以外は失敗：本文の max_tokens・
  refusal は公開も下書きもせず別のテーマで書き直す（断りの区分 `stop_details.category` も記録）／説明文は本文の最初の段落を使う／
  テーマ案が上限で切れたら案の数を 8 個にして1回だけ頼み直す
- **安全網**：新しいモデルへの要求が 400 invalid_request_error か 404 not_found_error で断られたら、その段だけ 12/7 のモデル
  （claude-sonnet-4-6）と 12/7 の要求の形で1回だけやり直し、実行の記録に `modelFallback`（step・from・to・status・message）を残す。
  429・5xx・時間切れ・断り・検査の不合格ではやり直さない。記録に modelFallback が出たら、モデル名か要求の形を確かめる
- 1回の呼び出しの上限は残り時間から決める（本文・説明文・確認は 180 秒まで、テーマ案は 300 秒まで。ストリーミングでも signal で止める）
- プロンプトのキャッシュは使わない：1回の実行で同じ前置きを2回以上送ることがふだんは無い（本文・説明文・テーマ案・確認はそれぞれ1回で、
  中身が違う）うえ、本文の system は 1,024 トークン（キャッシュできる最小の長さ）に届かない
- 実行の記録に、呼び出しごとのモデル・止まり方・トークン・費用の目安（`apiCalls`）と合計（`usage`・`costUsd`）を残す。
  記事の回の `model` は実際に本文を書いたモデル
- 費用の目安（料金は 100 万トークンあたり Sonnet 4.6 $3／$15・Sonnet 5.5 $2／$10・Haiku 5.5 $0.10／$0.50）：

| | 12/7 まで | 12/7 夜から | もと |
| --- | --- | --- | --- |
| 記事 1 本（本文＋説明文） | 約 0.068 ドル | 約 0.059 ドル | 12/7 までは記事のトークンを記録していないので見積もり（本文 約 3,000 文字＝入力 約 1,000＋出力 約 3,500 トークン、説明文 入力 約 3,700＋出力 約 100）。5.5 は同じ文を約 1.3 倍で数える |
| テーマの補充 1 回（案＋確認） | 0.28 ドル（実測） | 約 0.17 ドル（案 約 0.02・確認 約 0.14） | 12/7 の実測（案 24,568＋3,063 トークン・案と確認で 55,947＋7,780）×1.3。案は考える段階を含めて出力 4 万トークンまでと見積もる（同じ Haiku 5.5 の別のサイトの実測：出力 36,425 トークンの大半が考える段階） |
| 1 か月（記事 30 本＋補充 3 回） | 約 2.9 ドル | 約 2.3 ドル | 書き直し（検査に落ちた回）の分は含まない |

実際の費用は `blog/runs/` の記録の `costUsd` で確かめる（記事の回・テーマの補充の回とも）。

## 季節の見張り

**季節の見張り**（2026-12-08 から。`lib/season-guard.ts`）：題名とタグの季節の語（梅雨・夏の日差し・花粉・紅葉・台風など）で、季節に合わない題材を出さない。①選ぶとき：季節の 14 日前より前の題材は飛ばす（外さない・失敗にしない・順番も変えない。季節が来たら選ばれる。実行の記録に seasonDeferred と題名）。②数えるとき：補充の判断の「未使用」は、今日選べるものだけ。③テーマ案のプロンプトに、記事になる月の範囲の一文（`seasonPromptLine`）。④案の検査：記事になる頃（今日選べる未使用の数だけ先から 45 日）に合わない季節の案は「季節が合わない（…）」で落とす。地名・店名などの誤検出は `extraNeutral`（`lib/season-guard.ts`）に足す。春夏秋冬雪桜の 1 字は、漢字の熟語の中では数えない。試験：`npx tsx scripts/test-season-guard.ts`。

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

`npx tsx scripts/test-daily-post-models.ts`（2026-12-07 夜から）：段ごとの要求の形（モデル・thinking・effort・max_tokens・ストリーミングか・
temperature などの禁止の項目が無い・プロンプトが 12/7 と同じ・時間の上限）、先頭が thinking の塊の答え、max_tokens・refusal で何も公開しない、
テーマ案の頼み直し、安全網（400・404 だけ 12/7 の形で1回・429・5xx・断りではやり直さない・modelFallback の記録）、費用の目安を確かめる。
