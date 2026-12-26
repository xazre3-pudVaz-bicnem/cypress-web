/**
 * 自己点検（はい・いいえ・分からない）の質問の形。Googleマップ（/meo/meo-audit）とホームページ（/seo/seo-audit）で使う。
 * 「はい」＝できている、になるように書く。why は公式の説明に書かれていることだけ。
 * weight が大きいものほど、先に直す（3：表示されるかどうかに関わる、2：まちがいが問い合わせを逃す、1：あるとよい）。
 */
export interface CheckQuestion {
  id: string;
  q: string;
  why: string;
  /** 「いいえ」のときに、することの見出し */
  fix: string;
  /** 「分からない」のときの、確かめ方 */
  how: string;
  link: { href: string; label: string };
  weight: 1 | 2 | 3;
}

export interface CheckGroup {
  title: string;
  lead: string;
  items: CheckQuestion[];
}

/** 質問の数。ページの題名の「20の質問」と合っているかを、ビルドのときに確かめる */
export function countChecks(groups: CheckGroup[], expected: number, path: string): number {
  const items = groups.flatMap((g) => g.items);
  if (items.length !== expected) throw new Error(`自己点検の質問は${expected}のはずが、${items.length} あります（${path} の題名と文章も直す）`);
  if (new Set(items.map((i) => i.id)).size !== items.length) throw new Error(`自己点検の質問の id が重なっています（${path}）`);
  return items.length;
}
