import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageContactCTA from "@/components/shared/PageContactCTA";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import ArrowLink from "@/components/ui/ArrowLink";
import { Phrase } from "@/components/ui/Phrase";
import { CaseHeading, ServicePills, SiteScreens } from "@/components/cases/CaseParts";
import { CASES } from "@/lib/data/cases";
import { OWN_CASES } from "@/lib/data/ownCases";

const BASE = "https://www.cypress-all.co.jp";
const TITLE = "ホームページ制作・SEO・MEOの支援事例｜株式会社サイプレス";
const DESCRIPTION =
  "ホームページ制作・SEO・MEOの支援事例です。自社で運営している4つのサイトは画面と数字で、お客様のサイトは会社名を伏せて、何に困っていて何をしたかを紹介します。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["ホームページ制作 事例", "SEO対策 事例", "MEO対策 事例", "Web集客 事例", "葛飾区 ホームページ制作 実績"],
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${BASE}/cases`,
    images: [{ url: "/images/v2/og/b-web-devices.jpg", width: 1200, height: 630 }],
    locale: "ja_JP",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: `${BASE}/cases` },
};

/** 業種別の進め方（事例の無い業種も、考え方と始め方はこちらで読める） */
const INDUSTRIES: { href: string; label: string }[] = [
  { href: "/industries/restaurant", label: "飲食店" },
  { href: "/industries/beauty", label: "美容室・サロン" },
  { href: "/industries/clinic", label: "クリニック・歯科" },
  { href: "/industries/osteopathic", label: "整体・リラクゼーション" },
  { href: "/industries/construction", label: "建設・工事" },
  { href: "/industries/renovation", label: "リフォーム" },
  { href: "/industries/plumbing", label: "水道・給湯器" },
  { href: "/industries/real-estate", label: "不動産" },
  { href: "/industries/professional-service", label: "士業・専門職" },
  { href: "/industries/school", label: "学習塾・スクール" },
  { href: "/industries/cleaning", label: "清掃" },
  { href: "/industries/pet-shop", label: "ペット" },
  { href: "/industries/local-store", label: "地域のお店" },
];

const collectionJsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "ホームページ制作・SEO・MEOの支援事例",
  description: DESCRIPTION,
  url: `${BASE}/cases`,
  mainEntity: {
    "@type": "ItemList",
    numberOfItems: OWN_CASES.length + CASES.length,
    itemListElement: [...OWN_CASES, ...CASES].map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.title,
      url: `${BASE}/cases/${c.slug}`,
    })),
  },
};

export default function CasesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }} />
      <BreadcrumbJsonLd items={[{ name: "ホーム", href: "/" }, { name: "支援事例" }]} />
      <Header />
      <main>
        <section data-page-hero>
          <div className="mx-auto max-w-[1180px] px-6">
            <nav aria-label="パンくず" className="mb-8 flex items-center gap-2 text-[12px]">
              <Link href="/">ホーム</Link>
              <span aria-hidden>/</span>
              <span>支援事例</span>
            </nav>
            <p>Case Studies</p>
            <h1>
              <Phrase>ホームページ制作・SEO・MEOの支援事例</Phrase>
            </h1>
            <p className="max-w-[40em] text-[15px] leading-[2]">
              自社で運営している4つのサイトと、お客様のサイトの支援事例です。何に困っていて、何をしたか、ほかの会社でも使える考え方は何かを書いています。
            </p>
          </div>
        </section>

        {/* 自社で運営しているサイト */}
        <section aria-labelledby="own-cases" className="bg-white py-20 md:py-28">
          <div className="mx-auto max-w-[1180px] px-6">
            <CaseHeading en="Our Own Sites" id="own-cases">
              自社で運営しているサイト
            </CaseHeading>
            <p className="mt-5 max-w-[46em] text-[14px] leading-[2] text-[var(--v2-ink-sub)] md:text-[15px]">
              サイプレスは、給湯器・太陽光・畳・軽貨物の事業も自社で運営し、そのサイトも自分たちで作って育てています。どれも公開中なので、実物を見ていただけます。
            </p>
            <ul className="mt-14 space-y-20 md:mt-20 md:space-y-28">
              {OWN_CASES.map((c, i) => (
                <li key={c.slug} className="grid gap-8 md:grid-cols-2 md:items-center md:gap-14">
                  <Link href={`/cases/${c.slug}`} aria-label={`${c.siteName}の事例を読む`} className={`block ${i % 2 === 1 ? "md:order-2" : ""}`}>
                    <SiteScreens siteName={c.siteName} desktop={c.imageDesktop} phone={c.imagePhone} priority={i === 0} />
                  </Link>
                  <div>
                    <p className="text-[13px] font-bold text-[var(--v2-blue)]">
                      {c.siteName}
                      <span className="ml-3 font-medium text-[var(--v2-ink-sub)]">{c.industry}</span>
                    </p>
                    <h3 className="mt-3 text-[clamp(20px,2.1vw,28px)] font-bold leading-[1.5]">
                      <Link href={`/cases/${c.slug}`} className="transition-colors hover:text-[var(--v2-blue)]">
                        <Phrase>{c.title}</Phrase>
                      </Link>
                    </h3>
                    <p className="mt-4 text-[14px] leading-[2]">{c.lead}</p>
                    <dl className="mt-6 grid grid-cols-3 gap-3 border-t pt-5" style={{ borderColor: "var(--v2-line)" }}>
                      {c.figures.map((f) => (
                        <div key={f.label} className="flex flex-col-reverse justify-end">
                          <dt className="mt-1 text-[11px] font-medium leading-[1.6] text-[var(--v2-ink-sub)]">{f.label}</dt>
                          <dd className="text-[clamp(15px,1.5vw,20px)] font-bold leading-[1.4] text-[var(--v2-blue)]">
                            <Phrase>{f.value}</Phrase>
                          </dd>
                        </div>
                      ))}
                    </dl>
                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                      <ServicePills services={c.services} />
                      <ArrowLink href={`/cases/${c.slug}`} aria-label={`${c.siteName}の事例を読む`}>
                        くわしく読む
                      </ArrowLink>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* お客様のサイト */}
        <section aria-labelledby="client-cases" className="py-20 md:py-28" style={{ background: "var(--v2-bg)" }}>
          <div className="mx-auto max-w-[1180px] px-6">
            <CaseHeading en="Client Work" id="client-cases">
              お客様のサイトの支援事例
            </CaseHeading>
            <p className="mt-5 max-w-[46em] text-[14px] leading-[2] text-[var(--v2-ink-sub)] md:text-[15px]">
              会社名と店舗名は伏せています。画像は、業種のイメージのイラストです。
            </p>
            <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {CASES.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/cases/${c.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-[12px] bg-white transition-shadow duration-300 hover:shadow-[0_14px_40px_rgba(41,53,64,0.12)]"
                  >
                    <span className="relative block aspect-[3/2] overflow-hidden bg-[var(--v2-blue-pale)]">
                      <Image
                        src={c.image}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 370px, (min-width: 640px) 46vw, 100vw"
                        className="object-cover transition-transform duration-[1.2s] group-hover:scale-[1.04]"
                      />
                    </span>
                    <span className="flex flex-1 flex-col p-6">
                      <ServicePills services={c.services} />
                      <h3 className="mt-4 text-[17px] font-bold leading-[1.6] transition-colors group-hover:text-[var(--v2-blue)]">
                        <Phrase>{c.title}</Phrase>
                      </h3>
                      <span className="mt-2 block text-[12px] font-medium text-[var(--v2-ink-sub)]">
                        {c.region}｜{c.industry}
                      </span>
                      <span className="mt-3 block text-[13px] leading-[1.9]">{c.challenge.split("。")[0]}。</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 事例の書き方 */}
        <section aria-labelledby="case-policy" className="bg-white py-20 md:py-28">
          <div className="mx-auto grid max-w-[1180px] gap-10 px-6 md:grid-cols-[1fr_1.6fr] md:gap-16">
            <CaseHeading en="How We Write" id="case-policy">
              事例に書くこと、書かないこと
            </CaseHeading>
            <dl className="border-t" style={{ borderColor: "var(--v2-line)" }}>
              {[
                ["数字は、数えられるものだけ", "ページの数・機種の数・表示の速さのように、いま公開しているサイトで確かめられる数字だけを載せています。測った日と条件も書きます。"],
                ["順位や問い合わせの件数は、記録と了承がそろってから", "「問い合わせが◯倍」のような結果は、比べる期間の記録と、お客様の了承がそろったものだけを載せます。いまのところ、載せられるものはありません。"],
                ["お客様の会社名は、伏せる", "業種・地域・行ったことが分かる範囲で紹介しています。ご相談の内容が、了承なしに事例になることはありません。"],
              ].map(([q, a]) => (
                <div key={q} className="border-b py-6" style={{ borderColor: "var(--v2-line)" }}>
                  <dt className="text-[16px] font-bold leading-[1.7]">
                    <Phrase>{q}</Phrase>
                  </dt>
                  <dd className="mt-2 text-[14px] leading-[2] text-[var(--v2-ink-sub)]">{a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* 業種別の進め方 */}
        <section aria-labelledby="case-industries" className="py-20 md:py-24" style={{ background: "var(--v2-bg)" }}>
          <div className="mx-auto max-w-[1180px] px-6">
            <CaseHeading en="Industries" id="case-industries">
              業種ごとの集客の進め方
            </CaseHeading>
            <p className="mt-5 max-w-[46em] text-[14px] leading-[2] text-[var(--v2-ink-sub)] md:text-[15px]">
              事例に同じ業種が無いときは、こちらで考え方と始め方を読めます。
            </p>
            <ul className="mt-8 flex flex-wrap gap-2.5">
              {INDUSTRIES.map((x) => (
                <li key={x.href}>
                  <Link
                    href={x.href}
                    className="inline-flex min-h-[44px] items-center rounded-full border border-[var(--v2-line)] bg-white px-5 text-[14px] font-semibold transition-colors hover:border-[var(--v2-blue)] hover:text-[var(--v2-blue)]"
                  >
                    {x.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <PageContactCTA
          heading="同じように困っていることがあれば"
          body="いまのサイトやGoogleマップの状況を見て、何から始めるとよいかをお伝えします。サイトのURLだけでもご相談いただけます。"
          href="/contact?type=homepage"
          ctaLabel="無料で相談する"
        />
      </main>
      <Footer />
    </>
  );
}
