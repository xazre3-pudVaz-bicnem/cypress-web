import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageContactCTA from "@/components/shared/PageContactCTA";
import FaqSection from "@/components/shared/FaqSection";
import RelatedPages from "@/components/shared/RelatedPages";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import SubsidyEstimator from "@/components/area/SubsidyEstimator";
import { CompareTable, FactRows, GuideHero, GuideSection, MarkList, SourceList, StatusBox, StepList } from "@/components/area/GuideParts";
import { HP_SUBSIDY, PROGRAMS_CHECKED_AT, SOURCES, WARD_DESK, hpSubsidyStatus, jaDate, todayJst } from "@/lib/data/katsushikaPrograms";

const URL = "https://www.cypress-all.co.jp/area/katsushika/web-design-subsidy";
const TITLE = "葛飾区のホームページ作成費補助｜金額・対象・申請の順番｜株式会社サイプレス";
const DESCRIPTION =
  "葛飾区の補助では、ホームページを新しく作る費用の2分の1が、日本語のみは5万円、外国語対応は8万円まで戻ります。対象になる人、ならない費用、着手前の申請から入金までの順番と必要書類をまとめました。";

/** 受付の状況を日付で切り替えるため、1日ごとに作り直す */
export const revalidate = 86400;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["葛飾区 ホームページ 補助金", "葛飾区 ホームページ作成費補助", "葛飾区 ホームページ制作 補助金", "葛飾区 補助金 個人事業主", "葛飾区 ECサイト 補助金"],
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    images: [{ url: "/images/v2/og/b-web-devices.jpg", width: 1200, height: 630 }],
    locale: "ja_JP",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: URL },
};

const FAQ = [
  {
    q: "個人事業主でも使えますか？",
    a: "使えます。葛飾区内に主な事業所があり、区内で引き続き1年以上営業していることが条件です。申請のときに、開業届の写しか、直近の確定申告書の控えの写し2年分を付けます。区の外に住んでいる方は、葛飾区と、お住まいの市区町村の両方の納税証明書が要ります。",
  },
  {
    q: "開業したばかりでも申請できますか？",
    a: "原則は、区内で1年以上の営業が必要です。ただし、葛飾区の創業塾の講座をすべて受講して創業した方は、1年未満でも対象になります。",
  },
  {
    q: "いまあるホームページの手直しにも使えますか？",
    a: "全面的に作り直す場合は対象です。区の手引きでは、画像の差し替えやページの追加ではなく、全面的なデザインの変更を指すと説明されています。",
  },
  {
    q: "自社のサイトとは別に、新しい事業のサイトを作るときは？",
    a: "すでに自社のホームページをお持ちの場合は対象外と、区の「よくあるお問合せ」で案内されています。いまのサイトを全面的に作り直して、その中に新しい事業のページを入れる形にできないかを考えます。",
  },
  {
    q: "ネットショップだけを作るときも使えますか？",
    a: "ネットショップ（ECサイト）だけでは対象になりません。ホームページの新規作成か全面的な作り直しと同時に申請すると、10万円を上限に上乗せされます。EC と PR動画の補助は、1回限りです。",
  },
  {
    q: "制作会社に頼んだあとでも申請できますか？",
    a: "制作に着手する前の申請が条件です。契約や発注を先に済ませてよいかどうかは、進める前に区の窓口で確かめてください。見積書の段階で申請の準備を始めるのが安全です。",
  },
  {
    q: "サーバーやドメインの費用も対象になりますか？",
    a: "対象になりません。パソコンやソフトの購入費、ドメインやサーバーの維持費、公開したあとの管理の費用は、補助の対象から外れます。消費税も対象外です。",
  },
  {
    q: "申請の書類は、代わりに出してもらえますか？",
    a: "申請は、補助を受ける会社・個人事業主ご本人から区へ出していただきます。サイプレスは、申請に付ける見積書を、対象になる費用とならない費用に分けて作ります。補助が受けられることや金額は、区の審査で決まるため、お約束はできません。",
  },
];

export default function Page() {
  const today = todayJst();
  const status = hpSubsidyStatus(today);

  const pageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "葛飾区のホームページ作成費補助",
    description: DESCRIPTION,
    url: URL,
    inLanguage: "ja",
    dateModified: PROGRAMS_CHECKED_AT,
    about: { "@type": "GovernmentService", name: "ホームページ作成費補助事業", serviceOperator: { "@type": "GovernmentOrganization", name: "葛飾区" }, areaServed: "東京都葛飾区" },
    publisher: { "@id": "https://www.cypress-all.co.jp/#organization" },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageJsonLd) }} />
      <BreadcrumbJsonLd
        items={[{ name: "ホーム", href: "/" }, { name: "対応エリア", href: "/area" }, { name: "葛飾区", href: "/area/katsushika" }, { name: "ホームページ作成費補助" }]}
      />
      <Header />
      <main>
        <GuideHero
          en="Subsidy"
          title="葛飾区のホームページ作成費補助"
          lead="葛飾区で1年以上営業している会社と個人事業主は、ホームページを新しく作る費用、全面的に作り直す費用の一部を、区から補助してもらえます。金額・対象・申請の順番を、区の手引きをもとにまとめました。"
          crumbs={[{ name: "ホーム", href: "/" }, { name: "対応エリア", href: "/area" }, { name: "葛飾区", href: "/area/katsushika" }, { name: "ホームページ作成費補助" }]}
        />

        <GuideSection id="outline" en="At a Glance" title="補助の金額と期限">
          <StatusBox status={status} title={`${HP_SUBSIDY.fiscalYear}の申請`} />
          <div className="mt-8">
            <FactRows
              rows={[
                { label: "補助の割合", value: "対象の費用の2分の1", note: "消費税を抜いた金額で計算し、千円未満は切り捨てます。" },
                { label: "上限", value: "日本語のみは5万円、外国語にも対応するときは8万円" },
                { label: "同時に作るときの上乗せ", value: "ECサイトの新規構築は10万円まで、PR動画は2万円まで", note: "ホームページの補助と同時に申請したときだけです。それぞれ1回限りです。" },
                { label: "申請の期限", value: `${jaDate(HP_SUBSIDY.applyBy)}必着`, note: "受付順です。区の予算がなくなると、期限の前でも終わります。" },
                { label: "完成と報告の期限", value: `${jaDate(HP_SUBSIDY.reportBy)}まで`, note: "完成・支払い・実績報告書の提出を、この日までに終えます。" },
                {
                  label: "申請する窓口",
                  value: WARD_DESK.name,
                  note: `${WARD_DESK.address}　電話 ${WARD_DESK.tel}。オンラインと郵送でも受け付けています。`,
                },
              ]}
            />
          </div>
        </GuideSection>

        <GuideSection
          id="estimate"
          en="Estimate"
          title="いくら戻るかを計算する"
          tone="gray"
          wide
          intro={
            <>
              <p>
                日本語だけのホームページは、対象の費用が10万円のところで上限の5万円に届きます。それより費用がかかっても、補助は5万円です。
              </p>
              <p>お金が戻るのは、完成して支払いを済ませ、区の審査が終わったあとです。制作費は、いったん全額を用意しておく必要があります。</p>
            </>
          }
        >
          <SubsidyEstimator />
        </GuideSection>

        <GuideSection id="who" en="Who Can Apply" title="対象になる人、ならない人" wide>
          <div className="grid gap-5 md:grid-cols-2">
            <MarkList
              kind="yes"
              title="次のすべてに当てはまる人"
              items={[
                "中小企業（個人事業主を含む）で、葛飾区内に主な事業所がある",
                "区内で、引き続き1年以上営業している（区の創業塾をすべて受講して創業した人は、1年未満でもよい）",
                "前年度の法人都民税（個人事業主は特別区民税など）を滞納していない",
                "国やほかの自治体から、同じ趣旨の補助を受けていない",
                "過去2年度（令和6年度・7年度）に、この補助を受けていない",
                "まだ制作に着手していない",
                "できあがったホームページで、区内に本店か事業所があると分かる",
              ]}
            />
            <MarkList
              kind="no"
              title="対象にならない例"
              items={[
                "区の外の事業所だけを紹介するホームページ",
                "すでに自社のサイトがあり、別の事業のサイトを新しく作る",
                "ほかの会社が運営するサイトの中に、自社のページを作る",
                "制作会社に直接頼まず、仲介の会社を通して作る",
                "東京信用保証協会の保証の対象にならない業種",
                "ホームページの制作を仕事にしている会社",
              ]}
            />
          </div>
        </GuideSection>

        <GuideSection id="cost" en="What Counts" title="対象になる費用、ならない費用" tone="gray" wide>
          <div className="grid gap-5 md:grid-cols-2">
            <MarkList
              kind="yes"
              title="対象になる費用"
              items={[
                "自社のホームページを、新しく作るための委託費",
                "いまのホームページを、全面的に作り直すための委託費",
                "上の2つと同時に、新しく外国語に対応するための費用（日本語を含めて2か国語以上。一部のページだけは対象外）",
                "上の2つと同時に、ホームページの中にECサイトやPR動画を新しく作る委託費",
              ]}
            />
            <MarkList
              kind="no"
              title="対象にならない費用"
              items={[
                "画像の差し替えや、ページの追加だけの手直し",
                "外国語に対応するためだけの手直し",
                "パソコンやソフトの購入費",
                "ドメイン・サーバーの維持費、ECサイトや動画の維持管理の費用",
                "消費税",
              ]}
            />
          </div>
        </GuideSection>

        <GuideSection
          id="flow"
          en="Procedure"
          title="申請から入金までの順番"
          intro={
            <>
              <p>制作を始める前に申請します。先に作り始めてしまうと、対象になりません。</p>
              <p>様式は、区のページからダウンロードできます。</p>
            </>
          }
        >
          <StepList
            steps={[
              {
                title: "作る内容を決めて、見積書をもらう",
                body: "見積書の写しは、申請に付ける書類です。制作の委託費と、対象にならない費用（ドメイン・サーバー・公開後の管理など）を分けて書いてもらいます。",
              },
              {
                title: "書類をそろえて、区に申請する",
                when: `${jaDate(HP_SUBSIDY.applyBy)}必着`,
                body: (
                  <ul className="list-disc space-y-1 pl-5">
                    <li>交付申請書・事業計画書・企業概要（区の様式）</li>
                    <li>制作の委託費の見積書の写し（ECサイト・PR動画も、それぞれ）</li>
                    <li>会社は、前年度の法人都民税の納税証明書（原本）。区役所2階の都税事務所で取れます</li>
                    <li>個人事業主は、開業届の写しか確定申告書の控えの写し2年分と、特別区民税の納税証明書</li>
                  </ul>
                ),
              },
              { title: "ホームページを作る", body: "いつから制作を始めてよいかは、申請のときに窓口で確かめてください。" },
              { title: "完成・公開して、制作費を支払う", body: "請求書と領収書は、次の報告で使います。なくさないように保管します。" },
              {
                title: "実績報告書を出す",
                when: `${jaDate(HP_SUBSIDY.reportBy)}まで`,
                body: "実績報告書に、請求書と領収書の写しを付けて出します。期限までに完成していないときや、書類がそろわないときは、補助を受けられません。",
              },
              { title: "区から通知が届く", body: "報告の審査が終わると、交付決定の通知書が届きます。" },
              { title: "請求書を出して、補助金を受け取る", body: "通知を受け取ったら、区の様式の請求書を、郵送・持参・メールのどれかで出します。" },
            ]}
          />
        </GuideSection>

        <GuideSection id="timing" en="Timing" title={status.state === "closed" ? "次の年度の申請に向けて" : "今年度に間に合わせるには"} tone="gray">
          <div className="space-y-4 text-[15px] leading-[2]">
            {status.state === "closed" ? (
              <>
                <p>
                  {HP_SUBSIDY.fiscalYear}の受付は終わりました。{HP_SUBSIDY.fiscalYear}は、4月1日から受け付けていました。次の年度に申請するなら、3月までに作る内容を決めて見積書を取っておくと、春から動けます。
                </p>
                <p>受付順で予算の範囲内という決まりなので、早い時期の申請が確実です。次の年度の条件は、区の発表を確かめてください。</p>
              </>
            ) : (
              <>
                <p>
                  締め切りは、申請が{jaDate(HP_SUBSIDY.applyBy, false)}、完成と報告が{jaDate(HP_SUBSIDY.reportBy, false)}です。作る期間を考えると、申請の期限ぎりぎりでは間に合いません。
                </p>
                <p>
                  サイプレスの場合、10〜15ページの会社のサイトは、公開まで2〜3か月が目安です。
                  {status.state === "open"
                    ? "今年度に終えるなら、年が明けてすぐに内容を決めて申請する必要があります。ページをしぼって、先に小さく公開する方法もあります。"
                    : "この時期から新しく作り始めると、3月31日までの完成は難しくなります。4月からの次の年度に申請する前提で、内容と見積もりを先に固めておくほうが安全です。"}
                </p>
                <p>間に合わないときは、次の年度に申請する方法があります。次の年度の金額と条件は、区の発表を待って確かめてください。</p>
              </>
            )}
          </div>
        </GuideSection>

        <GuideSection
          id="other"
          en="Other Programs"
          title="ホームページのほかにも使える制度"
          wide
          intro={<p>予約システムや会計ソフト、キャッシュレス決済の機器は、ホームページの補助ではなく、別の補助の対象です。</p>}
        >
          <CompareTable
            caption="葛飾区のホームページ作成費補助と、デジタル化支援事業費補助金の違い"
            head={["", "ホームページ作成費補助", "デジタル化支援事業費補助金"]}
            rows={[
              ["使えるもの", "ホームページの新規作成・全面的な作り直し、同時に作るECサイト・PR動画", "勤怠や在庫の管理などのソフト、クラウドの利用料（1年分）、一緒に使う機器、区内の店のキャッシュレス決済の機器など"],
              ["使えないもの", "ソフトや機器の購入費、維持費", "ホームページ・ECサイトの作成費、スマートフォン、基本的な表計算ソフトなど"],
              ["金額", "2分の1・5万円まで（外国語対応は8万円まで）", "2分の1・50万円まで（機器は20万円まで）"],
              ["申請の前にすること", "見積書を取る", "区のIT相談を受けて、診断書を出してもらう（相談から2〜3週間）"],
              ["申請の期限", `${jaDate(HP_SUBSIDY.applyBy)}必着`, `${jaDate(HP_SUBSIDY.applyBy)}必着`],
            ]}
          />
          <p className="mt-5 max-w-[52em] text-[14px] leading-[2] text-[var(--v2-ink-sub)]">
            区のIT相談（水曜日・予約制）では、ホームページの作成や更新の相談もできます。開業したばかりの方の融資や創業塾は、
            <Link href="/area/katsushika/start-business" className="font-bold text-[var(--v2-blue)] underline underline-offset-4 hover:no-underline">
              葛飾区で起業・開業する人の手引き
            </Link>
            にまとめています。
          </p>
        </GuideSection>

        <GuideSection
          id="cypress"
          en="What We Do"
          title="サイプレスに頼むときの進め方"
          tone="gray"
          intro={<p>サイプレスは、葛飾区亀有の会社です。企画・制作・公開後の更新まで、直接お引き受けします。</p>}
        >
          <FactRows
            rows={[
              { label: "見積書", value: "補助の対象になる制作費と、対象にならない費用を分けて出します。ご相談とお見積もりは無料です。" },
              { label: "日程", value: "着手の前に申請できるように、見積書を先にお渡しし、申請が済んでから制作に入ります。" },
              { label: "ページの内容", value: "区内に本店か事業所があると分かるように、会社やお店の情報のページに所在地を載せます。" },
              { label: "完成のとき", value: "実績報告に付ける請求書と領収書を、制作費の内訳が分かる形でお渡しします。" },
              { label: "公開したあと", value: "Googleマップの情報とそろえ、検索で見つけてもらうための手入れを続けられます。" },
            ]}
          />
        </GuideSection>

        <FaqSection items={FAQ} heading="補助についてのよくある質問" structuredData />

        <SourceList
          checkedAt={PROGRAMS_CHECKED_AT}
          sources={[SOURCES.hpSubsidy, SOURCES.hpSubsidyGuide, SOURCES.hpSubsidyFaq, SOURCES.digital, SOURCES.itConsult]}
        />

        <RelatedPages
          links={[
            { href: "/area/katsushika/web-design", label: "葛飾区のホームページ制作", desc: "3つの大きさと、費用の決まり方" },
            { href: "/area/tokyo", label: "東京23区のホームページ補助金", desc: "事務所がほかの区にある人は、こちらで" },
            { href: "/area/katsushika/start-business", label: "葛飾区で起業・開業する人の手引き", desc: "創業塾・融資・届出" },
            { href: "/area/katsushika/startup-web-marketing", label: "開業するときの集客の準備", desc: "いつ・何を・どの順番で" },
            { href: "/cases", label: "ホームページ制作の事例", desc: "自社で運営する4つのサイト" },
          ]}
        />

        <PageContactCTA
          heading="補助を使ったホームページ制作の相談"
          body="作りたい内容と、いまのホームページの有無を教えてください。補助の対象になる費用と、ならない費用を分けて、お見積もりします。"
          href="/contact?type=homepage"
          ctaLabel="見積もりを頼む（無料）"
          note="補助を受けられるかどうかと金額は、葛飾区の審査で決まります。"
        />
      </main>
      <Footer />
    </>
  );
}
