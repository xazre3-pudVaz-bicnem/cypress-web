/**
 * 食べ物・飲み物の、2027年4月からの税込価格の計算（/web-design/food-tax-2027 の道具で使う）。
 * 8%→1%。1円未満の扱いは、お店が選ぶ（価格の表示に決まりは無い）。
 */
export type PriceBase = "taxIncluded" | "taxExcluded";
export type Rounding = "floor" | "round" | "ceil";

export interface PriceRow {
  name: string;
  /** いまの税込（8%） */
  now: number;
  /** 2027年4月からの税込（1%） */
  next: number;
  /** 品名から、10%のままと分かるもの（価格は変わらない） */
  same: boolean;
}

/** 貼り付けられる行の数。多すぎると画面が重くなるので、ここで止める */
export const MAX_ROWS = 300;

const NUMBER = /\d[\d,]*(?:\.\d+)?/g;

/** 1行から、品名と価格を読む。「円」の付いた数字・「¥」のあとの数字を先に見て、無ければ、いちばん後ろの数字を価格とみなす */
export function parseLine(line: string): { name: string; price: number } | null {
  const text = line.normalize("NFKC").replace(/\t/g, " ").trim();
  const found = [...text.matchAll(NUMBER)];
  if (found.length === 0) return null;
  const at = (m: RegExpMatchArray) => m.index ?? 0;
  const yen = found.filter((m) => /^\s*円/.test(text.slice(at(m) + m[0].length)) || /[¥\\]\s*$/.test(text.slice(0, at(m))));
  const hit = yen.at(-1) ?? found[found.length - 1];
  const price = Number(hit[0].replace(/,/g, ""));
  if (!(price > 0) || price >= 1e9) return null;
  // 品名は、最初の価格の前まで（「弁当 700円（税込756円）」なら「弁当」）。前に無ければ、価格の後ろ（「¥540 のり弁当」）
  const cut = yen[0] ?? hit;
  const before = text
    .slice(0, at(cut))
    .replace(/[¥\\(:・…\-\s]+$/, "")
    .replace(/(税込|税抜|本体)$/, "")
    .trim();
  const name = before || text.slice(at(hit) + hit[0].length).replace(/^\s*円?[\s:・)]*/, "").trim();
  return { name, price };
}

/**
 * 品名から、10%のままと分かるもの。お酒、別に受け取る送料、レジ袋など、店内での飲食。
 * 「送料込み」の食品（全体が食品の税率）や、ワイン煮・酒かす・甘酒・ノンアルコールのような食べ物・飲み物は、含めない。
 */
const TEN_PERCENT =
  /ビール|発泡酒|ワイン|シャンパン|日本酒|清酒|地酒|冷酒|焼酎|泡盛|ウイスキー|ウィスキー|ブランデー|ハイボール|サワー(?!ドウ|ブレッド|クリーム)|チューハイ|酎ハイ|梅酒|果実酒|リキュール|純米(?:大?吟醸|酒)|大吟醸|本みりん|送料(?!込|無料)|配送料|配達料|レジ袋|紙袋|買い物袋|手提げ袋|保冷剤|保冷バッグ|ラッピング|店内(?!調理|製造|仕込)|イートイン/;
const STILL_FOOD = /ノンアル|アルコール(?:フリー|ゼロ|0)|煮|蒸|焼き|漬|粕|かす|酢|ビネガー|酵母|ケーキ|ゼリー|チョコ|まんじゅう|饅頭|ソース|ドレッシング|クリーム|おつまみ/;

export function staysTenPercent(name: string): boolean {
  return TEN_PERCENT.test(name) && !STILL_FOOD.test(name);
}

const ROUND: Record<Rounding, (n: number) => number> = {
  // 掛け算・割り算の小さな誤差で、1円ずれないようにする
  floor: (n) => Math.floor(n + 1e-6),
  round: (n) => Math.round(n + 1e-6),
  ceil: (n) => Math.ceil(n - 1e-6),
};

export function convertPrice(price: number, base: PriceBase, rounding: Rounding, same = false): { now: number; next: number } {
  const r = ROUND[rounding];
  if (same) {
    const now = base === "taxIncluded" ? price : r((price * 110) / 100);
    return { now, next: now };
  }
  return base === "taxIncluded" ? { now: price, next: r((price * 101) / 108) } : { now: r((price * 108) / 100), next: r((price * 101) / 100) };
}

/** 貼り付けた文章から、価格の表を作る。読めなかった行の数も返す */
export function convertPrices(text: string, base: PriceBase, rounding: Rounding): { rows: PriceRow[]; skipped: number; over: number } {
  const lines = text.split(/\r?\n/).filter((l) => l.trim() !== "");
  const rows: PriceRow[] = [];
  let skipped = 0;
  for (const line of lines.slice(0, MAX_ROWS)) {
    const parsed = parseLine(line);
    if (!parsed) {
      skipped += 1;
      continue;
    }
    const same = staysTenPercent(parsed.name);
    rows.push({ name: parsed.name, ...convertPrice(parsed.price, base, rounding, same), same });
  }
  return { rows, skipped, over: Math.max(lines.length - MAX_ROWS, 0) };
}
