/**
 * LINE公式アカウントのプラン（税別）。2026-12-27 に LINEヤフーの案内（lib/data/serviceGuides/common.ts の S.linePlan）で確かめた。
 * スタンダードで30,000通を超えた分の単価は、送る数で変わるので書かない（公式の表を案内する）。
 * 画面側の計算の道具（components/shared/LinePlanCalculator.tsx）も読むので、文章のデータとは分けて置く
 */
export const LINE_PLANS = [
  { name: "コミュニケーションプラン", fee: 0, messages: 200 },
  { name: "ライトプラン", fee: 5000, messages: 5000 },
  { name: "スタンダードプラン", fee: 15000, messages: 30000 },
] as const;
