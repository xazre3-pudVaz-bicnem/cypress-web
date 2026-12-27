/**
 * 最初の12週間の計画（/services/getting-started の道具）。
 * 仕事の種類・いまあるもの・1週間に使える時間から、することを順番に並べる。使える時間に入りきらない分は、次の週へ続ける。
 * 時間は、はじめて行うときのめやす（当社の考え方）。順位や問い合わせの数は、約束しない。
 */
export type StartKind = "shop" | "visit" | "btob" | "hire";
export type Have = "map" | "site" | "sns";

export const START_KINDS: { value: StartKind; label: string }[] = [
  { value: "shop", label: "来てもらうお店" },
  { value: "visit", label: "お客様の所へうかがう仕事" },
  { value: "btob", label: "会社どうしの取引" },
  { value: "hire", label: "働く人を探している" },
];
export const HAVES: { value: Have; label: string }[] = [
  { value: "map", label: "Googleマップの登録" },
  { value: "site", label: "ホームページ" },
  { value: "sns", label: "SNSのアカウント" },
];
export const WEEK_MINUTES = [
  { value: "30", label: "30分" },
  { value: "60", label: "1時間" },
  { value: "120", label: "2時間" },
];

export interface StartTask {
  title: string;
  body: string;
  minutes: number;
  href: string;
  /** くわしい手順へのリンクの文字 */
  link: string;
  /** ホームページができてからでないと、できないこと */
  site?: boolean;
}

const task = (title: string, minutes: number, href: string, link: string, body: string, site = false): StartTask => ({ title, minutes, href, link, body, site });

const T = {
  test: task("電話とフォームを、自分で試す", 30, "/problems/no-inquiries#test", "試し方", "スマホから、電話のボタンとフォームを押します。届くかと、返事の文を確かめます。", true),
  words: task("お客様の言葉を、10個書き出す", 30, "/seo/keyword-research#collect", "集め方", "電話や接客で聞かれた言い方のまま書きます。ページの題名と、投稿の題材になります。"),
  mapNew: task("Googleマップに登録する", 60, "/meo/google-business-profile#verify", "登録の手順", "店名・業種・電話・営業時間を入れて、オーナー確認まで進めます。確認の結果が出るまで、5営業日ほどかかります。"),
  mapCheck: task("地図の登録を、20の質問で点検する", 30, "/meo/meo-audit", "無料の点検", "答えていくと、先に直す所が順番に出ます。営業時間と業種から直します。"),
  photoShop: task("地図に、写真を10枚載せる", 60, "/meo/photo-posting#what", "何を撮るか", "外観、入口、店の中、商品、働く人。はじめて来る人が、迷わない写真から撮ります。"),
  photoVisit: task("地図に、写真を10枚載せる", 60, "/meo/photo-posting#what", "何を撮るか", "仕事中の手もと、車、道具、できあがり。お客様の家が分かるものは写しません。"),
  review: task("口コミのお願いの、カードを作る", 60, "/meo/review-request#qr", "QRコードの作り方", "会計や引き渡しのときに渡します。お礼の品を付けることは、禁止されています。"),
  siteWords: task("ホームページに載せる文章を書く", 120, "/web-design#prepare", "用意するもの", "仕事の内容、料金、行ける町、連絡の方法、よく聞かれること。作り方を決める前に、文章だけを用意します。"),
  siteHow: task("ホームページの作り方を決める", 60, "/web-design#ways", "自分で作るか、頼むか", "自分で作るか、頼むかを決めます。頼むときは、同じ文章を渡して2〜3社に見積もりをもらいます。"),
  subsidy: task("使える補助があるかを調べる", 30, "/area/tokyo", "東京と近くの市を調べる", "契約の前に確かめます。先に契約すると、対象から外れる制度があります。ほかの地域は、市区町村の商工の窓口へ。"),
  siteGive: task("写真と文章を渡して、作り始める", 60, "/process#period", "公開までの期間のめやす", "1枚のページで2〜3週間、数ページなら1〜2か月ほど。確かめる人を、1人に決めておくと早く進みます。"),
  siteCheck: task("公開の前に、24の項目で点検する", 60, "/checklist/website-launch", "公開前の点検", "電話とフォーム、料金、スマホの見え方。できた画面を、自分のスマホで確かめます。"),
  titles: task("ページの題名と、最初の見出しを直す", 30, "/seo/internal-seo#title", "題名の付け方", "「トップページ」ではなく、地域と仕事の名前を入れます。", true),
  priceShop: task("料金と、予約のしかたのページを書く", 120, "/problems/no-inquiries#answers", "書くこと", "目安の金額、かかる時間、予約の方法。電話でいちばん聞かれることから書きます。", true),
  priceVisit: task("料金と、行ける町のページを書く", 120, "/problems/no-inquiries#answers", "書くこと", "目安の金額と、金額が変わる条件、出張費、うかがえる町。電話で聞かれることから書きます。", true),
  priceB: task("できることと、頼み方のページを書く", 120, "/web-design/corporate-site#pages", "会社のページに載せること", "対応できる大きさ・数・納期・地域と、見積もりに要るものを書きます。", true),
  case1: task("仕事の例を、1件載せる", 60, "/seo/content-seo#material", "材料の集め方", "頼まれたわけ、したこと、日数、写真。お客様に、載せてよいかを先に聞きます。", true),
  case2: task("仕事の例を、もう1件載せる", 60, "/seo/content-seo#material", "材料の集め方", "1件目と、ちがう種類の仕事を選びます。", true),
  case3: task("仕事の例を、3件にする", 60, "/seo/content-seo#material", "材料の集め方", "3件そろうと、頼む人が自分に近いものを選べます。", true),
  faq: task("よく聞かれることを、5つ書く", 60, "/aio/faq-optimization", "書き方の見本", "同じことを3回聞かれたら、載せる合図です。質問は、お客様の言い方のまま書きます。", true),
  sc: task("Search Consoleに登録する", 30, "/seo/search-console#setup", "登録の手順", "どんな言葉で見つけてもらっているかが、無料で分かります。登録した日より前の数字は少ないので、早めに済ませます。", true),
  ga: task("電話とフォームの数を、数えられるようにする", 60, "/seo/analytics#inquiries", "数え方", "ホームページを作った会社に、この手順を渡して頼んでもかまいません。", true),
  nap: task("名前・住所・電話を、どこでも同じにする", 30, "/meo/nap#align", "そろえる場所の一覧", "ホームページ、地図、SNS、予約のサイトを並べて、ちがう所を直します。"),
  snsProfile: task("SNSのプロフィールを整える", 30, "/sns/instagram#profile", "プロフィールの書き方", "場所、営業時間、予約のしかたを、最初の画面に入れます。"),
  snsPick: task("始めるSNSを、1つだけ選ぶ", 30, "/sns#choose", "選び方", "お客様が見ているものを1つ。続けられる回数を、先に決めます。"),
  snsPlan: task("来月の投稿を、まとめて決める", 60, "/sns/post-planning", "計画表を作る", "業種と曜日を選ぶと、1か月分の題材が並びます。"),
  line: task("LINE公式アカウントを開く", 60, "/sns/line-official#setup", "はじめの設定", "来てくれた人に、次の案内を送る準備です。あいさつの文と、友だち追加のQRコードまで作ります。"),
  speed: task("ホームページの、開く速さを測る", 30, "/seo/page-speed#measure", "測り方", "住所を入れるだけで、スマホの点数が出ます。", true),
  month: task("1か月の数字を、書き留める", 30, "/seo/analytics#compare", "2か月分をくらべる道具", "問い合わせの数、何で知ったか、仕事になった数の3つ。"),
  budget: task("次の3か月に使う金額を決める", 30, "/services/budget", "計算する", "3か月分の数字から、使ってよい金額と、元が取れるまでの月数を出します。"),
  jobPage: task("募集の条件のページを書く", 120, "/web-design/recruit-site#required", "必ず書く6つの項目", "会社の名前と住所、連絡先、仕事の内容、働く場所、給与。1つでも欠けると、募集のきまりに合いません。", true),
  jobWords: task("募集の条件を、紙に書き出す", 60, "/web-design/recruit-site#required", "必ず書く6つの項目", "会社の名前と住所、連絡先、仕事の内容、働く場所、給与。どこに載せるときも、この6つが要ります。"),
  jobPhoto: task("働く場所と、1日の流れの写真を撮る", 60, "/web-design/recruit-site#contents", "応募する人が知りたいこと", "朝から帰るまでを、時刻つきで10枚。写る人には、載せてよいかを聞いておきます。"),
  jobForm: task("応募の受け口と、返事の文を用意する", 60, "/web-design/recruit-site#form", "応募のしかた", "はじめの連絡は、名前と連絡先、都合のよい時間の3つで足ります。何日以内に返すかも決めます。"),
  jobVoice: task("いま働いている人に、3つ聞く", 60, "/web-design/recruit-site#contents", "載せ方", "入る前に不安だったこと、入ってよかったこと、大変なこと。名前を出すかは、本人に決めてもらいます。"),
  jobGoogle: task("Googleの求人の欄に出る設定をする", 60, "/web-design/recruit-site#google", "設定の中身", "ホームページを作った会社に、「求人の構造化データを入れてほしい」と頼みます。", true),
  jobClose: task("募集を閉じる手順を、書いておく", 30, "/web-design/recruit-site#close", "閉じるときの手順", "決まったら、すぐにページを直します。古い求人を残すことは、認められていません。", true),
} satisfies Record<string, StartTask>;
/** すべての作業（ページの側で、題名を文節に区切っておくために使う） */
export const START_TASKS: StartTask[] = Object.values(T);

/** 仕事の種類と、いまあるものから、する順番を決める */
export function startTasks(kind: StartKind, have: readonly Have[]): StartTask[] {
  const map = have.includes("map") ? T.mapCheck : T.mapNew;
  const site = have.includes("site");
  const sns = have.includes("sns");
  const make = site ? [] : [T.siteWords, T.subsidy, T.siteHow, T.siteGive];
  // ホームページができるまでに数週間かかるので、公開前の点検は、いちばん後ろに置く
  const last = site ? [T.budget] : [T.siteCheck, T.budget];
  if (kind === "shop") return [T.test, map, T.words, T.photoShop, T.review, ...make, T.priceShop, T.titles, T.nap, sns ? T.snsProfile : T.snsPick, T.faq, T.sc, T.line, T.snsPlan, T.ga, T.case1, T.speed, ...last];
  if (kind === "visit") return [T.test, map, T.words, ...make, T.priceVisit, T.titles, T.photoVisit, T.case1, T.review, T.sc, T.nap, T.faq, T.case2, T.ga, T.line, T.case3, T.speed, ...last];
  if (kind === "btob") return [T.test, T.words, ...make, T.priceB, T.titles, T.sc, T.case1, T.faq, map, T.nap, T.case2, T.ga, T.case3, T.speed, ...last];
  return [T.test, site ? T.jobPage : T.jobWords, T.jobPhoto, T.jobForm, ...(site ? [] : [T.subsidy, T.siteHow, T.siteGive]), T.jobVoice, T.jobGoogle, map, sns ? T.snsProfile : T.snsPick, T.snsPlan, T.faq, T.sc, T.nap, T.ga, T.jobClose, ...last];
}

export interface PlanItem extends StartTask {
  /** この週に使う時間 */
  spend: number;
  /** 前の週からの続き */
  cont: boolean;
}
export interface PlanWeek {
  week: number;
  /** その週の始まりの日（例：1/5） */
  from: string;
  items: PlanItem[];
}

const WEEKS = 12;

/** 12週間に割り当てる。4・8・12週目には「数字を書き留める」を入れる。入りきらなかったものと、ホームページができてからのものは、別に返す */
export function makeStartPlan({ kind, have, minutes, monday }: { kind: StartKind; have: readonly Have[]; minutes: number; monday: Date }): { weeks: PlanWeek[]; rest: StartTask[]; afterSite: StartTask[] } {
  const all = startTasks(kind, have);
  const queue = all.filter((t) => !t.site || have.includes("site")).map((t) => ({ t, left: t.minutes }));
  const afterSite = have.includes("site") ? [] : all.filter((t) => t.site);
  const weeks: PlanWeek[] = [];
  for (let w = 1; w <= WEEKS; w++) {
    const day = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + (w - 1) * 7);
    const items: PlanItem[] = [];
    let room = minutes;
    if (w % 4 === 0) {
      items.push({ ...T.month, spend: T.month.minutes, cont: false });
      room -= T.month.minutes;
    }
    while (room > 0 && queue.length > 0) {
      const next = queue[0];
      const spend = Math.min(room, next.left);
      items.push({ ...next.t, spend, cont: next.left < next.t.minutes });
      next.left -= spend;
      room -= spend;
      if (next.left === 0) queue.shift();
    }
    weeks.push({ week: w, from: `${day.getMonth() + 1}/${day.getDate()}`, items });
  }
  return { weeks, rest: queue.map((q) => q.t), afterSite };
}

/** 選んだ日を含む週の月曜日に、週の数を足した日 */
export function mondayOf(today: Date, addWeeks: number): Date {
  const back = (today.getDay() + 6) % 7;
  return new Date(today.getFullYear(), today.getMonth(), today.getDate() - back + addWeeks * 7);
}
