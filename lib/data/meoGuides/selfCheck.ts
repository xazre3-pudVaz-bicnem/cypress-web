/**
 * MEOの自己点検（/meo/meo-audit）の20の質問。「はい」＝できている、になるように書く。
 * why は公式ヘルプに書かれていることだけ。weight が大きいものほど、先に直す（3：表示されるかどうかに関わる、2：まちがいが来店を逃す、1：あるとよい）。
 */
export interface CheckQuestion {
  id: string;
  q: string;
  why: string;
  /** 「いいえ」のときに、することの見出し */
  fix: string;
  /** 「分からない」のときの、確かめ方 */
  how: string;
  link: { href: string; label: string };
  weight: 1 | 2 | 3;
}

export interface CheckGroup {
  title: string;
  lead: string;
  items: CheckQuestion[];
}

export const CHECK_GROUPS: CheckGroup[] = [
  {
    title: "表示される条件",
    lead: "ここに「いいえ」があると、ほかを直しても表示されないことがあります。",
    items: [
      {
        id: "verified",
        q: "オーナー確認は済んでいますか",
        why: "確認が済んだお店だけが、情報を表示したり、口コミに返信したりできます。",
        fix: "オーナー確認を済ませる",
        how: "Googleで店の名前を調べます。「ビジネス オーナーですか？」と出たら、まだ済んでいません。",
        link: { href: "/meo/google-business-profile#verify", label: "オーナー確認の進め方" },
        weight: 3,
      },
      {
        id: "single",
        q: "お店の登録は、1つだけですか",
        why: "登録は、1つのお店に1つです。前の住所や、前の店名の登録が残っていると、重複とみなされます。",
        fix: "重なっている登録を1つにまとめる",
        how: "Googleマップで、店の名前・前の店名・電話番号・住所の4つで調べます。",
        link: { href: "/blog/gbp-duplicate-listing-resolution", label: "重複した登録の直し方" },
        weight: 3,
      },
      {
        id: "owner",
        q: "メインのオーナーは、お店の人のアカウントですか",
        why: "前の会社や、辞めた人のアカウントのままだと、いざというときに直せません。",
        fix: "オーナーを、お店の人に変える",
        how: "ビジネスプロフィールの「ユーザーとアクセス権」を開きます。",
        link: { href: "/blog/gbp-ownership-staff-handover", label: "権限の引き継ぎ方" },
        weight: 3,
      },
      {
        id: "name",
        q: "店名は、看板と同じ名前だけですか",
        why: "地域名・業種・「No.1」などを足すことは禁止です。登録が止まることがあります。",
        fix: "店名から、足した言葉を外す",
        how: "看板・領収書の名前と、Googleマップの店名を見比べます。",
        link: { href: "/meo/nap#name", label: "店名に入れてよいもの" },
        weight: 3,
      },
      {
        id: "address",
        q: "住所は、実際にお客様を迎える場所ですか（うかがう仕事は、住所を出さずに地域を入れていますか）",
        why: "私書箱や、住所を借りただけの事務所は登録できません。お客様の家にうかがう仕事は、地域を20か所まで入れます。",
        fix: "住所か、サービス提供地域を直す",
        how: "その住所に、店名を出した看板が、いつもあるかを確かめます。",
        link: { href: "/meo/nap#address", label: "住所を出さない登録" },
        weight: 3,
      },
    ],
  },
  {
    title: "お店の情報",
    lead: "まちがっていると、見つけてもらえても、来てもらえません。",
    items: [
      {
        id: "category",
        q: "1つ目の業種は、お店の仕事にいちばん近い、具体的なものですか",
        why: "業種は、順位にも、使える機能にも関わります。追加の業種は、少なくします。",
        fix: "1つ目の業種を選び直す",
        how: "「プロフィールを編集」の「業種」を開きます。",
        link: { href: "/meo/category-setting", label: "業種の選び方" },
        weight: 3,
      },
      {
        id: "phone",
        q: "電話番号は、お店に直接つながる番号ですか",
        why: "お店に直接つながる番号を使うことが、きまりです。",
        fix: "電話番号を直す",
        how: "スマホでGoogleマップの電話のボタンを押し、つながるかを確かめます。",
        link: { href: "/meo/nap#phone", label: "電話番号の書き方" },
        weight: 2,
      },
      {
        id: "hours",
        q: "ふだんの営業時間は、いまのとおりですか",
        why: "閉まっている時間に「営業中」と出ると、来たお客様を帰すことになります。",
        fix: "営業時間を直す",
        how: "昼休みと、最後の受付の時間まで合っているかを見ます。",
        link: { href: "/meo/google-business-profile#fields", label: "項目ごとの入れ方" },
        weight: 2,
      },
      {
        id: "holiday",
        q: "祝日・年末年始・臨時の休みを、特別営業時間に入れていますか",
        why: "いつもどおり開ける祝日も、入れておくことがすすめられています。",
        fix: "次の祝日と、年末年始の時間を入れる",
        how: "「ビジネス情報」の「営業時間」にある「特別営業時間」を開きます。",
        link: { href: "/blog/gbp-special-hours-management", label: "特別営業時間の入れ方" },
        weight: 2,
      },
      {
        id: "service",
        q: "サービスやメニューを、説明つきで入れていますか",
        why: "調べた言葉と、登録の内容が合っているほど、見つけてもらいやすくなります。",
        fix: "よく頼まれるサービスを、5つ入れる",
        how: "Googleマップで自分の店を開き、「サービス」か「メニュー」の欄を見ます。",
        link: { href: "/meo/local-keyword#where", label: "サービスの説明の書き方" },
        weight: 2,
      },
      {
        id: "description",
        q: "説明文に、していることと地域が、ふつうの文で書いてありますか",
        why: "説明文は、全角で375文字ほど。リンクや値引きの宣伝は書けません。",
        fix: "説明文を書き直す",
        how: "はじめて見る人に読んでもらい、何の店か分かるかを聞きます。",
        link: { href: "/meo/local-keyword#where", label: "説明文の例" },
        weight: 1,
      },
      {
        id: "attributes",
        q: "駐車場・支払い方法・予約などの属性を選んでいますか",
        why: "「駐車場のある」「PayPayが使える」のように、条件をつけて探した人に見つけてもらえることがあります。",
        fix: "当てはまる属性を選ぶ",
        how: "「プロフィールを編集」の「その他」を開きます。",
        link: { href: "/meo/google-business-profile#fields", label: "属性の選び方" },
        weight: 1,
      },
      {
        id: "website",
        q: "ホームページのボタンは、料金や場所が分かる、自分のページに進みますか",
        why: "この欄には、InstagramなどのSNSのページは入れられません。SNSには、別の欄があります。",
        fix: "ホームページの欄を直す",
        how: "Googleマップの「ウェブサイト」のボタンを押してみます。",
        link: { href: "/meo/google-business-profile#fields", label: "項目ごとの入れ方" },
        weight: 2,
      },
    ],
  },
  {
    title: "写真と投稿",
    lead: "はじめての人が、「ここなら入れそう」と思えるかを見ます。",
    items: [
      {
        id: "photos",
        q: "外観・店内・商品や作業の写真が、3枚ずつ以上ありますか",
        why: "それぞれ3枚以上が、Googleの挙げている目安です。",
        fix: "足りない種類の写真を足す",
        how: "Googleマップで自分の店の「写真」を開き、種類ごとに数えます。",
        link: { href: "/meo/photo-posting", label: "写真の載せ方" },
        weight: 2,
      },
      {
        id: "fresh",
        q: "載っている写真は、いまのお店と同じですか",
        why: "改装前の店内や、終わったメニューの写真は、来たときに「違う」と思われます。",
        fix: "古い写真を替える",
        how: "お客様が載せた写真も見ます。お店で消せないときは、新しい写真を足します。",
        link: { href: "/meo/photo-posting#check", label: "載せる前に確かめること" },
        weight: 1,
      },
      {
        id: "posts",
        q: "休みや料金が変わったとき、投稿で知らせていますか",
        why: "期間を決めていない投稿は、6か月たつと見えなくなります。",
        fix: "次の休みか、新しい商品のことを1つ投稿する",
        how: "最後に投稿した日を見ます。",
        link: { href: "/meo/google-post", label: "投稿の例文" },
        weight: 1,
      },
    ],
  },
  {
    title: "口コミと数字",
    lead: "続けることの点検です。月に1回、同じ日に見ると忘れません。",
    items: [
      {
        id: "reply",
        q: "低い評価の口コミに、返信していますか",
        why: "返信は、書いた人だけでなく、これから来る人も読みます。",
        fix: "返信していない口コミに、短く返す",
        how: "ビジネスプロフィールの「クチコミを読む」を開き、返信のないものを探します。",
        link: { href: "/meo/review-management", label: "返信の例文" },
        weight: 2,
      },
      {
        id: "request",
        q: "口コミのお願いで、お礼を渡したり、良い評価だけを頼んだりしていませんか（していなければ「はい」）",
        why: "どちらも禁止されています。口コミが消され、しばらく受け付けられなくなることがあります。",
        fix: "頼み方を、きまりに合わせて直す",
        how: "レジの横のカードや、お礼のメールの文面を読み返します。",
        link: { href: "/meo/review-request", label: "頼み方の例文" },
        weight: 3,
      },
      {
        id: "numbers",
        q: "毎月、表示・電話・道順の回数を見ていますか",
        why: "検索された言葉は、毎月の初めに新しくなります。",
        fix: "先月の数字を書きとめる",
        how: "ビジネスプロフィールの「パフォーマンス」を開きます。",
        link: { href: "/meo/ranking#numbers", label: "数字の見方" },
        weight: 1,
      },
      {
        id: "same",
        q: "ホームページの店名・住所・電話番号・営業時間は、地図と同じですか",
        why: "Googleは、お店のホームページの内容も、情報のもとにしています。違うと、地図の情報が書き換わることがあります。",
        fix: "ホームページと地図の内容をそろえる",
        how: "ホームページの会社概要と、いちばん下の欄を見ます。",
        link: { href: "/meo/nap#align", label: "そろえる場所の一覧" },
        weight: 2,
      },
    ],
  },
];

/** 質問の数（ページの文章と、題名の「20の質問」が合っているかを、ビルドのときに確かめる） */
export const CHECK_COUNT = CHECK_GROUPS.reduce((n, g) => n + g.items.length, 0);
if (CHECK_COUNT !== 20) throw new Error(`自己点検の質問は20のはずが、${CHECK_COUNT} あります（/meo/meo-audit の題名と文章も直す）`);
