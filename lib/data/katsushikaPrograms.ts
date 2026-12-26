/**
 * 葛飾区の創業・ホームページに関わる制度の事実。
 * 区の公式ページと手引き、国税庁・日本政策金融公庫・Google のヘルプで確かめた内容だけを書く（出典は SOURCES）。
 *
 * 年度ごとに変わるので、毎年4月（区の新しい年度の案内が出たあと）に、出典を開いて直す。
 * 期限を過ぎたときの表示は、下の関数が日付から切り替える（使うページは revalidate = 86400 で1日ごとに作り直す）。
 */

/** 出典を開いて確かめた日 */
export const PROGRAMS_CHECKED_AT = "2026-12-26";

/** 日本時間の日付（YYYY-MM-DD） */
export function todayJst(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Tokyo" }).format(now);
}

/** 「2027年2月26日（金）」の形にする */
export function jaDate(iso: string, withYear = true): string {
  const [y, m, d] = iso.split("-").map(Number);
  const w = "日月火水木金土"[new Date(Date.UTC(y, m - 1, d)).getUTCDay()];
  return `${withYear ? `${y}年` : ""}${m}月${d}日（${w}）`;
}

export interface Source {
  label: string;
  href: string;
}

const WARD = "https://www.city.katsushika.lg.jp";

export const SOURCES = {
  hpSubsidy: { label: "葛飾区「ホームページ作成費補助」", href: `${WARD}/business/1000011/1034399/1004957.html` },
  hpSubsidyGuide: {
    label: "葛飾区「令和8年度 ホームページ作成費補助事業のご案内」（PDF）",
    href: `${WARD}/_res/projects/default_project/_page_/001/004/957/homepape_guide.pdf`,
  },
  hpSubsidyFaq: {
    label: "葛飾区「ホームページ作成費補助事業 よくあるお問合せ」（PDF）",
    href: `${WARD}/_res/projects/default_project/_page_/001/004/957/homepage_faq.pdf`,
  },
  digital: { label: "葛飾区「デジタル化支援事業費補助金」", href: `${WARD}/business/1000011/1034399/1032622/index.html` },
  itConsult: { label: "葛飾区「IT相談」", href: `${WARD}/business/1000011/1030233/1035681/1035686.html` },
  startup: { label: "葛飾区「創業支援」", href: `${WARD}/business/1000011/1030233/1034404.html` },
  startupSchool: { label: "葛飾区創業支援事業ホームページ「創業塾」", href: "https://sogyokatsushika.com/school/index.html" },
  loan: { label: "葛飾区「中小企業融資あっせん制度」", href: `${WARD}/business/1000011/1000071/1005375.html` },
  loanGuide: {
    label: "葛飾区「令和8年度 中小企業融資あっせん制度のご案内」（PDF）",
    href: `${WARD}/_res/projects/default_project/_page_/001/005/375/r8panhu.pdf`,
  },
  jfc: {
    label: "日本政策金融公庫「新規開業・スタートアップ支援資金」",
    href: "https://www.jfc.go.jp/n/finance/search/01_sinkikaigyou_m.html",
  },
  ntaOpen: {
    label: "国税庁「個人事業の開業届出・廃業届出等手続」",
    href: "https://www.nta.go.jp/taxes/tetsuzuki/shinsei/annai/shinkoku/annai/04.htm",
  },
  ntaBlue: {
    label: "国税庁「所得税の青色申告承認申請手続」",
    href: "https://www.nta.go.jp/taxes/tetsuzuki/shinsei/annai/shinkoku/annai/09.htm",
  },
  foodPermit: {
    label: "葛飾区「食品関係営業許可の申請について」",
    href: `${WARD}/online/1007359/1030292/1007374/1007410/1007415.html`,
  },
  beautySalon: { label: "葛飾区「美容所について」", href: `${WARD}/online/1007359/1030292/1007374/1007411/1025724.html` },
  barber: { label: "葛飾区「理容所について」", href: `${WARD}/online/1007359/1030292/1007374/1007411/1025441.html` },
  treatment: { label: "葛飾区「施術所・出張施術」", href: `${WARD}/online/1007359/1030292/1007374/1007413/1007537/index.html` },
  gbpOpening: {
    label: "Google ビジネス プロフィール ヘルプ「開業日を追加する」",
    href: "https://support.google.com/business/answer/9174409?hl=ja",
  },
  gbpReviewPolicy: {
    label: "Google マップ「禁止および制限されているコンテンツ」",
    href: "https://support.google.com/contributionpolicy/answer/7400114?hl=ja",
  },
} satisfies Record<string, Source>;

/** 区の担当の窓口（ホームページ補助・デジタル化補助・創業塾・融資あっせん） */
export const WARD_DESK = {
  name: "葛飾区 産業経済課 経営支援係",
  address: "青戸7-2-1 テクノプラザかつしか1階",
  tel: "03-3838-5556",
};

/** ホームページ作成費補助（令和8年度） */
export const HP_SUBSIDY = {
  fiscalYear: "令和8年度",
  opensOn: "2026-04-01",
  applyBy: "2027-02-26",
  /** 完成・支払い・実績報告書の提出まで、すべてこの日まで */
  reportBy: "2027-03-31",
  /** 補助の割合 */
  rate: 1 / 2,
  /** 上限（円） */
  caps: { japanese: 50_000, multilingual: 80_000, shop: 100_000, video: 20_000 },
} as const;

/** 補助の目安（対象の費用の2分の1、千円未満は切り捨て、上限まで） */
export function subsidyFor(costExTax: number, cap: number): number {
  if (!Number.isFinite(costExTax) || costExTax <= 0) return 0;
  return Math.min(Math.floor((costExTax * HP_SUBSIDY.rate) / 1000) * 1000, cap);
}

export interface ProgramStatus {
  state: "open" | "closing" | "closed" | "before";
  label: string;
  note: string;
}

/** ホームページ作成費補助の、その日の受付の状況 */
export function hpSubsidyStatus(today: string): ProgramStatus {
  const { opensOn, applyBy, reportBy, fiscalYear } = HP_SUBSIDY;
  if (today < opensOn) {
    return { state: "before", label: "受付の前", note: `${fiscalYear}の申請は、${jaDate(opensOn)}に始まります。` };
  }
  if (today > applyBy) {
    return {
      state: "closed",
      label: `${fiscalYear}の受付は終わりました`,
      note: `下の内容は${fiscalYear}のものです。次の年度の金額や条件は変わることがあるので、区の発表を確かめてからお進みください。`,
    };
  }
  if (today >= "2027-02-01") {
    return {
      state: "closing",
      label: `受付中（${jaDate(applyBy, false)}必着）`,
      note: `${jaDate(reportBy, false)}までに、完成・支払い・報告書の提出まで終える必要があります。これから作り始めるサイトは、間に合うかどうかを先に確かめてください。`,
    };
  }
  return {
    state: "open",
    label: `受付中（${jaDate(applyBy)}必着）`,
    note: `受付順で、区の予算がなくなると、期限の前でも終わります。${jaDate(reportBy, false)}までに、完成・支払い・報告書の提出まで終える必要があります。`,
  };
}

/** 創業塾（特定創業支援等事業）の、これから申し込める回 */
export const STARTUP_SCHOOL = {
  round: "第11回（令和8年度の最後の回）",
  applyFrom: "2027-01-04",
  dates: ["2027-02-14", "2027-02-21", "2027-02-28", "2027-03-07", "2027-03-14", "2027-03-28"],
  time: "9時30分〜12時30分",
  place: "カナマチぷらっと（金町6-5-1 ベルトーレ金町3階）",
  seats: "先着20人",
  childcare: "1歳から小学校に上がる前のお子さん4人まで、預かりがあります",
};

/** 創業入門セミナー（考え始めた人向け。創業塾の証明の対象にはならない） */
export const INTRO_SEMINAR = {
  date: "2027-01-19",
  time: "18時30分〜20時30分",
  place: "テクノプラザかつしか3階（青戸7-2-1）",
  seats: "先着30人",
};

/** 創業塾の、その日の受付の状況 */
export function startupSchoolStatus(today: string): ProgramStatus {
  const { applyFrom, dates } = STARTUP_SCHOOL;
  if (today < applyFrom) {
    return { state: "before", label: `${jaDate(applyFrom, false)}9時から申し込み`, note: "オンラインの申し込みで、先着順です。" };
  }
  if (today < dates[0]) {
    return { state: "open", label: "申し込み受付中（先着順）", note: "定員に達すると締め切られます。空きは、区の申し込みページで確かめてください。" };
  }
  return {
    state: "closed",
    label: "令和8年度の申し込みは終わりました",
    note: "令和8年度は、4月から11回開かれました。次の年度の日程は、区のページで確かめてください。",
  };
}

/** 起業家支援融資と創業支援融資（令和8年度） */
export const STARTUP_LOANS = {
  limit: "2,000万円",
  term: "運転資金6年以内・設備資金8年以内",
  grace: "12か月以内",
  guaranteeSupport: "30万円まで",
  /** 創業支援融資を扱う金融機関 */
  banks: ["亀有信用金庫", "東栄信用金庫", "東京東信用金庫", "青和信用組合"],
};
