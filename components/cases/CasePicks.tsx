import Image from "next/image";
import Link from "next/link";
import ArrowLink from "@/components/ui/ArrowLink";
import { Phrase } from "@/components/ui/Phrase";
import { CaseHeading } from "@/components/cases/CaseParts";
import { getCaseBySlug } from "@/lib/data/cases";
import { getOwnCase } from "@/lib/data/ownCases";

interface Props {
  heading: string;
  lead: string;
  /** 出す事例の slug（lib/data/ownCases.ts・lib/data/cases.ts）。3件まで */
  slugs: string[];
  bgColor?: string;
}

/** サービス・地域のページに出す、関係する支援事例（3件まで） */
export default function CasePicks({ heading, lead, slugs, bgColor = "var(--v2-bg)" }: Props) {
  const items = slugs.slice(0, 3).map((slug) => {
    const own = getOwnCase(slug);
    if (own) return { slug, title: own.title, image: own.imageDesktop, note: `${own.siteName}（自社で運営しているサイト）` };
    const c = getCaseBySlug(slug);
    if (c) return { slug, title: c.title, image: c.image, note: `${c.region}｜${c.industry}` };
    throw new Error(`支援事例がありません：${slug}`);
  });
  return (
    <section aria-labelledby="case-picks" className="py-20 md:py-28" style={{ background: bgColor }}>
      <div className="mx-auto max-w-[1180px] px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <CaseHeading en="Case Studies" id="case-picks">
            {heading}
          </CaseHeading>
          <ArrowLink href="/cases">支援事例を全部見る</ArrowLink>
        </div>
        <p className="mt-5 max-w-[46em] text-[14px] leading-[2] text-[var(--v2-ink-sub)] md:text-[15px]">{lead}</p>
        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {items.map((c) => (
            <li key={c.slug}>
              <Link
                href={`/cases/${c.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-[12px] bg-white shadow-[0_1px_0_var(--v2-line)] transition-shadow duration-300 hover:shadow-[0_14px_40px_rgba(41,53,64,0.12)]"
              >
                <span className="relative block aspect-[8/5] overflow-hidden bg-[var(--v2-blue-pale)]">
                  <Image
                    src={c.image}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 370px, 92vw"
                    className="object-cover transition-transform duration-[1.2s] group-hover:scale-[1.03]"
                  />
                </span>
                <span className="flex flex-1 flex-col p-6">
                  <h3 className="text-[16px] font-bold leading-[1.6] transition-colors group-hover:text-[var(--v2-blue)]">
                    <Phrase>{c.title}</Phrase>
                  </h3>
                  <span className="mt-2 block text-[12px] font-medium text-[var(--v2-ink-sub)]">{c.note}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
