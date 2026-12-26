/**
 * 用語集（/glossary）。見積書・打ち合わせで出てくる言葉を、意味と「聞くこと」に分けて説明する。
 * くわしい説明は link のページが受け持つ（ここは2文まで）。Googleの言葉は、公式の説明と同じ意味にする。
 */
export interface GlossaryTerm {
  /** ページの中の場所（/glossary#domain） */
  id: string;
  term: string;
  meaning: string;
  /** 打ち合わせで出たときに、相手に聞くこと */
  ask?: string;
  link?: { href: string; label: string };
}

export interface GlossaryGroup {
  id: string;
  en: string;
  title: string;
  intro: string;
  terms: GlossaryTerm[];
}

export const GLOSSARY_CHECKED_AT = "2026-12-27";

export const GLOSSARY_GROUPS: GlossaryGroup[] = [
  {
    id: "making",
    en: "Making",
    title: "見積書と、作るときの言葉",
    intro: "見積書に並ぶ言葉です。金額よりも先に、何が入っているかを聞くための一言を添えました。",
    terms: [
      { id: "domain", term: "ドメイン", meaning: "「example.co.jp」のような、ホームページの住所です。決まった時期に更新しないと、ホームページもメールも止まります。", ask: "名義は、うちの会社ですか。次の更新はいつですか。", link: { href: "/web-design/maintenance#lost", label: "名義の調べ方" } },
      { id: "server", term: "サーバー", meaning: "ホームページの文章や写真を置いておく場所です。会社のメールも、同じ場所にあることがあります。", ask: "会社のメールも、同じ契約ですか。" },
      { id: "ssl", term: "SSL（https）", meaning: "フォームに入れた内容などを、途中で読まれないようにするしくみです。住所が「https」で始まっていれば、入っています。", ask: "期限が来たら、自動で更新されますか。" },
      { id: "cms", term: "CMS（シーエムエス）", meaning: "文章や写真を、自分で直せる管理画面のことです。", ask: "料金と休みの日を、自分で直せますか。" },
      { id: "wordpress", term: "WordPress（ワードプレス）", meaning: "世界で広く使われている、無料のCMSです。本体と追加の機能を、新しい版に保つ手入れがいります。", ask: "公開したあとの更新は、だれがしますか。", link: { href: "/web-design/wordpress", label: "WordPressの手入れ" } },
      { id: "nextjs", term: "Next.js（ネクスト・ジェイエス）", meaning: "表示の速いホームページを作るための道具です。ページをあらかじめ作っておき、中身が変わったときだけ作り直すこと（ISR）もできます。", ask: "作った人のほかに、直せる会社はありますか。", link: { href: "/web-design/nextjs", label: "Next.jsの向き・不向き" } },
      { id: "template", term: "テンプレート", meaning: "見た目のひな形です。早く作れる代わりに、並べ方に決まりがあります。", ask: "どこまで変えられますか。同じ見た目の会社は、ほかにありますか。" },
      { id: "wireframe", term: "ワイヤーフレーム", meaning: "色や写真を付ける前の、ページの下書きです。どこに何を書くかを、先に決めるために作ります。", ask: "文章は、だれが書いて入れますか。" },
      { id: "coding", term: "コーディング", meaning: "決まったデザインを、画面に出る形に組み立てる作業です。", ask: "スマホの分も、入っていますか。" },
      { id: "responsive-design", term: "レスポンシブデザイン", meaning: "同じページが、スマホとパソコンで、それぞれ読みやすい形に並び変わる作り方です。", link: { href: "/seo/page-speed#mobile", label: "スマホの見え方の点検" } },
      { id: "lp", term: "LP（ランディングページ）", meaning: "1つの商品や、1つの申し込みのためだけに作る、1枚のページです。広告を押した人の行き先によく使います。", link: { href: "/web-design/landing-page", label: "書く順番と、最初の画面" } },
      { id: "direction", term: "ディレクション費", meaning: "打ち合わせ、日程、確認の取りまとめにかかる費用です。", ask: "打ち合わせは、何回分入っていますか。" },
      { id: "acceptance", term: "検収（けんしゅう）", meaning: "できあがった物が、頼んだとおりかを確かめて、受け取ることです。", ask: "何日以内に返事をするきまりですか。そのあとの直しは、別の費用ですか。" },
      { id: "copyright", term: "著作権の譲渡・利用の許可", meaning: "作ってもらった文章・写真・デザインを、どこまで自由に使えるかの約束です。書いていないと、別の会社に直してもらえないことがあります。", ask: "別の会社に、直してもらってもよいですか。" },
      { id: "maintenance", term: "保守", meaning: "公開したあとの手入れです。更新、控え、見守り、文章の直しなど、中身は会社によって違います。", ask: "毎月、何をしてもらえますか。何もしない月はありますか。", link: { href: "/web-design/maintenance#ask-for", label: "保守の中身の見方" } },
    ],
  },
  {
    id: "search",
    en: "Search",
    title: "検索の言葉",
    intro: "SEOの提案書や、作った会社とのやり取りで出てくる言葉です。",
    terms: [
      { id: "seo", term: "SEO（検索エンジン最適化）", meaning: "検索した人に、自分のページを見つけてもらいやすくする工夫です。広告とちがい、順位をお金で買うことはできません。", link: { href: "/seo", label: "SEOの始め方" } },
      { id: "crawl", term: "クロール", meaning: "Googleの機械が、リンクをたどってページを見に来ることです。" },
      { id: "index", term: "インデックス（登録）", meaning: "見に来たページが、検索の結果に出せるように登録されることです。登録されていないページは、どんな言葉でも出ません。", link: { href: "/problems/google-not-showing", label: "載っているかの確かめ方" } },
      { id: "noindex", term: "noindex（ノーインデックス）", meaning: "「検索に出さないで」と伝える設定です。作っている間に付けて、公開のときに外します。", ask: "公開のときに、だれが、いつ外しますか。", link: { href: "/checklist/website-launch", label: "公開前の24の確認" } },
      { id: "robots-txt", term: "robots.txt（ロボッツ・テキスト）", meaning: "見に来る機械に、見てよい場所を伝えるファイルです。検索の結果からページを消すためのものではありません。" },
      { id: "sitemap-xml", term: "サイトマップ（sitemap.xml）", meaning: "ページの一覧を、機械向けに書いたファイルです。ページどうしがつながった小さなホームページなら、無くても見つけてもらえます。", link: { href: "/column/xml-sitemap-guide", label: "作り方と送り方" } },
      { id: "title", term: "タイトル（題名）", meaning: "検索の結果に、いちばん大きく出る文字です。ページごとに、中身の分かる違うものを付けます。", link: { href: "/seo/internal-seo#title", label: "題名の直し方" } },
      { id: "meta-description", term: "メタディスクリプション（説明文）", meaning: "検索の結果で、題名の下に出ることがある文です。Googleが、ページの中の別の文に替えることもあります。", link: { href: "/seo/internal-seo#description", label: "説明文の書き方" } },
      { id: "schema-org", term: "構造化データ（Schema.org）", meaning: "店の名前や営業時間などを、機械が読みやすい形で書き足すものです。入れれば順位が上がる、というものではありません。", link: { href: "/seo/structured-data", label: "使える種類と書き方" } },
      { id: "redirect", term: "リダイレクト（転送・301）", meaning: "古い住所を開いた人を、新しい住所へ自動で移すことです。", ask: "前のページの、どこからどこへ移しますか。一覧はありますか。", link: { href: "/web-design/renewal#map", label: "転送の対応表" } },
      { id: "canonical", term: "canonical（カノニカル）", meaning: "同じ内容のページが2つ以上あるときに、どれが本物かを伝える書き方です。" },
      { id: "backlink", term: "被リンク", meaning: "ほかのサイトから、自分のページに張られたリンクです。順位のためにお金で買うことは、Googleのきまりに反します。", link: { href: "/seo/external-seo", label: "ほかのサイトから紹介される方法" } },
      { id: "domain-authority", term: "ドメインオーソリティ（DA）", meaning: "SEOの道具を売る会社が作った点数です。Googleの評価ではありません。", ask: "その点数は、どの会社の、何の数字ですか。" },
      { id: "e-e-a-t", term: "E-E-A-T（イー・イー・エー・ティー）", meaning: "経験・専門性・権威性・信頼性の頭文字です。点数があるわけではなく、良い内容かどうかを考えるときの見方です。", link: { href: "/seo/content-seo", label: "読まれるページの書き方" } },
      { id: "core-update", term: "コアアップデート", meaning: "Googleが、年に何度か行う、検索のしくみの大きな見直しです。特定のサイトをねらったものではありません。", link: { href: "/problems/ranking#core", label: "順位が動いたときの見方" } },
      { id: "search-console", term: "Search Console（サーチコンソール）", meaning: "どんな言葉で表示され、何回押されたかが分かる、Googleの無料の道具です。", ask: "所有者は、うちの会社のアカウントですか。", link: { href: "/seo/search-console", label: "登録と、毎月の見方" } },
      { id: "content-marketing", term: "コンテンツマーケティング", meaning: "お客様の役に立つ記事や動画を出して、見つけてもらい、信頼してもらうやり方です。", ask: "月に何本、だれが書いて、だれが事実を確かめますか。" },
    ],
  },
  {
    id: "map-ai",
    en: "Map & AI",
    title: "地図と、AIの検索の言葉",
    intro: "近くのお客様に見つけてもらうための言葉と、AIの答えに関わる言葉です。",
    terms: [
      { id: "meo", term: "MEO（エムイーオー）", meaning: "Googleマップで、近くの人に見つけてもらいやすくする工夫です。日本でよく使われる呼び名で、海外ではローカルSEOと呼びます。", link: { href: "/meo", label: "MEO対策とは" } },
      { id: "gbp", term: "Googleビジネスプロフィール（GBP）", meaning: "Googleマップと検索に出る、お店の情報を管理する無料のしくみです。前の名前は「Googleマイビジネス」です。", ask: "オーナーの権限は、うちの会社にありますか。", link: { href: "/meo/google-business-profile", label: "登録と、設定の順番" } },
      { id: "local-pack", term: "ローカルパック", meaning: "「地域の名前と仕事」で調べたときに、地図といっしょに出る、数件のお店の枠です。", link: { href: "/meo/ranking", label: "順位の決まり方" } },
      { id: "nap", term: "NAP（ナップ）", meaning: "店の名前・住所・電話番号の、英語の頭文字です。どこでも同じ書き方にそろえます。", link: { href: "/meo/nap", label: "そろえ方" } },
      { id: "aio", term: "AIO（AI検索の最適化）", meaning: "AIの答えの中で、自分の会社が正しく紹介されるようにする工夫です。決まった呼び名ではなく、LLMOやGEOと呼ぶ会社もあります。", link: { href: "/aio", label: "AIの検索に載るには" } },
      { id: "ai-overview", term: "AIによる概要", meaning: "Googleの検索結果に出る、AIがまとめた答えです。もとにしたページへのリンクが付きます。", link: { href: "/aio/ai-overview", label: "出るときと、載るための条件" } },
      { id: "llms-txt", term: "llms.txt（エルエルエムズ・テキスト）", meaning: "AI向けに、サイトの説明と主なページを書いておくファイルです。Googleの検索では使われず、順位にも影響しません。", link: { href: "/aio/llms-txt", label: "必要かどうかと、書き方" } },
      { id: "generative-ai", term: "生成AI", meaning: "頼んだとおりに、文章や絵を作るAIです。もっともらしいまちがいが混ざることがあるので、人が確かめてから使います。", ask: "AIで作った文章は、だれが、何と見くらべて確かめますか。", link: { href: "/ai", label: "AI活用の始め方" } },
    ],
  },
  {
    id: "numbers",
    en: "Numbers",
    title: "報告書の、数字の言葉",
    intro: "毎月の報告書に並ぶ数字です。数字の意味と、次に何をするかを、いっしょに聞いてください。",
    terms: [
      { id: "impression", term: "表示回数（インプレッション）", meaning: "検索の結果や広告に、自分のページが出た回数です。見られた回数ではありません。", link: { href: "/seo/search-console#numbers", label: "4つの数字の意味" } },
      { id: "ctr", term: "クリック率（CTR）", meaning: "出た回数のうち、押された割合です。100回出て3回押されたら、3%です。" },
      { id: "cv-rate", term: "CV・CV率（コンバージョン率）", meaning: "CVは、問い合わせや予約など、増やしたい行動の数です。CV率は、見に来た人のうち、そうした人の割合です。", ask: "何を1件と数えていますか。電話も入っていますか。", link: { href: "/problems/no-inquiries#calc", label: "あと何人必要かの計算" } },
      { id: "ga4", term: "Googleアナリティクス（GA4）", meaning: "見に来た人の数や、来た道すじが分かる、Googleの無料の道具です。", ask: "うちの会社のアカウントで、見られますか。", link: { href: "/column/google-analytics-ga4-setup-guide", label: "入れ方と、見る所" } },
      { id: "bounce-rate", term: "直帰率（ちょっきりつ）", meaning: "いまのGoogleアナリティクスでは、10秒より短く、1ページだけで、問い合わせなどもせずに帰った訪問の割合です。古い版とは、数え方が違います。", ask: "数え方は、新しいほうですか。" },
      { id: "kpi", term: "KPI（ケーピーアイ）", meaning: "目標に近づいているかを見るための、途中の数字です。目標が「月10件の問い合わせ」なら、見に来た人の数などです。", ask: "この数字が増えると、問い合わせは増えますか。" },
      { id: "pdca", term: "PDCA（ピーディーシーエー）", meaning: "決める・やる・確かめる・直す、をくり返すことです。", ask: "先月やってみて、やめたことは何ですか。" },
      { id: "core-web-vitals", term: "Core Web Vitals（コア ウェブ バイタル）", meaning: "表示の速さ（LCP）、反応の速さ（INP）、画面のずれ（CLS）の、3つの数字です。", link: { href: "/seo/page-speed", label: "測り方と、直す順番" } },
    ],
  },
  {
    id: "ads-sns",
    en: "Ads & SNS",
    title: "広告とSNSの言葉",
    intro: "お金の動きと、きまりに関わる言葉です。",
    terms: [
      { id: "google-ads", term: "リスティング広告（検索広告）", meaning: "検索した言葉に合わせて出る広告です。出ただけでは費用がかからず、押されたときにかかります。", link: { href: "/seo/ads-vs-seo", label: "広告とSEOの使い分け" } },
      { id: "cpc", term: "クリック単価（CPC）", meaning: "広告が1回押されるごとの費用です。言葉や地域で変わります。" },
      { id: "cpa", term: "獲得単価（CPA）", meaning: "問い合わせ1件にかかった費用です。広告費を、問い合わせの件数で割ります。", ask: "1件あたり、いくらまで払えるかを、先に決めましたか。", link: { href: "/seo/ads-vs-seo", label: "上限の計算" } },
      { id: "retargeting", term: "リマーケティング（リターゲティング）", meaning: "一度ホームページを見た人に、ほかのサイトなどで、もう一度広告を出すことです。" },
      { id: "cta", term: "CTA（シーティーエー）", meaning: "「電話する」「見積もりを頼む」のように、次の行動をうながすボタンや文のことです。", link: { href: "/problems/no-inquiries", label: "問い合わせが来ないとき" } },
      { id: "og-image", term: "OGP（オージーピー）", meaning: "LINEやSNSにページの住所を貼ったときに出る、題名と写真の設定です。" },
      { id: "sns-marketing", term: "SNSマーケティング", meaning: "InstagramやLINEなどで、お店を知ってもらい、来てもらう取り組みの全体を指します。", ask: "どのSNSで、だれに、何をしてもらうための投稿ですか。", link: { href: "/sns", label: "SNS集客の始め方" } },
      { id: "hashtag", term: "ハッシュタグ", meaning: "投稿に付ける「#」と言葉です。Instagramでは、1つの投稿に5個までです。" },
      { id: "rich-menu", term: "リッチメニュー", meaning: "LINE公式アカウントのトーク画面の下に出る、ボタンの並んだ画像です。", link: { href: "/sns/line-official#setup", label: "LINEを始める順番" } },
      { id: "stealth-marketing", term: "ステルスマーケティング（ステマ）", meaning: "宣伝なのに、宣伝と分からないように出すことです。2023年10月から、景品表示法で禁じられています。", ask: "お礼を渡して書いてもらう投稿に、「PR」と付きますか。" },
    ],
  },
];

export const GLOSSARY_TERMS: GlossaryTerm[] = GLOSSARY_GROUPS.flatMap((g) => g.terms);

if (new Set(GLOSSARY_TERMS.map((t) => t.id)).size !== GLOSSARY_TERMS.length) throw new Error("用語集の id が重なっています（lib/data/glossary.ts）");
