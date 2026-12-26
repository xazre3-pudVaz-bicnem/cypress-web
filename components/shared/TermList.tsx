import Link from "next/link";
import { Phrase } from "@/components/ui/Phrase";
import type { GlossaryTerm } from "@/lib/data/glossary";

/** 用語集の一覧。言葉ごとに、ページの中の場所（#domain など）を付ける */
export default function TermList({ terms }: { terms: GlossaryTerm[] }) {
  return (
    <dl className="border-t border-[var(--v2-line)]">
      {terms.map((t) => (
        <div key={t.id} id={t.id} className="grid scroll-mt-24 gap-1.5 border-b border-[var(--v2-line)] py-5 target:bg-[var(--v2-blue-pale)] sm:grid-cols-[13em_1fr] sm:gap-6 lg:grid-cols-[16em_1fr]">
          <dt className="text-[15px] font-bold leading-[1.7] sm:px-2">
            <Phrase>{t.term}</Phrase>
          </dt>
          <dd className="text-[15px] leading-[1.9]">
            <p>{t.meaning}</p>
            {t.ask && (
              <p className="mt-2 text-[14px] leading-[1.9]">
                <span className="mr-2 inline-block rounded-full border border-[var(--v2-blue)] px-2.5 text-[12px] font-bold leading-[1.8] text-[var(--v2-blue-deep)]">聞くこと</span>
                {t.ask}
              </p>
            )}
            {t.link && (
              <Link
                href={t.link.href}
                className="mt-1 inline-flex min-h-[36px] items-center text-[14px] font-bold text-[var(--v2-blue)] underline underline-offset-4 hover:no-underline [&_.ib]:underline [&_.ib]:underline-offset-4 hover:[&_.ib]:no-underline"
              >
                <span>
                  <Phrase>{t.link.label}</Phrase>
                </span>
              </Link>
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
