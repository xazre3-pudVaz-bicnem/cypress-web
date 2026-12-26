/**
 * 補助の割合・上限の計算と、金額の書き方。
 * 画面側の計算の道具（"use client"）からも読むので、制度のデータ（websitePrograms.ts）とは分けて、小さいままにしておく。
 */
export type Rate = readonly [number, number];

/** [1, 2] → 「2分の1」 */
export const fraction = ([n, d]: Rate) => `${d}分の${n}`;

/** 200000 → 「20万円」 */
export const man = (yen: number) => `${(yen / 10_000).toLocaleString("ja-JP")}万円`;

/** 補助の目安（費用×割合。千円未満は切り捨て、上限まで） */
export function estimate(p: { rate: Rate; cap: number }, cost: number): number {
  if (!Number.isFinite(cost) || cost <= 0) return 0;
  return Math.min(Math.floor((cost * p.rate[0]) / p.rate[1] / 1000) * 1000, p.cap);
}

/** 上限に届く費用（円。千円未満は切り上げ） */
export function costForCap(p: { rate: Rate; cap: number }): number {
  return Math.ceil((p.cap * p.rate[1]) / p.rate[0] / 1000) * 1000;
}
