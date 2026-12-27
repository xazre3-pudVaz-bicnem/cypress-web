import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { GuideHero, GuideSection, LinkRows } from "@/components/area/GuideParts";
import FaqSection from "@/components/shared/FaqSection";
import PageContactCTA from "@/components/shared/PageContactCTA";
import RelatedPages from "@/components/shared/RelatedPages";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import { Phrase } from "@/components/ui/Phrase";
import { FAQ_CHECKED_AT, FAQ_GROUPS } from "@/lib/data/faqGroups";
import { pageMetadata } from "@/lib/pageMetadata";

const SITE_URL = "https://www.cypress-all.co.jp";
const DESCRIPTION =
  "株式会社サイプレスへの相談の前によく聞かれることをまとめました。相談と見積もりの費用、返事の早さ、料金の決まり方、契約とやめ方、補助金、パスワードの扱い、作ったものの持ち主など。サービスごとの質問は、それぞれのページにあります。";
const crumbs = [{ name: "ホーム", href: "/" }, { name: "よくある質問" }];

export const metadata: Metadata = pageMetadata({
  path: "/faq",
  title: "よくある質問｜相談・見積もり・契約・情報の扱い",
  description: DESCRIPTION,
  keywords: ["サイプレス よくある質問", "ホームページ制作 相談 無料", "ホームページ制作 見積もり 断る", "ホームページ制作 契約 やめるとき"],
  image: "b-faq",
});

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${SITE_URL}/faq#faq`,
  url: `${SITE_URL}/faq`,
  inLanguage: "ja",
  dateModified: FAQ_CHECKED_AT,
  mainEntity: FAQ_GROUPS.flatMap((g) => g.items).map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

/** サービスごとの質問は、それぞれのページの中にある */
const SERVICE_FAQ = [
  { href: "/services/web-design", title: "ホームページ制作の質問", body: "ドメインの名義、著作権、できるまでの日数、公開後の費用" },
  { href: "/services/meo", title: "Googleマップ（MEO）の質問", body: "住所を出したくないとき、口コミ、代行を頼むときの権限" },
  { href: "/services/seo", title: "検索（SEO）の質問", body: "いつ効果が出るか、記事だけの依頼、保証をうたう電話" },
  { href: "/services/aio", title: "AIの検索（AIO）の質問", body: "ChatGPTやGoogleのAIで、正しく紹介されるために" },
  { href: "/services/sns", title: "SNS運用の質問", body: "どのSNSを選ぶか、投稿の回数、曲の使い方" },
  { href: "/services/ai", title: "AI活用の質問", body: "入れた情報の扱い、小さな会社での使い道、補助" },
  { href: "/services/choosing-company", title: "会社を選ぶときの質問", body: "契約の期間、営業の電話、リース、もめたときの無料の相談先" },
];

export default function FaqPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <BreadcrumbJsonLd items={crumbs} />
      <Header />
      <main>
        <GuideHero
          en="FAQ"
          title="よくある質問"
          lead="相談の前に気になることを、頼む順番に並べました。サービスごとのくわしい質問は、下の一覧から、それぞれのページで読めます。ここに無いことは、フォームからそのままお聞きください。"
          crumbs={crumbs}
        />

        <nav aria-label="質問の分類" className="bg-white">
          <ul className="mx-auto flex max-w-[1180px] flex-wrap gap-x-6 gap-y-1 border-b border-[var(--v2-line)] px-6 py-5">
            {FAQ_GROUPS.map((g) => (
              <li key={g.id}>
                <a
                  href={`#${g.id}`}
                  className="inline-flex min-h-[44px] items-center text-[14px] font-bold text-[var(--v2-blue)] underline underline-offset-4 hover:no-underline [&_.ib]:underline [&_.ib]:underline-offset-4 hover:[&_.ib]:no-underline"
                >
                  <span>
                    <Phrase>{g.title}</Phrase>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {FAQ_GROUPS.map((g, i) => (
          <div key={g.id} id={g.id} className="scroll-mt-20">
            <FaqSection items={g.items} heading={g.title} bgColor={i % 2 === 0 ? "#FFFFFF" : "var(--v2-bg)"} />
          </div>
        ))}

        <GuideSection id="services" en="By service" title="サービスごとの質問" tone="gray" intro={<p>それぞれのページの、いちばん下にあります。</p>}>
          <LinkRows links={SERVICE_FAQ} />
        </GuideSection>

        <PageContactCTA heading="ここに無い質問も、お送りください" body="「こんなことを聞いてもよいのか」と思う質問ほど、先に聞いていただくと助かります。2営業日以内にお返事します。" href="/contact" />

        <RelatedPages
          links={[
            { href: "/process", label: "ご相談の流れ", desc: "期間の目安と、用意するもの" },
            { href: "/problems", label: "お悩みから探す", desc: "起きていること別の、最初に見る所" },
            { href: "/cases", label: "支援事例", desc: "直した所と、わけの記録" },
            { href: "/company", label: "会社概要", desc: "所在地と、事業の内容" },
          ]}
        />
      </main>
      <Footer />
    </>
  );
}
