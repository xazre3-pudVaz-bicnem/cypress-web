import { columnBlocks } from "@/lib/columnBody";

/** コラムの1区画の本文（段落と、番号つきの一覧）。文字の分け方は lib/columnBody.ts */
export function ColumnBlocks({ body }: { body: string }) {
  return (
    <div className="space-y-4 text-[15px] leading-[2] [overflow-wrap:anywhere] md:text-[16px]">
      {columnBlocks(body).map((b, i) =>
        b.kind === "p" ? (
          <p key={i}>{b.text}</p>
        ) : (
          <ol key={i} className="space-y-3 rounded-[14px] bg-[var(--v2-bg)] px-5 py-5 md:px-7 md:py-6">
            {b.items.map((it, n) => (
              <li key={n} className="flex gap-3.5">
                <span
                  aria-hidden
                  className="mt-[0.3em] grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[var(--v2-blue)] text-[12px] font-bold leading-none text-white"
                >
                  {n + 1}
                </span>
                <span className="min-w-0">
                  {it.head && <strong className="mr-2 font-bold text-[var(--v2-ink)]">{it.head}</strong>}
                  {it.text}
                </span>
              </li>
            ))}
          </ol>
        ),
      )}
    </div>
  );
}
