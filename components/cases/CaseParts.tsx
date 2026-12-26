import Image from "next/image";
import type { ReactNode } from "react";
import { Phrase } from "@/components/ui/Phrase";

/** 区画の見出し（英字の大見出し＋日本語の h2）。FaqSection と同じ見た目 */
export function CaseHeading({ en, children, id }: { en: string; children: ReactNode; id?: string }) {
  return (
    <div>
      <p className="v2-display text-[clamp(40px,5vw,76px)] leading-[0.95] text-[var(--v2-blue)]" aria-hidden>
        {en}
      </p>
      <h2 id={id} className="mt-3 text-[18px] font-bold leading-[1.6] tracking-[0.03em] md:text-[22px]">
        <Phrase>{children}</Phrase>
      </h2>
    </div>
  );
}

/** 行った施策の札 */
export function ServicePills({ services }: { services: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="行った施策">
      {services.map((s) => (
        <li key={s} className="v2-pill border border-[var(--v2-blue)] px-2.5 py-1 text-[11px] text-[var(--v2-blue)]">
          {s}
        </li>
      ))}
    </ul>
  );
}

/** 公開中の画面（PC の画面に、スマートフォンの画面を重ねる） */
export function SiteScreens({ siteName, desktop, phone, priority = false }: { siteName: string; desktop: string; phone: string; priority?: boolean }) {
  return (
    <div className="relative rounded-[14px] px-[5%] pb-[8%] pt-[6%]" style={{ background: "var(--v2-blue-pale)" }}>
      <Image
        src={desktop}
        alt={`${siteName}のトップページ（パソコンの画面）`}
        width={1440}
        height={900}
        priority={priority}
        sizes="(min-width: 1024px) 560px, (min-width: 768px) 50vw, 86vw"
        className="h-auto w-[88%] rounded-[8px] shadow-[0_18px_44px_rgba(41,53,64,0.18)]"
      />
      <Image
        src={phone}
        alt={`${siteName}のトップページ（スマートフォンの画面）`}
        width={960}
        height={1200}
        sizes="(min-width: 768px) 170px, 26vw"
        className="absolute bottom-[5%] right-[4%] h-auto w-[27%] rounded-[10px] border-[3px] border-white shadow-[0_14px_36px_rgba(41,53,64,0.26)]"
      />
    </div>
  );
}
