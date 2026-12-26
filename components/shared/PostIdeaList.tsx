import { Phrase } from "@/components/ui/Phrase";
import { POST_KINDS, POST_TRADES } from "@/lib/postPlan";

/** 業種ごとの投稿の題材。自分の業種だけを開いて見る（1つめは開いておく） */
export default function PostIdeaList() {
  return (
    <div className="border-t border-[var(--v2-line)]">
      {POST_TRADES.map((t, i) => (
        <details key={t.key} open={i === 0} className="group border-b border-[var(--v2-line)]">
          <summary className="flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-4 py-4 text-[16px] font-bold leading-[1.6] [&::-webkit-details-marker]:hidden md:text-[18px]">
            <span>
              <Phrase>{t.label}</Phrase>
            </span>
            <span aria-hidden className="relative size-4 shrink-0 before:absolute before:left-0 before:top-1/2 before:h-[2px] before:w-4 before:-translate-y-1/2 before:bg-[var(--v2-blue)] after:absolute after:left-1/2 after:top-0 after:h-4 after:w-[2px] after:-translate-x-1/2 after:bg-[var(--v2-blue)] after:transition-transform group-open:after:rotate-90" />
          </summary>
          <div className="pb-8">
            {t.caution && <p className="mb-5 rounded-[10px] bg-[var(--v2-blue-pale)] px-4 py-3 text-[14px] leading-[1.9]">{t.caution}</p>}
            <dl className="grid gap-x-10 gap-y-6 md:grid-cols-2 lg:grid-cols-3">
              {POST_KINDS.map((k) => (
                <div key={k.key}>
                  <dt className="text-[13px] font-bold text-[var(--v2-blue-deep)]">{k.label}</dt>
                  <dd className="mt-2">
                    <ul className="space-y-2 text-[14px] leading-[1.8]">
                      {t.ideas[k.key].map((idea) => (
                        <li key={idea} className="flex gap-3">
                          <span aria-hidden className="mt-[0.75em] size-[5px] shrink-0 rounded-full bg-[var(--v2-line)]" />
                          <span>
                            <Phrase>{idea}</Phrase>
                          </span>
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </details>
      ))}
    </div>
  );
}
