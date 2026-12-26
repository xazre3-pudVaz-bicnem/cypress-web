import { GuideSection } from "@/components/area/GuideParts";
import GuidePage, { guideMetadata } from "@/components/industries/GuidePage";
import TermList from "@/components/shared/TermList";
import { Phrase } from "@/components/ui/Phrase";
import { GLOSSARY_GROUPS, GLOSSARY_TERMS } from "@/lib/data/glossary";
import { glossaryGuide } from "@/lib/data/serviceGuides/glossaryGuide";

// 言葉の一覧は lib/data/glossary.ts、ページの文章は lib/data/serviceGuides/glossaryGuide.ts
export const metadata = guideMetadata(glossaryGuide);

const URL = `https://www.cypress-all.co.jp${glossaryGuide.path}`;
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "DefinedTermSet",
  "@id": `${URL}#terms`,
  name: glossaryGuide.h1,
  url: URL,
  inLanguage: "ja",
  hasDefinedTerm: GLOSSARY_TERMS.map((t) => ({ "@type": "DefinedTerm", "@id": `${URL}#${t.id}`, name: t.term, description: t.meaning, url: `${URL}#${t.id}`, inDefinedTermSet: `${URL}#terms` })),
};

export default function GlossaryPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <GuidePage
        guide={glossaryGuide}
        before={
          <GuideSection id="find" en="Index" title="言葉から探す" tone="gray" wide>
            <div className="space-y-7">
              {GLOSSARY_GROUPS.map((g) => (
                <div key={g.id}>
                  <p className="text-[14px] font-bold leading-[1.7]">
                    <Phrase>{g.title}</Phrase>
                  </p>
                  <ul className="mt-2.5 flex flex-wrap gap-2">
                    {g.terms.map((t) => (
                      <li key={t.id}>
                        <a
                          href={`#${t.id}`}
                          className="inline-flex min-h-[40px] items-center rounded-full border border-[#c6cbd1] bg-white px-4 text-[13px] leading-[1.5] transition-colors hover:border-[var(--v2-blue)] hover:text-[var(--v2-blue)]"
                        >
                          <span>
                            <Phrase>{t.term.replace(/（.+）$/, "")}</Phrase>
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </GuideSection>
        }
      >
        {GLOSSARY_GROUPS.map((g, i) => (
          <GuideSection key={g.id} id={g.id} en={g.en} title={g.title} intro={g.intro} tone={i % 2 === 0 ? "white" : "gray"} wide>
            <TermList terms={g.terms} />
          </GuideSection>
        ))}
      </GuidePage>
    </>
  );
}
