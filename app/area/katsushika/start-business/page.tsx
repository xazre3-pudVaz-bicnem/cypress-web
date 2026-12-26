import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageContactCTA from "@/components/shared/PageContactCTA";
import FaqSection from "@/components/shared/FaqSection";
import RelatedPages from "@/components/shared/RelatedPages";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import { CompareTable, FactRows, GuideHero, GuideSection, SourceList, StatusBox, StepList } from "@/components/area/GuideParts";
import {
  INTRO_SEMINAR,
  PROGRAMS_CHECKED_AT,
  SOURCES,
  STARTUP_LOANS,
  STARTUP_SCHOOL,
  WARD_DESK,
  jaDate,
  startupSchoolStatus,
  todayJst,
} from "@/lib/data/katsushikaPrograms";

const URL = "https://www.cypress-all.co.jp/area/katsushika/start-business";
const TITLE = "葛飾区で起業・開業する人の手引き｜創業塾・融資・届出｜株式会社サイプレス";
const DESCRIPTION =
  "葛飾区で起業・開業する人向けに、無料の創業塾と相談窓口、利子の本人負担がない創業支援融資、税務署と保健所への届出、開業までの順番を、区などの公式の案内をもとにまとめました。";

/** 創業塾の受付の状況を日付で切り替えるため、1日ごとに作り直す */
export const revalidate = 86400;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["葛飾区 起業", "葛飾区 創業", "葛飾区 開業", "葛飾区 創業塾", "葛飾区 創業 融資", "葛飾区 創業相談", "葛飾区 開業届"],
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    images: [{ url: "/images/v2/og/b-area-suburb.jpg", width: 1200, height: 630 }],
    locale: "ja_JP",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: URL },
};

const FAQ = [
  {
    q: "葛飾区で起業の相談は、どこにすればよいですか？",
    a: "はじめての相談は、葛飾区の創業相談が使えます。中小企業診断士・弁護士・税理士・社会保険労務士に、無料で相談できます。予約制です。窓口は、青戸のテクノプラザかつしか1階の産業経済課 経営支援係（03-3838-5556）です。",
  },
  {
    q: "創業塾を受けると、何が変わりますか？",
    a: "受講料は無料で、経営・財務・人材育成・販路開拓を学べます。すべて受講して証明書をもらうと、会社を設立するときの登録免許税の軽減、本人の利子負担がない創業支援融資の申し込み、日本政策金融公庫の利率の引き下げなどの対象になります。区のホームページ作成費補助も、開業から1年未満で申請できます。",
  },
  {
    q: "開業届は、いつまでに出せばよいですか？",
    a: "事業を始めた日の属する年の、確定申告の期限までです。青色申告をしたい場合の申請書は期限が別で、その年の3月15日まで、1月16日以後に開業したときは開業から2か月以内です。青色申告の期限のほうが早く来ることが多いので、一緒に出すと忘れません。",
  },
  {
    q: "自宅やバーチャルオフィスでも、区の融資は使えますか？",
    a: "区の融資あっせんでは、販売・受発注・経理の仕事をいつも行っている場所を、主な事業所としています。登記だけ、郵便の受け取りだけのバーチャルオフィスは認められません。自宅で開業する場合に当てはまるかどうかは、申し込みの前に区の窓口で確かめてください。",
  },
  {
    q: "飲食店を開くときは、いつ保健所に相談しますか？",
    a: "内装の工事を始める前です。葛飾区は、都の手引きで施設の基準を確かめたうえで、着工の前に区の保健所へ相談するよう案内しています。工事のあとで基準に合わないと分かると、直すのに費用がかかります。",
  },
  {
    q: "サイプレスには、何を相談できますか？",
    a: "ホームページの制作、Googleマップの登録と運用、検索やAIの検索で見つけてもらう準備です。事業計画書・融資・許可の申請の代行は行っていません。その部分は、このページで紹介している公的な窓口にご相談ください。",
  },
];

const link = "font-bold text-[var(--v2-blue)] underline underline-offset-4 hover:no-underline";

export default function Page() {
  const today = todayJst();
  const school = startupSchoolStatus(today);

  const pageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "葛飾区で起業・開業する人の手引き",
    description: DESCRIPTION,
    url: URL,
    inLanguage: "ja",
    dateModified: PROGRAMS_CHECKED_AT,
    publisher: { "@id": "https://www.cypress-all.co.jp/#organization" },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageJsonLd) }} />
      <BreadcrumbJsonLd
        items={[{ name: "ホーム", href: "/" }, { name: "対応エリア", href: "/area" }, { name: "葛飾区", href: "/area/katsushika" }, { name: "起業・開業の手引き" }]}
      />
      <Header />
      <main>
        <GuideHero
          en="Start Up"
          title="葛飾区で起業・開業する人の手引き"
          lead="無料で受けられる相談と創業塾、本人の利子負担がない融資、税務署と保健所への届出を、順番に並べました。葛飾区・国税庁・日本政策金融公庫の案内で確かめた内容です。"
          crumbs={[{ name: "ホーム", href: "/" }, { name: "対応エリア", href: "/area" }, { name: "葛飾区", href: "/area/katsushika" }, { name: "起業・開業の手引き" }]}
        />

        <GuideSection
          id="timeline"
          en="Timeline"
          title="開業までの順番"
          intro={<p>店や事務所を構えて開業する場合の、おおよその順番です。許可が要らない仕事や、自宅で始める仕事では、もっと短くなります。</p>}
        >
          <StepList
            steps={[
              {
                title: "無料の相談と創業塾で、計画を固める",
                when: "開業の半年前から",
                body: "だれに・何を・いくらで売るか、毎月いくら要るかを、専門家と一緒に数字にします。創業塾の証明書は、融資と補助で使えます。",
              },
              {
                title: "事業計画書を作り、融資を申し込む",
                when: "3〜4か月前",
                body: "支払いが済んだ費用は、区の融資の対象になりません。物件の契約や工事の支払いより先に、窓口へ行きます。",
              },
              {
                title: "工事の前に、保健所などへ相談する",
                when: "着工の前",
                body: "飲食店・美容室・接骨院などは、設備の基準があります。図面の段階で確かめます。",
              },
              {
                title: "店の名前・住所・開業日を決めて、集客の準備を始める",
                when: "2〜3か月前",
                body: (
                  <>
                    Googleマップには、開業日の90日前から店を表示できます。くわしい順番は、
                    <Link href="/area/katsushika/startup-web-marketing" className={link}>
                      開業するときの集客の準備
                    </Link>
                    へ。
                  </>
                ),
              },
              { title: "検査を受けて、許可や確認を受ける", when: "開業の直前", body: "人を雇うときは、労働保険と社会保険の手続きも並行して進めます。" },
              { title: "開業届と、青色申告の申請書を出す", when: "開業したあと", body: "青色申告の申請書は、開業から2か月以内（1月16日以後に開業した場合）が期限です。" },
            ]}
          />
        </GuideSection>

        <GuideSection
          id="consult"
          en="Free Advice"
          title="無料で相談できる窓口"
          tone="gray"
          wide
          intro={<p>どこに聞けばよいか迷ったら、いちばん上の区の窓口から始めてください。区の専門家の相談は、予約制です。</p>}
        >
          <CompareTable
            caption="葛飾区で起業するときの相談窓口"
            head={["相談したいこと", "窓口", "連絡先"]}
            rows={[
              ["創業の全体・補助金・区の融資", <>{WARD_DESK.name}（中小企業診断士の創業相談、弁護士・税理士・社会保険労務士・ITの相談も）</>, <>{WARD_DESK.address}<br />{WARD_DESK.tel}</>],
              ["経営の相談・マル経融資", "東京商工会議所 葛飾支部", <>青戸7-2-1 テクノプラザかつしか3階<br />03-3838-5656</>],
              ["創業のための融資", "日本政策金融公庫 千住支店", <>足立区千住仲町41-1 大樹生命北千住ビル<br />0570-031-482</>],
              ["経営の相談", "東京都中小企業振興公社 城東支社", <>青戸7-2-5 城東地域中小企業振興センター<br />03-5680-4631</>],
              ["開業届・青色申告", "葛飾税務署", <>立石8-31-6（窓口は9時〜15時）<br />03-3691-0941</>],
              ["飲食店・美容室などの許可", "葛飾区保健所 生活衛生課", <>青戸4-15-14 健康プラザかつしか内<br />03-3602-1242</>],
              ["求人・雇用保険", "ハローワーク墨田", <>墨田区江東橋2-19-12<br />03-5669-8609</>],
              ["労災保険・就業規則", "向島労働基準監督署", <>墨田区東向島4-33-13<br />03-5630-1033</>],
            ]}
          />
        </GuideSection>

        <GuideSection
          id="school"
          en="Startup School"
          title="区の創業塾（受講無料）"
          intro={
            <>
              <p>葛飾区と金融機関などが開いている、国の認定を受けた講座です。経営・財務・人材育成・販路開拓の4つを学びます。</p>
              <p>
                創業について考え始めたばかりの方には、1回だけの創業入門セミナーもあります。ただし、こちらは証明書の対象になりません。
              </p>
            </>
          }
        >
          <StatusBox status={school} title={`創業塾 ${STARTUP_SCHOOL.round}`} />
          <div className="mt-8">
            <FactRows
              rows={[
                { label: "日程", value: STARTUP_SCHOOL.dates.map((d) => jaDate(d, false).replace(/（.）/, "")).join("・"), note: `2027年。すべて日曜日の${STARTUP_SCHOOL.time}です。` },
                { label: "会場", value: STARTUP_SCHOOL.place },
                { label: "受けられる人", value: "区内で創業をめざす方と、創業から5年以内の区内の事業者", note: `${STARTUP_SCHOOL.seats}。${STARTUP_SCHOOL.childcare}。` },
                {
                  label: "証明書をもらえる人",
                  value: "すべての講義を受けて、6か月以内に創業する具体的な計画がある方か、創業から5年未満の方",
                  note: "受講した年度から5年以内に、区へ申請します。発行は無料で、有効なのは交付から1年間です。",
                },
              ]}
            />
          </div>
          <h3 className="mt-10 text-[16px] font-bold leading-[1.7]">証明書でできること</h3>
          <ul className="mt-4 space-y-3 text-[14px] leading-[2]">
            {[
              "会社を設立するときの登録免許税が半分になる（株式会社の最低額は15万円が7.5万円に、合同会社は6万円が3万円に）",
              "利子の本人負担がない、区の創業支援融資を申し込める",
              "日本政策金融公庫の新規開業の融資で、利率が下がる",
              "東京都中小企業振興公社の創業助成金に申請できる",
              "国の小規模事業者持続化補助金で、上限が引き上がる",
              "区のホームページ作成費補助を、開業から1年未満でも申請できる",
            ].map((t) => (
              <li key={t} className="flex gap-3">
                <span aria-hidden className="mt-[0.85em] h-[2px] w-3 shrink-0 bg-[var(--v2-blue)]" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[13px] leading-[1.9] text-[var(--v2-ink-sub)]">
            登録免許税の軽減、区の融資、公庫の利率の引き下げは、葛飾区内で創業するときに限ります。助成金と補助金は、募集の時期と条件がそれぞれ決まっています。
          </p>
          {today <= INTRO_SEMINAR.date && (
            <p className="mt-6 rounded-[12px] bg-[var(--v2-bg)] px-5 py-4 text-[14px] leading-[1.9]">
              <strong className="font-bold">創業入門セミナー</strong>　{jaDate(INTRO_SEMINAR.date)} {INTRO_SEMINAR.time}、{INTRO_SEMINAR.place}、{INTRO_SEMINAR.seats}
            </p>
          )}
        </GuideSection>

        <GuideSection
          id="loan"
          en="Funding"
          title="区の創業の融資"
          tone="gray"
          wide
          intro={
            <>
              <p>
                葛飾区が金融機関にあっせんする融資です。区が利子と信用保証料の一部を補助するので、借りる人の負担が軽くなります。これから起業する方と、起業から2年以内の方が対象です。
              </p>
            </>
          }
        >
          <CompareTable
            caption="葛飾区の起業家支援融資と創業支援融資の違い（令和8年度）"
            head={["", "起業家支援融資", "創業支援融資"]}
            rows={[
              ["借りられる額", `${STARTUP_LOANS.limit}まで（2口まで）`, `${STARTUP_LOANS.limit}まで（1口）`],
              ["本人が払う利子", "年0.3%以内", "なし（区と金融機関が負担）"],
              ["信用保証料の補助", STARTUP_LOANS.guaranteeSupport, `${STARTUP_LOANS.guaranteeSupport}。超えた分は金融機関が負担`],
              ["返す期間", `${STARTUP_LOANS.term}（はじめの${STARTUP_LOANS.grace}は、元金の返済を待ってもらえる）`, "同じ"],
              ["おもな条件", "主な事業所が区内にある（会社は、本店の登記も区内）。起業計画書を作り、区の面談（予約制）を受ける", "左の条件に加えて、区の創業塾の証明書がある"],
              ["申し込める金融機関", "区の取扱金融機関", STARTUP_LOANS.banks.join("・")],
            ]}
          />
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <div className="rounded-[14px] bg-white p-6">
              <h3 className="text-[15px] font-bold leading-[1.7]">申し込む前に知っておくこと</h3>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[14px] leading-[1.9]">
                <li>面談は予約制で、代理の人は受けられません</li>
                <li>金融機関と信用保証協会の審査で、減額されたり、受けられなかったりすることがあります</li>
                <li>支払いが済んだ費用、生活費、資本金には使えません</li>
                <li>バーチャルオフィスは、主な事業所と認められません</li>
              </ul>
            </div>
            <div className="rounded-[14px] bg-white p-6">
              <h3 className="text-[15px] font-bold leading-[1.7]">日本政策金融公庫の創業融資</h3>
              <p className="mt-3 text-[14px] leading-[1.9]">
                これから始める方と、始めておおむね7年以内の方が対象です。限度額は7,200万円で、女性・35歳未満・55歳以上の方や、創業塾の証明書がある方は、利率が下がります。区の融資と並べて、早めに相談しておくと比べられます。
              </p>
            </div>
          </div>
        </GuideSection>

        <GuideSection
          id="paperwork"
          en="Paperwork"
          title="税務署と保健所への届出"
          intro={<p>仕事の種類によって、開業の前に許可や届出が要ります。当てはまるものだけ、早めに確かめてください。</p>}
        >
          <FactRows
            rows={[
              {
                label: "開業届（個人）",
                value: "事業を始めた年の、確定申告の期限まで",
                note: "葛飾税務署に出します。e-Tax でも出せます。",
              },
              {
                label: "青色申告の申請書",
                value: "その年の3月15日まで。1月16日以後に開業したときは、開業から2か月以内",
                note: "期限を過ぎると、その年は青色申告ができません。",
              },
              {
                label: "飲食店など",
                value: "工事の前に、保健所へ相談。営業の許可を受けてから開店",
                note: "申請書のほかに、図面2通と、食品衛生責任者の資格を証明するものが要ります。",
              },
              {
                label: "美容室・理容室",
                value: "開く前に、保健所へ開設届を出して検査を受ける",
                note: "検査の手数料は、どちらも16,000円です。窓口へ行く前に、予約の連絡をします。図面ができた段階で、事前の相談もできます。",
              },
              {
                label: "接骨院・鍼灸院など",
                value: "保健所への開設の届出。間取りと院の名前は、直せるうちに保健所で確かめる",
                note: "看板やチラシ、ホームページの書き方には、国の広告のガイドラインがあります。出張だけで行う施術にも、届出があります。",
              },
            ]}
          />
        </GuideSection>

        <FaqSection items={FAQ} heading="起業・開業についてのよくある質問" bgColor="var(--v2-bg)" structuredData />

        <SourceList
          checkedAt={PROGRAMS_CHECKED_AT}
          sources={[
            SOURCES.startup,
            SOURCES.startupSchool,
            SOURCES.loan,
            SOURCES.loanGuide,
            SOURCES.jfc,
            SOURCES.ntaOpen,
            SOURCES.ntaBlue,
            SOURCES.foodPermit,
            SOURCES.beautySalon,
            SOURCES.barber,
            SOURCES.treatment,
          ]}
        />

        <RelatedPages
          links={[
            { href: "/area/katsushika/startup-web-marketing", label: "開業するときの集客の準備", desc: "いつ・何を・どの順番で" },
            { href: "/area/katsushika/web-design-subsidy", label: "ホームページ作成費補助", desc: "金額・対象・申請の順番" },
            { href: "/area/katsushika/web-design", label: "葛飾区のホームページ制作", desc: "3つの大きさと、費用の決まり方" },
            { href: "/partner/katsushika-startup", label: "販売パートナー制度", desc: "開業したばかりの方の、もう1つの収入" },
          ]}
        />

        <PageContactCTA
          heading="開業に合わせた集客の相談"
          body="開業の時期と、お店や仕事の内容を教えてください。ホームページとGoogleマップを、いつまでに、どこまで用意するかを一緒に決めます。"
          href="/contact?type=startup"
          ctaLabel="開業の集客を相談する（無料）"
        />
      </main>
      <Footer />
    </>
  );
}
