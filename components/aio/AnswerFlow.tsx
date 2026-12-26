import type { ReactNode } from "react";
import { Phrase } from "@/components/ui/Phrase";

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" } as const;

const ICONS: Record<"ask" | "search" | "read" | "answer", ReactNode> = {
  ask: (
    <svg width="34" height="34" viewBox="0 0 34 34" {...stroke}>
      <path d="M5 8.5A3.5 3.5 0 0 1 8.5 5h17A3.5 3.5 0 0 1 29 8.5v10a3.5 3.5 0 0 1-3.5 3.5H16l-6.5 6v-6h-1A3.5 3.5 0 0 1 5 18.5z" />
      <path d="M14 11.2a3 3 0 1 1 3.6 3v1.3M17.5 18.4h.1" />
    </svg>
  ),
  search: (
    <svg width="34" height="34" viewBox="0 0 34 34" {...stroke}>
      <circle cx="14.5" cy="14.5" r="8.5" />
      <path d="m21 21 8 8M11 13h7M11 16.5h4.5" />
    </svg>
  ),
  read: (
    <svg width="34" height="34" viewBox="0 0 34 34" {...stroke}>
      <path d="M9 4h11l6 6v16.5A3.5 3.5 0 0 1 22.500 30H9a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3z" />
      <path d="M20 4v6h6M11 16h10M11 20.500h10M11 25h6" />
    </svg>
  ),
  answer: (
    <svg width="34" height="34" viewBox="0 0 34 34" {...stroke}>
      <path d="M17 4.500l2.600 6.900 6.900 2.600-6.900 2.600L17 23.500l-2.600-6.900L7.500 14l6.900-2.600z" />
      <path d="M8 29.500h18M26.500 21.500l1 2.600 2.500 1" />
    </svg>
  ),
};

/** 質問されてから、AI の回答にリンクが付くまで（Google・OpenAI の説明をもとにした図） */
export default function AnswerFlow({ steps }: { steps: { icon: keyof typeof ICONS; title: string; body: ReactNode; example?: string }[] }) {
  return (
    <ol className="grid gap-9 md:grid-cols-4 md:gap-7">
      {steps.map((s, i) => (
        <li key={s.title} className="relative rounded-[14px] border border-[var(--v2-line)] bg-white p-6">
          <span aria-hidden className="grid h-16 w-16 place-items-center rounded-full bg-[var(--v2-blue-pale)] text-[var(--v2-blue)]">
            {ICONS[s.icon]}
          </span>
          <h3 className="mt-5 text-[16px] font-bold leading-[1.6]">
            <Phrase>{s.title}</Phrase>
          </h3>
          <div className="mt-2 text-[14px] leading-[1.9] text-[var(--v2-ink-sub)]">{s.body}</div>
          {s.example && (
            <p className="mt-4 rounded-[10px] bg-[var(--v2-bg)] px-4 py-3 text-[13px] leading-[1.8]">
              <span className="block text-[12px] font-bold text-[var(--v2-blue)]">例</span>
              {s.example}
            </p>
          )}
          {i < steps.length - 1 && (
            <span
              aria-hidden
              className="absolute -bottom-[30px] left-1/2 grid h-6 w-6 -translate-x-1/2 place-items-center rounded-full bg-[var(--v2-blue)] text-white md:-right-[26px] md:bottom-auto md:left-auto md:top-[42px] md:translate-x-0"
            >
              <svg width="10" height="10" viewBox="0 0 10 10" className="rotate-90 md:rotate-0" {...stroke}>
                <path d="M1.500 5h7M5.500 2l3 3-3 3" />
              </svg>
            </span>
          )}
        </li>
      ))}
    </ol>
  );
}
