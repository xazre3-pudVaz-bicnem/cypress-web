import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageContactCTA from "@/components/shared/PageContactCTA";
import FaqSection from "@/components/shared/FaqSection";
import RelatedPages from "@/components/shared/RelatedPages";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import ArrowLink from "@/components/ui/ArrowLink";
import { Phrase } from "@/components/ui/Phrase";
import { CaseHeading, ServicePills, SiteScreens } from "@/components/cases/CaseParts";
import { CASES, getCaseBySlug, type CaseStudy } from "@/lib/data/cases";
import { OWN_CASES, SPEED_CONDITION, getOwnCase, type OwnCase } from "@/lib/data/ownCases";

interface Props {
  params: Promise<{ slug: string }>;
}

const BASE = "https://www.cypress-all.co.jp";

/** ここに無い slug は 404（一覧から外した事例は next.config.ts で転送する。lib/data/retiredCases.ts） */
export const dynamicParams = false;

export function generateStaticParams() {
  return [...OWN_CASES, ...CASES].map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const own = getOwnCase(slug);
  const client = getCaseBySlug(slug);
  if (!own && !client) return {};
  const title = `${own?.metaTitle ?? client!.metaTitle}｜株式会社サイプレス`;
  const description = own?.description ?? client!.metaDescription;
  const image = own
    ? { url: own.imageDesktop, width: 1440, height: 900, alt: `${own.siteName}のトップページ` }
    : { url: ogImage(client!), width: 1200, height: 630, alt: `${client!.industry}のイメージのイラスト` };
  return {
    title,
    description,
    openGraph: { title, description, url: `${BASE}/cases/${slug}`, images: [image], locale: "ja_JP", type: "article" },
    twitter: { card: "summary_large_image" },
    alternates: { canonical: `${BASE}/cases/${slug}` },
  };
}

export default async function CasePage({ params }: Props) {
  const { slug } = await params;
  const own = getOwnCase(slug);
  if (own) return <OwnCasePage c={own} />;
  const client = getCaseBySlug(slug);
  if (client) return <ClientCasePage c={client} />;
  notFound();
}

/** 共有したときの画像（業種の横長のイラスト） */
function ogImage(c: CaseStudy): string {
  const slug = c.industryHref.split("/").pop();
  return `/images/v2/og/i-${slug === "local-store" ? "local" : slug}.jpg`;
}

/** お問い合わせの種別。行った施策に合わせて選んでおく */
function contactType(services: string[]): string {
  if (services[0] === "MEO対策") return "meo";
  return "homepage";
}

function articleJsonLd(o: { slug: string; title: string; description: string; image: string; published: string; modified: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: o.title,
    description: o.description,
    image: `${BASE}${o.image}`,
    datePublished: o.published,
    dateModified: o.modified,
    mainEntityOfPage: `${BASE}/cases/${o.slug}`,
    author: { "@id": `${BASE}/#organization` },
    publisher: { "@id": `${BASE}/#organization` },
  };
}

function CaseHero({ title, meta, label }: { title: string; meta: string; label: string }) {
  return (
    <section data-page-hero="article">
      <div className="mx-auto max-w-[1180px] px-6">
        <nav aria-label="パンくず" className="mb-8 flex flex-wrap items-center gap-2 text-[12px]">
          <Link href="/">ホーム</Link>
          <span aria-hidden>/</span>
          <Link href="/cases">支援事例</Link>
          <span aria-hidden>/</span>
          <span>{label}</span>
        </nav>
        <h1>
          <Phrase>{title}</Phrase>
        </h1>
        <p className="mt-5 text-[14px] font-semibold">{meta}</p>
      </div>
    </section>
  );
}

/** ほかの会社でも使える考え方（自社・お客様の事例で共通） */
function Takeaways({ items }: { items: { heading: string; body: string }[] }) {
  return (
    <section aria-labelledby="case-takeaways" className="py-20 md:py-28" style={{ background: "var(--v2-bg)" }}>
      <div className="mx-auto max-w-[1180px] px-6">
        <CaseHeading en="Takeaways" id="case-takeaways">
          ほかの会社でも使える考え方
        </CaseHeading>
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {items.map((t) => (
            <li key={t.heading} className="rounded-[12px] bg-white p-7">
              <h3 className="text-[17px] font-bold leading-[1.6]">
                <Phrase>{t.heading}</Phrase>
              </h3>
              <p className="mt-3 text-[14px] leading-[2] text-[var(--v2-ink-sub)]">{t.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function OwnCasePage({ c }: { c: OwnCase }) {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "ホーム", href: "/" }, { name: "支援事例", href: "/cases" }, { name: c.siteName }]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            articleJsonLd({ slug: c.slug, title: c.title, description: c.description, image: c.imageDesktop, published: c.checkedAt, modified: c.checkedAt }),
          ),
        }}
      />
      <Header />
      <main>
        <CaseHero title={c.title} meta={`${c.region}｜${c.industry}｜自社で運営しているサイト`} label={c.siteName} />

        <section className="bg-white py-16 md:py-24">
          <div className="mx-auto grid max-w-[1180px] gap-10 px-6 md:grid-cols-2 md:items-center md:gap-14">
            <figure>
              <SiteScreens siteName={c.siteName} desktop={c.imageDesktop} phone={c.imagePhone} priority />
              <figcaption className="mt-3 text-[12px] text-[var(--v2-ink-sub)]">画面は2026年12月26日のものです。価格や補助金の金額は、その後に変わっていることがあります。</figcaption>
            </figure>
            <div>
              <p className="text-[15px] font-medium leading-[2.1] md:text-[16px]">{c.lead}</p>
              <div className="mt-6">
                <ServicePills services={c.services} />
              </div>
              <div className="mt-7">
                <ArrowLink href={c.siteUrl} external aria-label={`${c.siteName}のサイトを新しいタブで開く`}>
                  公開中のサイトを見る
                </ArrowLink>
              </div>
            </div>
          </div>
          <div className="mx-auto mt-16 max-w-[1180px] px-6 md:mt-20">
            <dl className="grid gap-px overflow-hidden rounded-[12px] sm:grid-cols-3" style={{ background: "var(--v2-line)" }}>
              {c.figures.map((f) => (
                <div key={f.label} className="flex flex-col-reverse justify-end bg-white px-6 py-7">
                  <dt className="mt-2 text-[13px] font-medium leading-[1.7] text-[var(--v2-ink-sub)]">{f.label}</dt>
                  <dd className="text-[clamp(24px,3vw,38px)] font-bold leading-[1.3] text-[var(--v2-blue)]">
                    <Phrase>{f.value}</Phrase>
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-[12px] leading-[1.9] text-[var(--v2-ink-sub)]">
              数字は2026年12月26日に確かめたものです。{SPEED_CONDITION}検索の順位や問い合わせの件数の変化は、比べられる記録がたまってから載せます。
            </p>
          </div>
        </section>

        <section aria-labelledby="case-before" className="py-20 md:py-28" style={{ background: "var(--v2-bg)" }}>
          <div className="mx-auto grid max-w-[1180px] gap-10 px-6 md:grid-cols-[1fr_1.6fr] md:gap-16">
            <CaseHeading en="Before" id="case-before">
              取り組む前に困っていたこと
            </CaseHeading>
            <ul className="border-t" style={{ borderColor: "var(--v2-line)" }}>
              {c.before.map((b) => (
                <li key={b.heading} className="border-b py-6" style={{ borderColor: "var(--v2-line)" }}>
                  <h3 className="text-[17px] font-bold leading-[1.6]">
                    <Phrase>{b.heading}</Phrase>
                  </h3>
                  <p className="mt-2 text-[14px] leading-[2] md:text-[15px]">{b.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="case-work" className="bg-white py-20 md:py-28">
          <div className="mx-auto max-w-[1180px] px-6">
            <CaseHeading en="What We Did" id="case-work">
              行ったこと
            </CaseHeading>
            <div className="mt-10 grid gap-12 md:mt-14 md:grid-cols-2 md:gap-14">
              <ul className="space-y-9">
                {c.work.map((w) => (
                  <li key={w.heading}>
                    <h3 className="text-[18px] font-bold leading-[1.6]">
                      <Phrase>{w.heading}</Phrase>
                    </h3>
                    <p className="mt-2 text-[14px] leading-[2] md:text-[15px]">{w.body}</p>
                  </li>
                ))}
              </ul>
              <figure className="md:sticky md:top-[110px] md:self-start">
                <div className="rounded-[14px] p-[5%]" style={{ background: "var(--v2-blue-pale)" }}>
                  <Image
                    src={c.imageInner}
                    alt={`${c.siteName}の中のページの画面`}
                    width={1440}
                    height={900}
                    sizes="(min-width: 768px) 520px, 92vw"
                    className="h-auto w-full rounded-[8px] shadow-[0_18px_44px_rgba(41,53,64,0.18)]"
                  />
                </div>
                <figcaption className="mt-3 text-[13px] leading-[1.9] text-[var(--v2-ink-sub)]">{c.innerCaption}</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <Takeaways items={c.takeaways} />
        <RelatedPages links={c.related} heading="この事例に関係するページ" />
        <PageContactCTA
          heading="同じように困っていることがあれば"
          body="いまのサイトを見て、残すもの・直すもの・足すものをお伝えします。サイトのURLだけでもご相談いただけます。"
          href={`/contact?type=${contactType(c.services)}`}
          ctaLabel="無料で相談する"
        />
      </main>
      <Footer />
    </>
  );
}

function ClientCasePage({ c }: { c: CaseStudy }) {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "ホーム", href: "/" }, { name: "支援事例", href: "/cases" }, { name: c.industry }]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            articleJsonLd({ slug: c.slug, title: c.title, description: c.metaDescription, image: c.image, published: c.publishedAt, modified: c.updatedAt }),
          ),
        }}
      />
      <Header />
      <main>
        <CaseHero title={c.title} meta={`${c.region}｜${c.industry}`} label={c.industry} />

        <section className="bg-white py-16 md:py-24">
          <div className="mx-auto grid max-w-[1180px] gap-10 px-6 md:grid-cols-2 md:items-center md:gap-14">
            <figure>
              <Image
                src={c.image}
                alt={`${c.industry}のイメージのイラスト`}
                width={900}
                height={1125}
                priority
                sizes="(min-width: 768px) 560px, 92vw"
                className="aspect-[4/3] h-auto w-full rounded-[14px] object-cover"
              />
              <figcaption className="mt-3 text-[12px] text-[var(--v2-ink-sub)]">イラストは業種のイメージです。お客様の会社名・店舗名は伏せています。</figcaption>
            </figure>
            <div>
              <h2 className="text-[20px] font-bold leading-[1.6] md:text-[24px]"><Phrase>相談前の状態</Phrase></h2>
              <p className="mt-3 text-[14px] leading-[2.1] md:text-[15px]">{c.challenge}</p>
              <h2 className="mt-8 text-[20px] font-bold leading-[1.6] md:text-[24px]"><Phrase>取り組んだこと</Phrase></h2>
              <p className="mt-3 text-[14px] leading-[2.1] md:text-[15px]">{c.overview}</p>
              <div className="mt-6">
                <ServicePills services={c.services} />
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="case-work" className="py-20 md:py-28" style={{ background: "var(--v2-bg)" }}>
          <div className="mx-auto max-w-[1180px] px-6">
            <CaseHeading en="What We Did" id="case-work">
              行ったことの内訳
            </CaseHeading>
            <div className={`mt-10 grid gap-5 ${c.implementation.length > 2 ? "lg:grid-cols-3" : "md:grid-cols-2"}`}>
              {c.implementation.map((w) => (
                <div key={w.heading} className="rounded-[12px] bg-white p-7">
                  <h3 className="border-b pb-4 text-[17px] font-bold leading-[1.6]" style={{ borderColor: "var(--v2-line)" }}>
                    <Phrase>{w.heading}</Phrase>
                  </h3>
                  <ul className="mt-5 space-y-3.5">
                    {w.items.map((item) => (
                      <li key={item} className="relative pl-5 text-[14px] leading-[1.95] before:absolute before:left-0 before:top-[0.85em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-[var(--v2-blue)] before:content-['']">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="case-takeaways" className="bg-white py-20 md:py-28">
          <div className="mx-auto grid max-w-[1180px] gap-10 px-6 md:grid-cols-[1fr_1.6fr] md:gap-16">
            <CaseHeading en="Takeaways" id="case-takeaways">
              ほかの会社でも使える考え方
            </CaseHeading>
            <ul className="border-t" style={{ borderColor: "var(--v2-line)" }}>
              {c.takeaways.map((t) => (
                <li key={t.heading} className="border-b py-6" style={{ borderColor: "var(--v2-line)" }}>
                  <h3 className="text-[17px] font-bold leading-[1.6]">
                    <Phrase>{t.heading}</Phrase>
                  </h3>
                  <p className="mt-2 text-[14px] leading-[2] md:text-[15px]">{t.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <FaqSection items={c.faq} bgColor="var(--v2-bg)" structuredData />
        <RelatedPages links={c.related} heading="この事例に関係するページ" />
        <PageContactCTA
          heading="同じように困っていることがあれば"
          body="いまのサイトやGoogleマップの状況を見て、何から始めるとよいかをお伝えします。お店の名前だけでもご相談いただけます。"
          href={`/contact?type=${contactType(c.services)}`}
          ctaLabel="無料で相談する"
        />
      </main>
      <Footer />
    </>
  );
}
