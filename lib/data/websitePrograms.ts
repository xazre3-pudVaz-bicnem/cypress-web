import { HP_SUBSIDY, SOURCES, WARD_DESK, jaDate, type ProgramStatus, type Source } from "@/lib/data/katsushikaPrograms";
import type { Rate } from "@/lib/data/subsidyMath";

/**
 * 東京23区と、近くの市の「ホームページを作る費用」に使える補助（2026年度）。
 *
 * - どれも、区・市・区の外郭団体の公式のページと手引きを開いて確かめた内容だけを書く（出典は sources）。
 * - 年度ごとに変わるので、毎年4〜5月（新しい年度の案内が出たあと）に、出典を開いて直す。直したら確かめた日も直す。
 * - 受付の状況は、下の programStatus() が日付から切り替える（使うページは revalidate = 86400 で1日ごとに作り直す）。
 *   予算の上限などで期限の前に終わったものは、endedOn に日付を入れる。
 * - 葛飾区の条件は lib/data/katsushikaPrograms.ts が正。ここでは、その値を使う。
 * - 区ごとのくわしいページの文章は lib/data/areaGuides/。割合の計算は lib/data/subsidyMath.ts（画面側の道具はそちらだけを読む）。
 */

/** 出典を開いて確かめた日 */
export const WEBSITE_PROGRAMS_CHECKED_AT = "2026-12-27";
/** ここに書いた年度の、最後の日 */
export const FISCAL_YEAR_END = "2027-03-31";

export type Pref = "東京都" | "千葉県";

export interface WebsiteProgram {
  id: string;
  /** 区・市の名前 */
  area: string;
  pref: Pref;
  /** この区・市をくわしく書いた、このサイトのページ */
  page?: string;
  /** 制度の名前 */
  name: string;
  /** 区ではなく、区の外郭団体などが受け付けるとき */
  operator?: string;
  /** 補助の割合（分子・分母） */
  rate: Rate;
  /** ホームページの費用に対する上限（円） */
  cap: number;
  /** 割合・上限の補足（動画つき・ネットショップつき・創業の枠など） */
  capNote?: string;
  /** はじめて作るとき・作り直すときに使えるか */
  covers: { fresh: boolean; renewal: boolean };
  /** 作り直しの扱いなど、ひとことでは言えない条件 */
  coversNote?: string;
  /** 使える人の、主な条件 */
  who: string;
  /** 申請の順番（before：作る前・契約の前に申請 ／ after：作って支払ったあとに申請） */
  order: "before" | "after";
  /** 最初にすること */
  first: string;
  opensOn: string;
  /** 始まった日が案内に書かれていないときの、書き方 */
  opensNote?: string;
  closesOn: string;
  /** 期限の書き方を、日付だけでは伝えられないとき */
  closesNote?: string;
  /** 期限の前に、受付が終わったと分かった日 */
  endedOn?: string;
  endedNote?: string;
  desk: string;
  tel: string;
  sources: Source[];
}

const ADACHI = "https://www.city.adachi.tokyo.jp";

export const WEBSITE_PROGRAMS: WebsiteProgram[] = [
  {
    id: "katsushika",
    area: "葛飾区",
    pref: "東京都",
    page: "/area/katsushika/web-design-subsidy",
    name: "ホームページ作成費補助",
    rate: [1, 2],
    cap: HP_SUBSIDY.caps.japanese,
    capNote: "外国語にも対応すると8万円まで。同時に作るネットショップは10万円、PR動画は2万円まで上乗せ",
    covers: { fresh: true, renewal: true },
    who: "区内で1年以上営業している会社・個人事業主（区の創業塾をすべて受けて創業した人は1年未満でもよい）",
    order: "before",
    first: "見積書を取り、制作に着手する前に申請する",
    opensOn: HP_SUBSIDY.opensOn,
    closesOn: HP_SUBSIDY.applyBy,
    desk: WARD_DESK.name,
    tel: WARD_DESK.tel,
    sources: [SOURCES.hpSubsidy],
  },
  {
    id: "adachi",
    area: "足立区",
    pref: "東京都",
    page: "/area/adachi",
    name: "ホームページ作成・更新補助金",
    rate: [1, 2],
    cap: 200_000,
    capNote: "PR動画も一緒に作ると25万円まで",
    covers: { fresh: true, renewal: true },
    coversNote: "作り直しは、全面的なものだけ。ページや機能を足すだけのときは対象外",
    who: "本店の登記と主な事業所が区内にある会社、区内の住所で開業届を出して区内で事業をしている個人。1事業者1回まで",
    order: "before",
    first: "区のウェブ活用アドバイザーに相談する（要予約。相談を受けないと申請できない）",
    opensOn: "2026-04-01",
    closesOn: "2027-01-29",
    desk: "足立区 企業経営支援課 イノベーション推進担当",
    tel: "03-3880-5496",
    sources: [
      { label: "足立区「ホームページ作成・更新補助金」", href: `${ADACHI}/chusho/shigoto/chushokigyo/2022ho-mupe-zisakusei-koushinhozyokin.html` },
      { label: "足立区「ホームページ作成・更新補助金のご案内」（PDF）", href: `${ADACHI}/documents/56525/hphojo_goannai.pdf` },
    ],
  },
  {
    id: "edogawa",
    area: "江戸川区",
    pref: "東京都",
    page: "/area/edogawa",
    name: "販路拡大支援事業助成金（ホームページの作成・改修）",
    rate: [1, 2],
    cap: 100_000,
    capNote: "ネットショップの機能か外国語に対応するときは20万円まで",
    covers: { fresh: true, renewal: true },
    who: "区内に本社がある会社、住所と主な事業所の両方が区内にある個人事業主。同じ年度に1回まで",
    order: "after",
    first: "作って公開し、支払いまで済ませてから申請する",
    opensOn: "2026-04-01",
    opensNote: "4月に開始",
    closesOn: "2027-03-05",
    desk: "江戸川区 経営支援課 相談係",
    tel: "03-5662-0525",
    sources: [
      {
        label: "江戸川区「販路拡大支援事業助成金」",
        href: "https://www.city.edogawa.tokyo.jp/e093/shigotosangyo/jigyosha_oen/sangyo_jigyosya/jyosei/hanrokakudai/hanrokakudai.html",
      },
      { label: "江戸川区「販路拡大支援事業 Q&A」（PDF）", href: "https://www.city.edogawa.tokyo.jp/documents/2215/qa8.pdf" },
    ],
  },
  {
    id: "arakawa",
    area: "荒川区",
    pref: "東京都",
    page: "/area/arakawa",
    name: "ホームページ作成補助金",
    rate: [1, 2],
    cap: 200_000,
    covers: { fresh: true, renewal: true },
    coversNote: "作り直しは、大規模なものだけ。スマートフォンでも見やすいことが条件",
    who: "区内の中小企業・個人事業主で、過去にこの補助を受けていない人",
    order: "before",
    first: "見積書などをそろえて、メールで申請する（交付の決定より前に払った費用は対象外）",
    opensOn: "2026-04-01",
    closesOn: "2027-02-26",
    desk: "荒川区 経営支援課 産業活性化係",
    tel: "03-3802-3111（内線458）",
    sources: [{ label: "荒川区「ホームページ作成補助金」", href: "https://www.city.arakawa.tokyo.jp/a021/jigyousha/jigyouunei/hpsakusei.html" }],
  },
  {
    id: "koto",
    area: "江東区",
    pref: "東京都",
    page: "/area/koto",
    name: "ホームページ作成費補助",
    rate: [1, 2],
    cap: 100_000,
    covers: { fresh: true, renewal: false },
    who: "区内に本店（個人は主な事業所）があり、これまでホームページを持ったことがない会社・個人事業主",
    order: "before",
    first: "ホームページを公開する前に申請する",
    opensOn: "2026-04-01",
    opensNote: "開始の日は案内に書かれていない",
    closesOn: "2027-03-31",
    closesNote: "申請の締め切りは書かれていない。3月31日必着の実績報告に間に合うように申請する",
    desk: "江東区 経済課 産業振興係",
    tel: "03-3647-2332",
    sources: [
      { label: "江東区「ホームページ作成費補助」", href: "https://www.city.koto.lg.jp/102020/sangyoshigoto/chusho/hojokin/4643.html" },
      {
        label: "江東区「中小企業ホームページ作成費補助金交付要綱」（PDF）",
        href: "https://www.city.koto.lg.jp/102020/sangyoshigoto/chusho/hojokin/documents/102020sangyoshigotochushohojokindocumentshomepage_youkou2023.pdf",
      },
    ],
  },
  {
    id: "nerima",
    area: "練馬区",
    pref: "東京都",
    name: "ホームページ作成費補助金",
    operator: "練馬ビジネスサポートセンター",
    rate: [1, 2],
    cap: 50_000,
    covers: { fresh: true, renewal: false },
    who: "ホームページをまだ持っていない、区内の会社・個人事業主",
    order: "before",
    first: "見積書を取った時点で申請する（契約・支払いは、交付の決定のあと）",
    opensOn: "2026-04-01",
    opensNote: "開始の日は案内に書かれていない",
    closesOn: "2027-03-12",
    closesNote: "3月12日までに、公開・支払い・実績報告を終える。35件の予定で、数に達すると終わる",
    desk: "練馬ビジネスサポートセンター",
    tel: "03-6757-2020",
    sources: [
      { label: "練馬ビジネスサポートセンター「ネリサポの補助金」", href: "https://www.nerima-idc.or.jp/bsc/yuushi/hojokin.html" },
      { label: "同「ホームページ作成費補助金」の案内（PDF）", href: "https://www.nerima-idc.or.jp/bsc/docs/hp-annnaiR8.pdf" },
    ],
  },
  {
    id: "suginami",
    area: "杉並区",
    pref: "東京都",
    name: "創業スタートアップ助成（ホームページ等作成助成）",
    rate: [2, 3],
    cap: 200_000,
    covers: { fresh: true, renewal: false },
    who: "2026年4月から9月に創業し、商店会に加盟する人（商店会の区域に事業所がある場合）",
    order: "before",
    first: "見積書や商店会への加盟の書類をそろえて申請する",
    opensOn: "2026-10-01",
    closesOn: "2027-03-31",
    closesNote: "第2回の期限は11月30日だったが、12月18日の区の案内では、ホームページの分は受付を続けている（予算に達すると終わる）",
    desk: "杉並区 産業振興センター 就労・経営支援係",
    tel: "03-5347-9077",
    sources: [
      { label: "杉並区「創業スタートアップ助成事業」", href: "https://www.city.suginami.tokyo.jp/s121/1793.html" },
      { label: "杉並区「創業スタートアップ助成 募集要項」（PDF）", href: "https://www.city.suginami.tokyo.jp/documents/1793/r8startup_bosyuyoko_1.pdf" },
    ],
  },
  {
    id: "suginami-digital",
    area: "杉並区",
    pref: "東京都",
    name: "中小企業等デジタル化推進事業助成",
    rate: [2, 3],
    cap: 500_000,
    capNote: "従業員の少ない小規模の会社・個人は、割合が4分の3",
    covers: { fresh: true, renewal: true },
    coversNote: "買い替えやバージョンアップは対象外。作り直しが対象になるかは、区に確かめる",
    who: "本店（個人は主な事業所）が区内にあり、区内で1年以上事業をしている会社・個人事業主",
    order: "before",
    first: "作る前に、区のフォームか郵送で申請する",
    opensOn: "2026-06-01",
    closesOn: "2026-10-30",
    endedOn: "2026-09-28",
    endedNote: "予算に達して、期限の1か月前に終了",
    desk: "杉並区 産業振興センター 就労・経営支援係",
    tel: "03-5347-9077",
    sources: [{ label: "杉並区「中小企業等デジタル化推進事業助成」", href: "https://www.city.suginami.tokyo.jp/s121/news/25089.html" }],
  },
  {
    id: "chuo",
    area: "中央区",
    pref: "東京都",
    name: "中小企業ホームページ作成費補助金",
    rate: [1, 2],
    cap: 300_000,
    capNote: "創業1年未満の人と、これから創業する人は、割合が3分の2",
    covers: { fresh: true, renewal: true },
    who: "区内で1年以上事業をしている会社・個人事業主と、区内で創業する人",
    order: "before",
    first: "作る前に、区のフォームから申請する。ホームページの制作が主な仕事の会社に、直接頼む",
    opensOn: "2026-05-01",
    closesOn: "2027-01-29",
    endedOn: "2026-10-05",
    endedNote: "下半期の分は10月1日に始まり、10月5日の区のお知らせでは、もう終わっている",
    desk: "中央区 商工観光課 中小企業振興係",
    tel: "03-3546-5487",
    sources: [{ label: "中央区「中小企業のホームページ作成費用を補助します」", href: "https://www.city.chuo.lg.jp/a0016/shigoto/kigyoushien/hojokin/shoukan.html" }],
  },
  {
    id: "toshima",
    area: "豊島区",
    pref: "東京都",
    page: "/area/toshima",
    name: "経営安定支援事業補助金（経営安定コース）",
    rate: [1, 2],
    cap: 150_000,
    covers: { fresh: true, renewal: true },
    who: "区内で3か月以上事業をしている会社・個人事業主",
    order: "before",
    first: "事前申請をしてから、交付の申請をする",
    opensOn: "2026-05-11",
    closesOn: "2026-11-27",
    endedOn: "2026-11-11",
    endedNote: "予算の上限に達して終了",
    desk: "豊島区 産業振興課 創業・経営支援グループ",
    tel: "03-4566-2742",
    sources: [{ label: "豊島区「経営安定コース」", href: "https://www.city.toshima.lg.jp/584/machizukuri/sangyo/kigyo/019174.html" }],
  },
  {
    id: "toshima-startup",
    area: "豊島区",
    pref: "東京都",
    page: "/area/toshima",
    name: "開業支援事業補助金（開業支援コース）",
    rate: [2, 3],
    cap: 200_000,
    covers: { fresh: true, renewal: true },
    who: "創業から3か月以上5年未満で、区の創業支援の証明書を受けた会社・個人事業主",
    order: "before",
    first: "としまビジネスサポートセンターで、補助金の相談を受ける",
    opensOn: "2026-05-11",
    closesOn: "2027-01-22",
    endedOn: "2026-11-27",
    endedNote: "申請に必要な事前の相談が11月27日で終わった。相談を済ませた人の申請は、2027年1月22日まで",
    desk: "豊島区 産業振興課",
    tel: "03-4566-2742",
    sources: [{ label: "豊島区「開業支援コース」", href: "https://www.city.toshima.lg.jp/584/machizukuri/sangyo/kigyo/019176.html" }],
  },
  {
    id: "taito",
    area: "台東区",
    pref: "東京都",
    page: "/area/taito",
    name: "販路開拓支援",
    operator: "台東区産業振興事業団",
    rate: [1, 2],
    cap: 300_000,
    covers: { fresh: true, renewal: true },
    who: "本店（個人は事業所）と営業の本拠が区内にある会社・個人事業主。書類の審査がある",
    order: "before",
    first: "申請の前にエントリーをする。着手は、助成の決定のあと",
    opensOn: "2026-04-01",
    closesOn: "2026-08-31",
    endedNote: "春の募集と、8月の追加募集があった",
    desk: "台東区産業振興事業団 経営支援課",
    tel: "03-6701-8794",
    sources: [
      { label: "台東区産業振興事業団「販路開拓支援」", href: "https://taito-sangyo.jp/2026/03/27/hanro-3/" },
      { label: "同「（追加募集）販路開拓支援」", href: "https://taito-sangyo.jp/tuika_hanro/" },
    ],
  },
  {
    id: "sumida",
    area: "墨田区",
    pref: "東京都",
    page: "/area/sumida",
    name: "商店魅力アップ支援事業",
    rate: [1, 2],
    cap: 500_000,
    capNote: "商店会に入っている店は、割合が3分の2",
    covers: { fresh: false, renewal: true },
    who: "区内で1年以上続けて店を開いている、小売・飲食・サービスなどの商店（チェーン店を除く）",
    order: "before",
    first: "5月に応募し、すみだビジネスサポートセンターと一緒に経営プランを作る",
    opensOn: "2026-05-11",
    closesOn: "2026-05-29",
    desk: "墨田区 産業振興課",
    tel: "03-5608-6187",
    sources: [{ label: "墨田区「商店魅力アップ支援事業」", href: "https://www.city.sumida.lg.jp/sangyo_jigyosya/sangyo/koten_sien/miryokuup.html" }],
  },
  {
    id: "minato",
    area: "港区",
    pref: "東京都",
    name: "創業・スタートアップ支援事業補助金（ホームページ作成費）",
    rate: [2, 3],
    cap: 300_000,
    covers: { fresh: true, renewal: false },
    who: "区内で創業して2年未満の会社・個人事業主",
    order: "before",
    first: "区の商工相談を3〜4回受けて、創業計画書を作る",
    opensOn: "2026-04-01",
    closesOn: "2027-01-15",
    endedOn: "2026-11-27",
    endedNote: "申請に必要な初回の面談が、定数に達して終わった。面談を済ませた人の申請は、2027年1月15日まで",
    desk: "港区 産業振興課 経営支援係",
    tel: "03-6435-4620",
    sources: [{ label: "港区立産業振興センター「創業・スタートアップ支援事業補助金」", href: "https://minato-sansin.com/sougyostartupsien/" }],
  },
  {
    id: "setagaya",
    area: "世田谷区",
    pref: "東京都",
    name: "中小事業者経営支援補助金（ITを活用した販路拡大支援）",
    rate: [1, 2],
    cap: 200_000,
    covers: { fresh: true, renewal: true },
    who: "区内に本店か支店の登記があり区内で活動している会社、主な事業所が区内にある個人",
    order: "before",
    first: "交付の決定を受けてから契約する（先着30件ほど）",
    opensOn: "2026-06-01",
    opensNote: "募集要項の日付は6月1日",
    closesOn: "2027-02-26",
    endedOn: "2026-12-27",
    endedNote: "予算の上限に達して終了（日付は案内に書かれていない）",
    desk: "世田谷区 経済課",
    tel: "03-3411-6644",
    sources: [
      { label: "世田谷区「中小事業者経営支援補助金」", href: "https://www.city.setagaya.lg.jp/03647/11321.html" },
      { label: "世田谷区「中小事業者経営支援補助金 募集要項」（PDF）", href: "https://www.city.setagaya.lg.jp/documents/11321/r8_youkou.pdf" },
    ],
  },
  {
    id: "nakano",
    area: "中野区",
    pref: "東京都",
    name: "経営力強化支援事業補助金（創業期の広報力強化支援）",
    rate: [1, 2],
    cap: 200_000,
    capNote: "ほかの支援メニューと合わせて20万円まで",
    covers: { fresh: true, renewal: true },
    who: "創業から5年未満の、区内の会社・個人事業主（ホームページを外国語にも対応させる費用は、創業5年を過ぎていても対象）",
    order: "before",
    first: "契約・発注・支払いの前に申請する",
    opensOn: "2026-04-01",
    closesOn: "2027-01-31",
    endedOn: "2026-12-22",
    endedNote: "予算の上限に達して終了",
    desk: "中野区 産業振興課 中小企業支援係",
    tel: "03-3228-8729",
    sources: [
      { label: "中野区「経営力強化支援事業補助金」", href: "https://www.city.tokyo-nakano.lg.jp/jigyosha/sangyoshinko/josei/chusho_r8keieiryoku.html" },
      {
        label: "中野区「経営力強化支援事業補助金 応募要項」（PDF）",
        href: "https://www.city.tokyo-nakano.lg.jp/jigyosha/sangyoshinko/josei/chusho_r8keieiryoku.files/R8ouboyoukou.pdf",
      },
    ],
  },
  {
    id: "itabashi",
    area: "板橋区",
    pref: "東京都",
    name: "中小企業魅力向上支援（魅力発信支援）",
    operator: "板橋区産業振興公社",
    rate: [1, 2],
    cap: 500_000,
    capNote: "専門家の派遣などを受けると、割合が3分の2になることがある",
    covers: { fresh: true, renewal: true },
    who: "区内でおおむね1年以上事業をしている会社・個人事業主",
    order: "before",
    first: "着手の前に申請し、交付の決定を受ける",
    opensOn: "2026-04-01",
    closesOn: "2027-02-28",
    endedOn: "2026-12-27",
    endedNote: "魅力発信支援の受付は終了（日付は案内に書かれていない）。いまは展示会への出展の支援だけを受け付けている",
    desk: "板橋区産業振興公社 販路拡大・技術支援グループ",
    tel: "03-3579-2191",
    sources: [
      { label: "板橋区産業振興公社「中小企業魅力向上支援包括補助事業助成金」", href: "https://itabashi-kohsha.com/subsidies/d3seuwxb5vxzc6ow.html" },
    ],
  },
  {
    id: "shibuya",
    area: "渋谷区",
    pref: "東京都",
    name: "店舗開業支援補助金（渋谷Local Street Project）",
    rate: [4, 5],
    cap: 2_500_000,
    capNote: "工事・設備・広告の費用を合わせた上限。ホームページは、広告費（はじめの制作費だけ）に入る",
    covers: { fresh: true, renewal: false },
    who: "区内で新しく店を開く人（申請の時点で開業前か、開業から10年未満）。来店の多い業種だけ。審査と面接がある",
    order: "before",
    first: "物件を決めてから、必要な書類をそろえてメールで申し込む（契約は、交付の決定のあと）",
    opensOn: "2026-04-15",
    closesOn: "2026-08-31",
    endedNote: "4〜6月と7〜8月の2回の募集で、合わせて10件ほど",
    desk: "渋谷区 産業観光課 産業振興係",
    tel: "03-3463-1762",
    sources: [
      {
        label: "渋谷区「店舗開業支援補助金～渋谷Local Street Project～」",
        href: "https://www.city.shibuya.tokyo.jp/jigyosha/shoko-rodo-sodan/akitempo-kassei-pj/akitempo.html",
      },
    ],
  },
  {
    id: "matsudo",
    area: "松戸市",
    pref: "千葉県",
    page: "/area/chiba",
    name: "中小企業デジタル化チャレンジ補助金（ウェブサイト制作費）",
    rate: [2, 3],
    cap: 250_000,
    covers: { fresh: true, renewal: true },
    who: "市内で1年以上営業し、税務の申告を1期以上終えた会社・個人事業主",
    order: "before",
    first: "事前相談書を市にメールで送り、専門家の無料相談を受ける",
    opensOn: "2026-04-01",
    closesOn: "2027-02-26",
    desk: "松戸市 商工振興課",
    tel: "047-711-6377",
    sources: [
      { label: "松戸市「中小企業デジタル化チャレンジ補助金」", href: "https://www.city.matsudo.chiba.jp/jigyosya/syoukougyou/dx-charenji.html" },
      { label: "松戸市「同補助金 申請要領」（PDF）", href: "https://www.city.matsudo.chiba.jp/jigyosya/syoukougyou/dx-charenji.files/r8dejinew.pdf" },
    ],
  },
  {
    id: "kashiwa",
    area: "柏市",
    pref: "千葉県",
    page: "/area/chiba",
    name: "創業者応援事業補助金（広報費）",
    rate: [1, 2],
    cap: 500_000,
    capNote: "家賃や内装の費用と合わせて50万円まで。対象の費用の3分の1以上を、広報に使う",
    covers: { fresh: true, renewal: true },
    who: "市内ではじめて創業する人で、市が定める創業のセミナーなどを修了した人",
    order: "before",
    first: "柏商工会議所か柏市沼南商工会に相談してから申請する",
    opensOn: "2026-08-17",
    closesOn: "2026-10-30",
    desk: "柏市 商工観光課",
    tel: "04-7128-4780",
    sources: [{ label: "柏市「創業支援に係る補助金」", href: "https://www.city.kashiwa.lg.jp/shoko/sougyou/sougyou-hojokin.html" }],
  },
];

/** ホームページを作る費用そのものの補助が、調べた範囲で見つからなかった区と、代わりに使えるもの */
export const WARDS_WITHOUT: { area: string; page?: string; note: string; source: Source }[] = [
  {
    area: "千代田区",
    note: "展示会への出展の費用の補助がある。ホームページの制作は対象に書かれていない。",
    source: { label: "千代田区「中小企業販路拡大事業支援補助」", href: "https://www.city.chiyoda.lg.jp/koho/shigoto/jigyosho/josei/hanrokakudai.html" },
  },
  {
    area: "新宿区",
    note: "支援施策の冊子に、ホームページの制作の補助は載っていない。商店会のホームページの支援はある。",
    source: { label: "新宿区の中小企業向け支援ガイド（PDF）", href: "https://www.city.shinjuku.lg.jp/content/000252968.pdf" },
  },
  {
    area: "文京区",
    note: "支援施策の冊子に、ホームページの制作の補助は載っていない。",
    source: { label: "文京区の中小企業サポートブック（PDF）", href: "https://www.city.bunkyo.lg.jp/documents/4992/2026sapo-to.pdf" },
  },
  {
    area: "品川区",
    note: "助成金の一覧に、ホームページの制作の助成は載っていない。",
    source: { label: "品川区の助成金の一覧", href: "https://www.mics.city.shinagawa.tokyo.jp/joseikin/index.html" },
  },
  {
    area: "目黒区",
    note: "区の創業塾を修了した人向けの創業補助（上限50万円・募集は8〜9月ごろ）がある。ホームページの費用が対象に入るかは、区に確かめる。",
    source: { label: "目黒区「中小企業のための支援のご案内」（PDF）", href: "https://www.city.meguro.tokyo.jp/documents/4071/reiwahatinenndopannhuretto.pdf" },
  },
  {
    area: "大田区",
    note: "費用の補助ではなく、デザインの相談員がホームページやPRの道具づくりを手伝う「PiOデザイン工房」がある。",
    source: { label: "大田区産業振興協会（PiO）の支援の一覧", href: "https://www.pio-ota.jp/management_founding/" },
  },
  {
    area: "北区",
    page: "/area/kita",
    note: "デジタル化の補助（上限300万円）はあるが、「ホームページ作成費用単体」は対象外と書かれている。",
    source: { label: "北区「中小企業デジタル化等支援事業補助金」", href: "https://www.city.kita.lg.jp/business/business-support/1011552/1019180.html" },
  },
];

/** 国と東京都の制度（区の補助が使えない・終わったときに比べる） */
export const NATIONAL_SOURCES = {
  jizoku: {
    label: "ミラサポplus「令和8年度 小規模事業者持続化補助金のポイント」",
    href: "https://mirasapo-plus.go.jp/hint/33462/",
  },
  jizokuGuide: {
    label: "小規模事業者持続化補助金（第20回）公募要領（PDF）",
    href: "https://mirasapo-plus.go.jp/wordpress/wp-content/uploads/2026/05/27181402/r6_koubover7_ip20.pdf",
  },
  tokyoStartup: {
    label: "東京都中小企業振興公社「創業助成事業」募集要項（PDF）",
    href: "https://startup-station.jp/wp-content/uploads/r8_2_bosyuyoko_sogyojosei_20260616.pdf",
  },
  sumidaWarning: {
    label: "墨田区「デジタル技術活用支援補助金」（勧誘への注意）",
    href: "https://www.city.sumida.lg.jp/sangyo_jigyosya/sangyo/hojokin_joseikin/smddigital.html",
  },
} satisfies Record<string, Source>;

export interface WebsiteProgramStatus {
  open: boolean;
  /** 「受付中」「今年度は終了」 */
  label: string;
  /** 「1月29日（金）まで」など */
  until: string;
}

/** その日の受付の状況 */
export function programStatus(p: WebsiteProgram, today: string): WebsiteProgramStatus {
  if (today < p.opensOn) return { open: false, label: "受付の前", until: `${jaDate(p.opensOn)}から` };
  if (p.endedOn && today >= p.endedOn) return { open: false, label: "2026年度は終了", until: p.endedNote ?? "" };
  if (today > p.closesOn) return { open: false, label: "2026年度は終了", until: p.endedNote ?? `${jaDate(p.closesOn, false)}で終わりました` };
  return { open: true, label: "受付中", until: p.closesNote ?? `${jaDate(p.closesOn)}まで` };
}

/** 手引きのページの「受付の状況」の箱（StatusBox）に渡す形 */
export function programBox(p: WebsiteProgram, today: string): ProgramStatus {
  const s = programStatus(p, today);
  if (today < p.opensOn) return { state: "before", label: "受付の前", note: `${jaDate(p.opensOn)}に始まります。` };
  if (!s.open) {
    return {
      state: "closed",
      label: "2026年度の受付は終わりました",
      note: `${s.until}。下の内容は2026年度のものです。次の年度の金額や条件は変わることがあるので、公式の発表を確かめてからお進みください。`,
    };
  }
  // 期限まで1か月を切ったら、色を変えて知らせる
  const left = (Date.parse(p.closesOn) - Date.parse(today)) / 86_400_000;
  return {
    state: left <= 31 ? "closing" : "open",
    label: `受付中（${jaDate(p.closesOn)}まで）`,
    note: p.closesNote ? `${p.closesNote}。` : "予算の額に達すると、期限の前でも終わります。",
  };
}

/** いま申し込める制度と、今年度は終わった制度に分ける */
export function splitPrograms(today: string): { open: WebsiteProgram[]; ended: WebsiteProgram[] } {
  const open = WEBSITE_PROGRAMS.filter((p) => programStatus(p, today).open);
  return { open, ended: WEBSITE_PROGRAMS.filter((p) => !open.includes(p)) };
}

/** 区の数（同じ区に2つの制度があっても1つと数える） */
export const countAreas = (list: { area: string }[]) => new Set(list.map((p) => p.area)).size;

export const programById = (id: string): WebsiteProgram => {
  const hit = WEBSITE_PROGRAMS.find((p) => p.id === id);
  if (!hit) throw new Error(`制度がありません：${id}`);
  return hit;
};
