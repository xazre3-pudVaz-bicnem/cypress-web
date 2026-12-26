import Image from "next/image";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FaqSection from "@/components/shared/FaqSection";
import PageContactCTA from "@/components/shared/PageContactCTA";
import RelatedPages from "@/components/shared/RelatedPages";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import { CompareTable, FactRows, GuideHero, GuideSection, SourceList } from "@/components/area/GuideParts";
import { Phrase } from "@/components/ui/Phrase";
import { INDUSTRY_GUIDES, MEO_GUIDES } from "@/lib/data/industryGuides";
import { G, INDUSTRY_CHECKED_AT } from "@/lib/data/industryGuides/common";
import { pageMetadata } from "@/lib/pageMetadata";

export const metadata = pageMetadata({
  path: "/industries",
  title: "業種別の集客｜先に整えることと、広告・ホームページのきまり",
  description:
    "飲食店・美容室・クリニック・整骨院・工務店・水道・不動産・塾・士業など14の業種について、選ばれる理由の見せ方と、広告やホームページに書けること・書けないことをまとめました。",
  keywords: ["業種別 集客", "業種別 ホームページ", "広告 きまり 業種", "店舗 集客 方法", "業種別 MEO対策"],
  image: "i-local",
});

const crumbs = [{ name: "ホーム", href: "/" }, { name: "業種別の集客" }];
const GROUPS = [...new Set(INDUSTRY_GUIDES.map((g) => g.group))];

const linkClass = "font-bold text-[var(--v2-blue)] underline underline-offset-4 hover:no-underline";

/** お客様の探し方で分けると、先に整えるものが決まる */
const PATTERNS: { how: string; who: string; first: string }[] = [
  { how: "いますぐ来てほしい", who: "水道・鍵・給湯器・エアコンの修理", first: "地図の登録と電話番号。うかがえる地域と時間、料金の決まり方を1枚のページに" },
  { how: "近くで探す", who: "飲食店・美容室・クリニック・整骨院・クリーニング", first: "地図の営業時間・写真・口コミへの返信。予約の入口を1つに" },
  { how: "何社かを比べて決める", who: "リフォーム・工務店・不動産・塾・ハウスクリーニング", first: "総額の例、事例、担当する人。見積もりや体験までの流れ" },
  { how: "困りごとから調べ始める", who: "弁護士・税理士・行政書士・社会保険労務士", first: "困りごとの言葉で書いた説明のページ。費用の例と、最初の相談でできること" },
  { how: "写真を見て決める", who: "ネイル・まつげ・トリミング・花屋・菓子店", first: "実際の仕上がりの写真。料金・所要時間・予約の方法へつながる案内" },
];

const faqItems = [
  {
    q: "自分の業種が一覧にありません。",
    a: "「小売店・地域の店の集客」のページに、写真館・宿・運送・修理など、いろいろな業種に共通する内容をまとめています。上の「お客様の探し方」の表で、近いものから始める方法もあります。許可や資格のいる仕事は、広告のきまりがないかを、業界の団体や役所の窓口で先に確かめてください。",
  },
  {
    q: "ホームページやSNSも、広告のきまりの対象になりますか？",
    a: "業種によって違いますが、医療機関のホームページは、2018年6月から広告のきまりの対象です。整骨院・鍼灸院でも、案内の内容や見せ方によってはSNSの投稿が広告になり得るとされています。景品表示法は、どの業種のホームページ・チラシ・SNSにも関わります。",
  },
  {
    q: "お客様に口コミをお願いしてもよいですか？",
    a: "多くの店では、来てくださった方へ同じように投稿をお願いできます。割引や品物と引き換えにする、良い感想の人だけを選んで頼む、その場で書いてもらう、書く内容を指定する、といった方法はGoogleが禁止しています。医療機関や、整骨院・鍼灸院は、お願いすること自体に別のきまりがあるため、それぞれのページをご覧ください。",
  },
  {
    q: "文章がきまりに合っているか、確かめてもらえますか？",
    a: "公開されている法律・ガイドラインをもとに、直したほうがよい表現をお伝えできます。最後に決めるのは役所や業界の団体のため、判断が分かれる表現は、保健所などの窓口への確かめ方も合わせてお伝えします。法律の相談は、弁護士にお願いしてください。",
  },
];

export default function IndustriesPage() {
  const pageJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "業種別の集客",
    description: metadata.description,
    url: "https://www.cypress-all.co.jp/industries",
    inLanguage: "ja",
    dateModified: INDUSTRY_CHECKED_AT,
    publisher: { "@id": "https://www.cypress-all.co.jp/#organization" },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageJsonLd) }} />
      <BreadcrumbJsonLd items={crumbs} />
      <Header />
      <main>
        <GuideHero
          en="Industries"
          title="業種別の集客と、広告・ホームページのきまり"
          lead="同じ「集客」でも、水漏れの修理と塾の体験では、お客様の探し方が違います。広告に書けることも、業種ごとに法律や業界の基準で決まっています。業種ごとに、先に整えることと守ることを分けてまとめました。"
          crumbs={crumbs}
        />

        <GuideSection id="find" en="Find" title="業種から選ぶ" tone="white" wide>
          <div className="space-y-12">
            {GROUPS.map((group) => (
              <div key={group}>
                <h3 className="border-b border-[var(--v2-line)] pb-3 text-[15px] font-bold leading-[1.6]">{group}</h3>
                <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {INDUSTRY_GUIDES.filter((g) => g.group === group).map(({ guide, hint }) => (
                    <li key={guide.path}>
                      <Link
                        href={guide.path}
                        className="group flex h-full overflow-hidden rounded-[12px] border border-[var(--v2-line)] bg-white transition-shadow duration-300 hover:shadow-[0_10px_30px_rgba(41,53,64,0.12)]"
                      >
                        <span className="relative block w-[34%] shrink-0 bg-[var(--v2-blue)]">
                          <Image src={`/images/v2/${guide.image}.jpg`} alt="" fill sizes="(min-width: 1024px) 130px, (min-width: 640px) 17vw, 34vw" className="object-cover object-[72%_50%]" />
                        </span>
                        <span className="flex min-w-0 flex-1 flex-col justify-center px-4 py-5">
                          <span className="block text-[15px] font-bold leading-[1.6] transition-colors group-hover:text-[var(--v2-blue)]">
                            <Phrase>{guide.label}</Phrase>
                          </span>
                          <span className="mt-1 block text-[12px] leading-[1.7] text-[var(--v2-ink-sub)]">
                            <Phrase>{hint}</Phrase>
                          </span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </GuideSection>

        <GuideSection
          id="patterns"
          en="How they look"
          title="お客様の探し方で、先に整えるものが変わる"
          tone="gray"
          wide
          intro={<p>業種の名前よりも、「どんなときに探されるか」で考えると、最初の一手が決まります。1つの会社に、2つの探し方があることもあります。</p>}
        >
          <CompareTable caption="お客様の探し方と、先に整えるもの" head={["探し方", "業種の例", "先に整えるもの"]} rows={PATTERNS.map((p) => [p.how, p.who, p.first])} />
        </GuideSection>

        <GuideSection
          id="rules"
          en="Rules"
          title="業種ごとの、広告とホームページの主なきまり"
          tone="white"
          wide
          intro={<p>いちばん見落としやすいものを1つずつ選びました。くわしい内容と、もとになる法律・業界の基準は、それぞれのページにあります。</p>}
        >
          <CompareTable
            caption="業種ごとの広告とホームページの主なきまり"
            head={["業種（くわしいページへ）", "見落としやすいきまり"]}
            rows={INDUSTRY_GUIDES.map(({ guide }) => [
              <Link key={guide.path} href={guide.path} className={`${linkClass} hover:[&_.ib]:no-underline [&_.ib]:underline`}>
                <Phrase>{guide.label}</Phrase>
              </Link>,
              guide.rule,
            ])}
          />
        </GuideSection>

        <GuideSection
          id="google"
          en="Google Maps"
          title="どの業種でも同じ、Googleマップのきまり"
          tone="gray"
          intro={<p>守らないと、登録が止まったり、口コミが消えたりすることがあります。</p>}
        >
          <FactRows
            rows={[
              { label: "店の名前", value: "看板と同じ名前だけにします。地域の名前、宣伝の言葉、営業時間、電話番号は足しません。" },
              { label: "カテゴリ", value: "中心の仕事に合うものを、できるだけ少なく選びます。" },
              { label: "住所", value: "店の名前の看板が常に出ている場所だけです。お客様のところへ行く仕事は、住所を隠して、うかがう地域を登録します。" },
              { label: "営業時間", value: "お客様に対応できる時間を入れます。完全予約制や、日によって変わる仕事は、時間を入れません。" },
              { label: "口コミ", value: "割引や品物と引き換えにしない、良い感想の人だけに頼まない、その場で書かせない、内容を指定しない。" },
              { label: "順位", value: "お金を払って上げてもらうことはできません。関連性・距離・知名度をもとに決まると説明されています。" },
            ]}
          />
          <p className="mt-6 text-[15px] leading-[2]">
            項目ごとの入れ方は
            <Link href="/meo/google-business-profile" className={linkClass}>
              Googleビジネスプロフィールの登録と直し方
            </Link>
            、口コミの返し方は
            <Link href="/meo/review-management" className={linkClass}>
              口コミの返信と増やし方
            </Link>
            にまとめています。
          </p>
        </GuideSection>

        <FaqSection structuredData items={faqItems} heading="業種別の集客の、よくある質問" bgColor="#FFFFFF" />

        <SourceList
          sources={[G.info, G.prohibited, G.reviews, G.rank, G.area]}
          checkedAt={INDUSTRY_CHECKED_AT}
          note="業種ごとの法律・業界の基準の出典は、それぞれのページの下にあります。"
        />

        <PageContactCTA heading="あなたの業種で、先に直すところをお伝えします" body="業種と、ホームページかGoogleマップのURLをお知らせください。お客様の探し方に合わせて、直す順番をお返事します。" />

        <RelatedPages
          links={[
            ...MEO_GUIDES.map((g) => ({ href: g.path, label: g.label, desc: "Googleマップの登録と口コミのきまり" })),
            { href: "/cases", label: "事例", desc: "行ったことと、いまのサイト" },
            { href: "/services", label: "サービスの一覧", desc: "困りごとから、頼む内容を選ぶ" },
          ]}
        />
      </main>
      <Footer />
    </>
  );
}
