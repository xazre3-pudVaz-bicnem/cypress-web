/**
 * コラムの本文（1区画＝1つの長い文字列）を、読みやすい段落と箇条書きに分ける。
 *
 * コラムのデータは「…の条件：①…。②…。③…」のように、箇条書きも1つの段落に続けて書いてある。
 * 文字は変えずに、「①②③」「1）2）3）」の並びは番号つきの一覧に、長い文章は2〜3文ずつの段落にする。
 */
export type ColumnBlock = { kind: "p"; text: string } | { kind: "ol"; items: { head?: string; text: string }[] };

const CIRCLED = "①②③④⑤⑥⑦⑧⑨⑩⑪⑫";
const OPEN = "「『（(【";
const CLOSE = "」』）)】";

/** 句点で文に分ける（かっこの中の句点では分けない） */
export function sentences(text: string): string[] {
  const out: string[] = [];
  let depth = 0;
  let cur = "";
  for (const ch of text) {
    cur += ch;
    if (OPEN.includes(ch)) depth++;
    else if (CLOSE.includes(ch)) depth = Math.max(0, depth - 1);
    else if (ch === "。" && depth === 0) {
      out.push(cur.trim());
      cur = "";
    }
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}

/** 文章を、2〜3文（おおよそ120文字まで）ずつの段落にする */
function paragraphs(text: string): ColumnBlock[] {
  const out: ColumnBlock[] = [];
  for (const part of text.split(/\n+/)) {
    let cur = "";
    let n = 0;
    for (const s of sentences(part)) {
      if (cur && (n >= 3 || cur.length + s.length > 130)) {
        out.push({ kind: "p", text: cur });
        cur = "";
        n = 0;
      }
      cur += s;
      n++;
    }
    if (cur) out.push({ kind: "p", text: cur });
  }
  return out;
}

/** 番号の印（①／1）の位置。①から順に1つずつ増える並びだけを拾う */
function markers(text: string): { at: number; end: number; no: number }[] {
  const all: { at: number; end: number; no: number }[] = [];
  const re = /([①-⑫])|(?<![0-9０-９A-Za-z.])([1-9])[）)](?!\S*[（(])/g;
  for (let m = re.exec(text); m; m = re.exec(text)) {
    const no = m[1] ? CIRCLED.indexOf(m[1]) + 1 : Number(m[2]);
    all.push({ at: m.index, end: m.index + m[0].length, no });
  }
  return all;
}

const count = (s: string) => Math.max(1, sentences(s).length);

/** 項目の「見出し：説明」を分ける */
function item(raw: string): { head?: string; text: string } {
  const text = raw.trim().replace(/[、，]$/, "");
  const m = /^([^：:。、「」（）]{2,28})(?:：|——|―― ?)([\s\S]+)$/.exec(text);
  return m && !/https?$/.test(m[1]) ? { head: m[1].trim(), text: m[2].trim() } : { text };
}

export function columnBlocks(body: string): ColumnBlock[] {
  const marks = markers(body);
  const out: ColumnBlock[] = [];
  let pos = 0;
  let i = 0;
  while (i < marks.length) {
    if (marks[i].no !== 1) {
      i++;
      continue;
    }
    // ①から続く並びの終わりを探す
    let j = i;
    while (j + 1 < marks.length && marks[j + 1].no === marks[j].no + 1) j++;
    if (j === i) {
      i++;
      continue;
    }
    const lead = body.slice(pos, marks[i].at).trim();
    const texts: string[] = [];
    for (let k = i; k < j; k++) texts.push(body.slice(marks[k].end, marks[k + 1].at));
    // 最後の項目の後ろに続く文章は、一覧の外の段落に戻す
    const next = marks[j + 1]?.at ?? body.length;
    const tail = sentences(body.slice(marks[j].end, next));
    const keep = Math.max(...texts.map(count));
    texts.push(tail.slice(0, keep).join(""));
    const rest = tail.slice(keep).join("");
    // 「①…、②…、③…です。」のように名詞を並べた一覧は、最後の「です」を外す
    const nouns = texts.slice(0, -1).every((t) => !/。\s*$/.test(t.trim()));
    const last = texts.length - 1;
    if (nouns) texts[last] = texts[last].replace(/(?:の[0-9０-９一二三四五六七八九十]+(?:つ|種類|点|段階|項目|要素|ステップ))?(?:です|になります|が挙げられます|が基本です)。$/, "").replace(/。$/, "");
    if (lead) out.push(...paragraphs(lead.replace(/は[、：:]?$/, "は、次のとおりです。")));
    out.push({ kind: "ol", items: texts.map(item) });
    // 残りは、次の一覧の前の文章、または最後の段落として扱う
    if (rest) {
      if (marks[j + 1]) {
        pos = body.indexOf(rest, marks[j].end);
      } else {
        out.push(...paragraphs(rest));
        pos = body.length;
      }
    } else {
      pos = next;
    }
    i = j + 1;
  }
  if (pos < body.length) out.push(...paragraphs(body.slice(pos)));
  return out;
}
