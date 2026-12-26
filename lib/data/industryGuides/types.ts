import type { Source } from "@/lib/data/katsushikaPrograms";

/**
 * 手引きのページ（業種ごと /industries/…、Googleマップ /meo/…、/services/meo）の中身の形。
 * 文章の中のリンクは [文字](/リンク先) と書く。表・一覧・手順の見た目は components/industries/GuidePage.tsx。
 *
 * 法律・業界のきまりは、公式のページ（e-Gov・省庁・業界団体）で確かめたものだけを書き、sources に元のページを並べて、
 * checkedAt（確かめた日）を直す。「○か月で上位」「○％増えた」のような、根拠を示せない数字は書かない。
 */
export type GuideBlock =
  | { kind: "text"; paras: string[] }
  | { kind: "table"; caption: string; head: string[]; rows: string[][] }
  | { kind: "marks"; yes: { title: string; items: string[] }; no: { title: string; items: string[] } }
  | { kind: "facts"; rows: { label: string; value: string; note?: string }[] }
  | { kind: "steps"; steps: { title: string; body: string; when?: string }[] }
  | { kind: "links"; links: { href: string; title: string; body: string }[] }
  /** そのまま写して使える例文（コピーのボタンが付く） */
  | { kind: "samples"; items: { title: string; text: string; note?: string }[] }
  | { kind: "box"; title: string; body: string };

export interface GuideSectionData {
  id: string;
  /** 飾りの英字（画面にだけ出る） */
  en: string;
  title: string;
  intro?: string[];
  /** 見出しを上に置いて、表を全幅にする */
  wide?: boolean;
  blocks: GuideBlock[];
}

export interface BusinessGuide {
  /** ページの場所（/industries/restaurant など） */
  path: string;
  /** 一覧・パンくずに出す短い名前 */
  label: string;
  /** 一覧に出す、いちばん大事なきまり（1文） */
  rule: string;
  en: string;
  /** 検索結果の題名（会社名は後ろに自動で付く） */
  title: string;
  description: string;
  keywords: string[];
  h1: string;
  lead: string;
  /** public/images/v2/ と og/ の画像の名前（拡張子なし）と、画像の説明 */
  image: string;
  imageAlt: string;
  /** このページの要点（3〜4つ） */
  points: string[];
  sections: GuideSectionData[];
  faq: { q: string; a: string }[];
  sources: Source[];
  /** 出典の下に添える一言（省くと、看板や広告のきまり向けの文） */
  sourceNote?: string;
  /** きまりを公式のページで確かめた日 */
  checkedAt: string;
  /** よくある質問の見出し（省くと label から作る） */
  faqHeading?: string;
  /** サービスのページだけ：構造化データの Service（名前と種類。area は「東京都葛飾区」のように、対応する地域をしぼるときだけ） */
  service?: { name: string; serviceType: string; area?: string };
  related: { href: string; label: string; desc: string }[];
  cta: { heading: string; body: string; href?: string; label?: string; note?: string };
}
