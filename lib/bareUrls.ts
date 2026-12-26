/**
 * 記事の本文に裸で書かれた URL を、URL の終わりで < > に入れる。
 *
 * Markdown（GFM）の自動リンクは、空白が来るまでを URL とみなす。日本語の文では
 * 「（https://example.com/）などで」のように空白なしで続くので、後ろの文まで URL になり、リンクが切れる。
 * すぐ後ろに日本語が続く URL だけを直す（`[文字](https://…)` の形や、コードの中は変えない）。
 */
const BARE_URL = /(^|[^<("'=\]])(https?:\/\/[A-Za-z0-9\-._~:/?#@!$&'*+,;=%]+)(?=[^\x00-\x7F])/g;

export function closeBareUrls(markdown: string): string {
  return markdown
    .split(/(```[\s\S]*?```|`[^`\n]*`)/)
    .map((part, i) => (i % 2 ? part : part.replace(BARE_URL, "$1<$2>")))
    .join("");
}
