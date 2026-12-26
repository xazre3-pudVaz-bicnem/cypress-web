import Link from "next/link";
import { Phrase } from "@/components/ui/Phrase";

/** 記事のページ（コラム）の部品：日付・目次・書いた会社 */

function ja(date: string): string {
  const [y, m, d] = date.slice(0, 10).split("-").map(Number);
  return `${y}年${m}月${d}日`;
}

/** 公開日と更新日。日付が分からない記事では何も出さない（推測の日付を書かない） */
export function ArticleDates({ published, updated }: { published?: string; updated?: string }) {
  const shown = updated && updated !== published ? updated : undefined;
  if (!published && !shown) return null;
  return (
    <span className="flex flex-wrap gap-x-4 gap-y-1 text-[13px]">
      {published && (
        <span>
          公開 <time dateTime={published}>{ja(published)}</time>
        </span>
      )}
      {shown && (
        <span>
          更新 <time dateTime={shown}>{ja(shown)}</time>
        </span>
      )}
    </span>
  );
}

/** 目次。押すと、その見出しまで進む（PC では、本文の右に付いてくる） */
export function ArticleToc({ items }: { items: { id: string; label: string }[] }) {
  return (
    <nav
      aria-label="目次"
      className="rounded-[14px] bg-[var(--v2-bg)] px-6 py-6 lg:sticky lg:top-28 lg:col-start-2 lg:row-start-1 lg:max-h-[calc(100vh-9rem)] lg:self-start lg:overflow-y-auto"
    >
      <p className="text-[14px] font-bold">目次</p>
      <ol className="mt-3 space-y-0.5">
        {items.map((i) => (
          <li key={i.id}>
            <a href={`#${i.id}`} className="block py-1.5 text-[14px] leading-[1.7] text-[var(--v2-ink)] underline decoration-[var(--v2-line)] underline-offset-4 transition-colors hover:text-[var(--v2-blue)] hover:decoration-[var(--v2-blue)]">
              <Phrase>{i.label}</Phrase>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** 記事を書いた会社と、誤りの連絡先 */
export function AuthorNote() {
  return (
    <div className="mt-14 rounded-[14px] border border-[var(--v2-line)] px-6 py-6 text-[14px] leading-[2]">
      <p className="text-[15px] font-bold">この記事を書いた会社</p>
      <p className="mt-2">
        <Link href="/company" className="font-bold text-[var(--v2-blue)] underline underline-offset-4 hover:no-underline">
          株式会社サイプレス
        </Link>
        は、東京都葛飾区のWeb制作・集客の会社です。お客様のサイトの制作のほか、自社でも4つのサイトを運営しています（
        <Link href="/cases" className="font-bold text-[var(--v2-blue)] underline underline-offset-4 hover:no-underline">
          支援事例
        </Link>
        ）。内容の誤りや古くなった説明にお気づきのときは、
        <Link href="/contact?type=other" className="font-bold text-[var(--v2-blue)] underline underline-offset-4 hover:no-underline">
          お問い合わせ
        </Link>
        からお知らせください。
      </p>
    </div>
  );
}
