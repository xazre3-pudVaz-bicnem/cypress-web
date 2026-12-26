import type { FinderArea } from "@/components/area/WardSubsidyFinder";
import { phrases } from "@/components/ui/Phrase";
import { WARDS_WITHOUT, WEBSITE_PROGRAMS, programStatus, type Pref } from "@/lib/data/websitePrograms";

/** 区の並び（総務省の市区町村コードの順） */
const WARDS = [
  "千代田区",
  "中央区",
  "港区",
  "新宿区",
  "文京区",
  "台東区",
  "墨田区",
  "江東区",
  "品川区",
  "目黒区",
  "大田区",
  "世田谷区",
  "渋谷区",
  "中野区",
  "杉並区",
  "豊島区",
  "北区",
  "荒川区",
  "板橋区",
  "練馬区",
  "足立区",
  "葛飾区",
  "江戸川区",
];
const CHIBA = ["松戸市", "柏市"];

/** 区を選ぶ道具（components/area/WardSubsidyFinder.tsx）に渡す形。サーバー側でだけ呼ぶ（制度のデータ全体を画面側に送らないため） */
export function finderAreas(today: string): FinderArea[] {
  const list: { area: string; pref: Pref }[] = [
    ...WARDS.map((area) => ({ area, pref: "東京都" as const })),
    ...CHIBA.map((area) => ({ area, pref: "千葉県" as const })),
  ];
  return list.map(({ area, pref }) => {
    const none = WARDS_WITHOUT.find((w) => w.area === area);
    const programs = WEBSITE_PROGRAMS.filter((p) => p.area === area).map((p) => {
      const s = programStatus(p, today);
      return {
        id: p.id,
        name: phrases(p.name),
        rate: p.rate,
        cap: p.cap,
        capNote: p.capNote,
        fresh: p.covers.fresh,
        renewal: p.covers.renewal,
        coversNote: p.coversNote,
        order: p.order,
        first: p.first,
        open: s.open,
        status: s.label,
        until: s.until,
        href: p.sources[0].href,
      };
    });
    if (!none && programs.length === 0) throw new Error(`区のデータがありません：${area}`);
    return {
      area,
      pref,
      page: programs.length ? WEBSITE_PROGRAMS.find((p) => p.area === area)?.page : none?.page,
      programs,
      none: none && { note: none.note, href: none.source.href },
    };
  });
}
