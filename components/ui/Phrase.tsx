import type { ReactNode } from "react";
import { loadDefaultJapaneseParser } from "budoux";
import { Chunks } from "@/components/ui/Chunks";

/**
 * 日本語の見出しを文節ごとに区切り、語の途中では折り返さないようにする。
 *   「補助金の試算と見積もりの診断」→「補助金の」「試算と」「見積もりの」「診断」
 * 区切った1つずつを inline-block（.ib）にするので、折り返しは必ず文節の間で起きる。
 *
 * - 区切りは BudouX（文節を見分ける小さな辞書）で、サーバー側で行う。ブラウザに JS は送らない。
 *   このファイルを "use client" のコンポーネントから読み込まないこと（辞書がブラウザ側に入ってしまう）。
 *   "use client" の部品では、区切った結果（phrases()）をサーバー側から渡し、Chunks（components/ui/Chunks.tsx）で並べる。
 * - 使うのは、見出し・カードの題名・ボタンなどの短い文字。本文の段落には使わない。
 *   （CSS の `word-break: auto-phrase` は Chrome だけに効く。iPhone の Safari では、包まないと「見積／もり」のように語の途中で折れる）
 * - 文字列・数（と、それだけの並び）を区切る。要素が混ざっていれば、そのまま返す。
 */
const parser = loadDefaultJapaneseParser();
/** 単語の辞書（Node に標準で入っている）。BudouX の区切りが単語の途中に来ていないかを、これでも確かめる */
const dictionary = new Intl.Segmenter("ja", { granularity: "word" });

/** 一度区切った文字は覚えておく（フッターのリンクなど、全ページに同じ文字が出るため） */
const memo = new Map<string, string[]>();

export function phrases(text: string): string[] {
  const hit = memo.get(text);
  if (hit) return hit;
  const parts = splitPhrases(text);
  memo.set(text, parts);
  return parts;
}

function splitPhrases(text: string): string[] {
  const chunks: string[] = [];
  for (const c of parser
    .parse(text)
    .flatMap((chunk) => chunk.split(/(?<=・)|(?<=[／/｜〜～×])|(?<=\s)(?=\S)|(?=[（【［])/))
    .filter((c) => c !== "")) {
    // 空白だけの区切りは、前の文節の後ろに付ける（空の塊を作らない）
    if (!c.trim() && chunks.length) chunks[chunks.length - 1] += c;
    else if (chunks.length === 1 && !chunks[0].trim()) chunks[0] += c;
    else chunks.push(c);
  }

  // 途中で区切ってはいけない語の範囲（文字の位置）
  const keep = wordRanges(text);
  for (const word of KEEP) {
    for (let at = text.indexOf(word); at !== -1; at = text.indexOf(word, at + 1)) keep.push([at, at + word.length]);
  }

  const out: string[] = [];
  let pos = 0; // いま見ている文節の、先頭の文字の位置
  for (const c of chunks) {
    const prev = out[out.length - 1];
    if (prev !== undefined) {
      const insideWord = (/[0-9A-Za-z.,]$/.test(prev) && /^[0-9A-Za-z.,%]/.test(c)) || (/[0-9A-Za-z]\/$/.test(prev) && /^[0-9A-Za-z]/.test(c));
      const range = /[0-9][〜～]$/.test(prev) && /^[0-9]/.test(c);
      const numbering = /^[0-9]{1,2}\.\s$/.test(prev);
      const badStart = /^(?:[、。，．・：；）」』】〕？！ー〜～％／｜/─]|など)/.test(c);
      const badEnd = /[（「『【〔]$/.test(prev);
      const insideKeep = keep.some(([from, to]) => from < pos && pos < to);
      if (insideWord || range || numbering || badStart || badEnd || insideKeep || insideCompoundVerb(prev, c)) {
        out[out.length - 1] = prev + c;
        pos += c.length;
        continue;
      }
    }
    out.push(c);
    pos += c.length;
  }
  // 空白で区切ったために、助詞だけ（ひらがな1〜2字と、句読点）が離れたときは、前に戻す（「Google の」「LINE で」）
  for (let i = out.length - 1; i > 0; i--) {
    if (/\s$/.test(out[i - 1]) && /^[ぁ-ゖ]{1,2}[、。]?\s*$/.test(out[i])) {
      out[i - 1] += out[i];
      out.splice(i, 1);
    }
  }
  return out.flatMap(splitLong);
}

/** 文字の幅の目安（全角＝1、半角＝0.55） */
const widthOf = (text: string) => [...text].reduce((n, ch) => n + (/[ -~]/.test(ch) ? 0.55 : 1), 0);

/**
 * スマホのカードや表の幅に、1つでは収まらない長い文節は、カタカナと漢字の境目で分ける
 * （「Googleビジネスプロフィール運用支援」→「Googleビジネスプロフィール」「運用支援」）。
 */
function splitLong(chunk: string): string[] {
  if (widthOf(chunk) <= 14) return [chunk];
  const middle = widthOf(chunk) / 2;
  const at = [...chunk.matchAll(/(?<=[ァ-ヶー])(?=[一-龠])/g)]
    .map((m) => m.index)
    .filter((i) => widthOf(chunk.slice(0, i)) >= 4 && widthOf(chunk.slice(i)) >= 3)
    .sort((a, b) => Math.abs(widthOf(chunk.slice(0, a)) - middle) - Math.abs(widthOf(chunk.slice(0, b)) - middle))[0];
  return at === undefined ? [chunk] : [...splitLong(chunk.slice(0, at)), ...splitLong(chunk.slice(at))];
}

/**
 * 辞書で1つの単語になっている範囲（文字の位置）。この途中では区切らない。
 * 助詞で始まるもの（「について」「として」）は、助詞のすぐ後ろで折り返してよいので、最初の1字を除く。
 */
function wordRanges(text: string): [number, number][] {
  return [...dictionary.segment(text)]
    .filter((s) => s.isWordLike && s.segment.length > 1 && !s.segment.includes("・"))
    .map((s) => [s.index + (/^[はがをにでとのもへやな]/.test(s.segment) ? 1 : 0), s.index + s.segment.length]);
}

/** 動詞が2つつながった語（「書き｜直す」「見つけ｜られる」）の途中か */
function insideCompoundVerb(prev: string, next: string): boolean {
  return /(?:[一-龠][りきちみぎびけせめれげべ]|[使洗思吸買払扱追]い|[考数植据]え)$/.test(prev) && /^[一-龠][ぁ-ん]/.test(next);
}

/** BudouX が途中で区切ってしまう語。ここに挙げた語の途中では折り返さない（見つけたら足す） */
const KEEP = [
  "という",
  "お問い合わせ",
  "お見積もり",
  "見積もり",
  "問い合わせ",
  "口コミ",
  "似たページ",
  "組み合わせ",
  "取り組み",
  "取り扱い",
  "切り替え",
  "作り方",
  "決まり方",
  "選び方",
  "進め方",
  "増やし方",
  "増やしたい",
  "使い分け",
  "見つけ",
  "その他",
  "よくある",
  "Google for Jobs",
  "Google Search Console",
  "Search Console",
  "AI Overview",
  "Core Web Vitals",
  "SOLAR SHIFT",
  "きゅう師",
  "まちがえ",
  "さかのぼ",
  "するか",
  "はい・いいえ",
  "〜円",
  "子ども用",
  "か月",
  "か所",
  "はがき",
  "急がなく",
  "急がせ",
  "うその",
];

export function Phrase({ children }: { children: ReactNode }) {
  const text = plainText(children);
  if (text === null) return <>{children}</>;
  const parts = phrases(text);
  if (parts.length <= 1) return <>{children}</>;
  return <Chunks parts={parts} />;
}

/** 文字列・数（と、それだけの並び）なら1つの文字列にする。要素が混ざっているときは null（区切らずに、そのまま返す） */
function plainText(children: ReactNode): string | null {
  if (typeof children === "string") return children;
  if (typeof children === "number") return String(children);
  if (Array.isArray(children) && children.length > 0 && children.every((c) => typeof c === "string" || typeof c === "number")) return children.join("");
  return null;
}
