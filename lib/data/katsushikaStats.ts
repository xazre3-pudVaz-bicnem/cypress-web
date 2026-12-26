import type { Source } from "@/lib/data/katsushikaPrograms";

/**
 * 葛飾区の会社・お店・駅の数字。
 * 区の統計書（毎年12月ごろに新しい版が出る）に載っている、国の調査と鉄道会社の数字を写したもの。
 * 新しい版が出たら、下の表の番号で探して直し、確かめた日も直す。店の数は、国の経済センサス（おおむね5年ごと）の結果が出るまで変わらない。
 */
export const STATS_CHECKED_AT = "2026-12-27";

const WARD = "https://www.city.katsushika.lg.jp";

export const STATS_SOURCES = {
  book: { label: "葛飾区統計書 第70回（令和8年刊行）｜葛飾区", href: `${WARD}/information/1000083/1005977/1027210/1044508.html` },
  census: { label: "令和3年経済センサス－活動調査 集計結果｜葛飾区", href: `${WARD}/information/1000083/1005977/1028102/1028106/1034125.html` },
  tateishi: { label: "立石駅北口地区第一種市街地再開発事業｜葛飾区", href: `${WARD}/planning/1003609/1003628/1015071.html` },
} satisfies Record<string, Source>;

/** 事業所の数（統計書 4-2。2021年6月1日） */
export const WORKPLACES = { total: 15_883, upTo4: 9_672, from5to9: 2_899 } as const;

/** 昼と夜の人口（統計書 1-13。2020年10月1日の国勢調査） */
export const POPULATION = { night: 453_093, day: 376_832, leave: 129_419, come: 53_158 } as const;

/** 業種ごとの事業所の数（統計書 4-2・4-4・4-5。2021年6月1日） */
export const TRADES = {
  restaurants: 1_585,
  specialty: 501,
  pubs: 457,
  bars: 159,
  noodles: 127,
  cafes: 115,
  hairSalons: 403,
  barbers: 238,
  clinics: 312,
  dentists: 257,
  therapists: 271,
  cramSchools: 135,
  lessons: 199,
  construction: 1_342,
  interiors: 137,
  reforms: 102,
  painters: 62,
  facilities: 396,
  estateAgents: 199,
  accountants: 104,
  manufacturing: 2_329,
  metal: 560,
  plastic: 185,
  rubber: 159,
  leather: 147,
} as const;

/** 保健所に届け出のある美容所・理容所の数（統計書 18-12。2026年3月末） */
export const REGISTERED = { beauty: 722, barber: 278 } as const;

export interface StationArea {
  name: string;
  /** 飲食サービス業・小売業・生活関連サービス業の事業所の数 */
  food: number;
  retail: number;
  life: number;
  /** 北側・南側などの内訳（飲食の店） */
  split?: string;
  /** 1日に乗る人（駅の1日平均の乗車人員） */
  riders?: string;
}

/**
 * 駅の周りの商業地ごとの店の数（統計書 4-10「商業集積地区別」。2021年6月1日）と、1日平均の乗車人員（17-8）。
 * 北側と南側に分かれている駅は、足した数。乗車人員は、JRが2024年度、京成が2025年度。
 */
export const STATION_AREAS: StationArea[] = [
  { name: "亀有駅", food: 197, retail: 184, life: 86, split: "南側101・北側96", riders: "JR 39,909人" },
  { name: "新小岩駅", food: 178, retail: 155, life: 83, split: "南側125・北側53", riders: "JR 73,388人" },
  { name: "立石駅", food: 150, retail: 95, life: 60, split: "北側79・南側71", riders: "京成 18,362人" },
  { name: "金町駅", food: 145, retail: 139, life: 76, split: "北側85・南側60", riders: "JR 49,698人・京成 12,497人" },
  { name: "堀切菖蒲園駅", food: 82, retail: 75, life: 33, split: "南側46・北側36", riders: "京成 11,616人" },
  { name: "青砥駅", food: 81, retail: 94, life: 56, riders: "京成 26,048人" },
  { name: "高砂駅", food: 66, retail: 37, life: 43, split: "北側34・南側32" },
  { name: "お花茶屋駅（北側）", food: 38, retail: 48, life: 26, riders: "京成 17,524人" },
  { name: "アリオ亀有", food: 29, retail: 65, life: 9 },
  { name: "柴又駅", food: 25, retail: 62, life: 24, riders: "京成 4,642人" },
  { name: "四ツ木駅", food: 24, retail: 34, life: 18, split: "北側14・南側10", riders: "京成 9,830人" },
];
