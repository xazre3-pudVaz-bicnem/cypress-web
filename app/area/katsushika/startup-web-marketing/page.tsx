import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageContactCTA from "@/components/shared/PageContactCTA";
import FaqSection from "@/components/shared/FaqSection";
import RelatedPages from "@/components/shared/RelatedPages";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import { CompareTable, FactRows, GuideHero, GuideSection, MarkList, SourceList, StepList } from "@/components/area/GuideParts";
import { PROGRAMS_CHECKED_AT, SOURCES } from "@/lib/data/katsushikaPrograms";

const URL = "https://www.cypress-all.co.jp/area/katsushika/startup-web-marketing";
const TITLE = "葛飾区で開業するときの集客の準備｜いつ・何を・どの順番で｜株式会社サイプレス";
const DESCRIPTION =
  "葛飾区で店や事務所を開く人向けの、集客の準備の順番です。Googleマップは開業日の90日前から表示できます。最初に作るホームページの中身と、区の補助を使う時期も紹介します。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["葛飾区 開業 集客", "葛飾区 開業 ホームページ", "葛飾区 創業 集客", "開業前 Googleマップ 登録", "葛飾区 Googleビジネスプロフィール 開業"],
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    images: [{ url: "/images/v2/og/b-meo-store.jpg", width: 1200, height: 630 }],
    locale: "ja_JP",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: URL },
};

const FAQ = [
  {
    q: "開業の前に、Googleマップへ店を載せられますか？",
    a: "載せられます。Googleビジネスプロフィールを作り、開業日を入れてからオーナー確認を済ませると、開業日の90日前から表示されます。入れられるのは、1年先の日付までです。開業日を入れないまま確認すると、もう営業しているように見えるので、順番に気をつけてください。",
  },
  {
    q: "ホームページは、開業の前に要りますか？",
    a: "開業日には、住所・営業時間・メニューや料金・予約の方法が分かるページがあると安心です。はじめから大きなサイトを作る必要はありません。基本の5ページから始めて、お客様に聞かれたことを足していくほうが、むだがありません。",
  },
  {
    q: "SNSだけでは足りませんか？",
    a: "はじめはSNSでも、店のことは伝わります。ただ、SNSの投稿は流れていくので、料金や場所を調べている人には見つけにくくなります。変わらない情報はGoogleマップとホームページに置き、日々のようすをSNSに出す分け方がおすすめです。",
  },
  {
    q: "口コミを書いてくれたお客様に、割引をしてもよいですか？",
    a: "Googleは、口コミの投稿と引き換えに、割引・無料の商品・お金などを渡すことを禁じています。来店のお礼と一緒に「よろしければ感想をお寄せください」と伝えるだけにしてください。",
  },
  {
    q: "葛飾区のホームページ作成費補助は、開業するときに使えますか？",
    a: "区の創業塾をすべて受講して創業した方は、開業から1年未満でも対象です。それ以外の方は、区内で1年以上営業してからになります。どちらの場合も、制作に着手する前の申請が条件です。",
  },
];

const link = "font-bold text-[var(--v2-blue)] underline underline-offset-4 hover:no-underline";

export default function Page() {
  const pageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "葛飾区で開業するときの集客の準備",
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
        items={[{ name: "ホーム", href: "/" }, { name: "対応エリア", href: "/area" }, { name: "葛飾区", href: "/area/katsushika" }, { name: "開業の集客準備" }]}
      />
      <Header />
      <main>
        <GuideHero
          en="Opening"
          title="葛飾区で開業するときの集客の準備"
          lead="開業の日に、近くの人が店の名前と場所を知っている。そのために、いつ・何を・どの順番で用意するかをまとめました。お金をかけずに自分でできることから並べています。"
          crumbs={[{ name: "ホーム", href: "/" }, { name: "対応エリア", href: "/area" }, { name: "葛飾区", href: "/area/katsushika" }, { name: "開業の集客準備" }]}
        />

        <GuideSection
          id="schedule"
          en="Countdown"
          title="開業日から逆算した準備の順番"
          intro={
            <>
              <p>いちばん先に手を付けるのは、Googleマップです。無料で、開業の90日前から店を表示できます。</p>
              <p>店の名前・住所・電話番号の書き方は、最初に1つに決めて、看板・マップ・ホームページ・SNSで同じにそろえます。</p>
            </>
          }
        >
          <StepList
            steps={[
              {
                title: "店の名前・住所・開業日・電話番号を決める",
                when: "3か月より前",
                body: "ホームページの住所（ドメイン）も、店の名前が決まったら取っておきます。",
              },
              {
                title: "Googleビジネスプロフィールを作る",
                when: "90日前",
                body: "開業日を入れてから、オーナー確認を済ませます。工事のようすや開業のお知らせを、写真と投稿で出せます。",
              },
              {
                title: "ホームページを公開する",
                when: "30日前まで",
                body: "検索に出るまでには時間がかかります。開業の日ではなく、その前に公開しておきます。",
              },
              {
                title: "近所に知らせる",
                when: "2週間前から",
                body: "店の前の貼り紙、近くの店や家へのチラシ、SNSで開業日を知らせます。どれにも、ホームページかマップの二次元コードを付けます。",
              },
              {
                title: "営業時間を確かめて、口コミをお願いする",
                when: "開業の日から",
                body: "開業から90日間は、Googleのプロフィールに「最近開店したお店」と表示されます。この時期の写真と口コミは、あとまで残ります。",
              },
              {
                title: "聞かれたことを、ページに足す",
                when: "開業から3か月",
                body: "電話や店頭でよく聞かれたことを、ホームページの「よくある質問」に書き足します。",
              },
            ]}
          />
        </GuideSection>

        <GuideSection
          id="map"
          en="Google Maps"
          title="開業前のGoogleマップの登録で気をつけること"
          tone="gray"
          wide
          intro={<p>「駅名＋業種」で探す人は、まず地図を見ます。開業前の登録は、手順をまちがえると、営業中と表示されてしまいます。</p>}
        >
          <div className="grid gap-5 md:grid-cols-2">
            <MarkList
              kind="yes"
              title="しておくこと"
              items={[
                "オーナー確認の前に、開業日（年と月）を入れる",
                "業種（カテゴリ）は、いちばん多く受ける仕事に合わせる",
                "外観・入り口・店内・商品の写真を、開業の前から足していく",
                "定休日と営業時間を、開業日に合わせて入れる",
                "お客様がよく聞くこと（駐車場・支払い方法・予約の要否）を、属性や説明に書く",
              ]}
            />
            <MarkList
              kind="no"
              title="しないこと"
              items={[
                "店の名前に、駅名や「安い」「人気」などの言葉を足す",
                "開業していないのに、営業中のまま表示する",
                "口コミと引き換えに、割引や商品を渡す",
                "知り合いや自分で、来店していないのに口コミを書く",
                "ホームページと違う住所や電話番号を書く",
              ]}
            />
          </div>
          <p className="mt-5 max-w-[52em] text-[14px] leading-[2] text-[var(--v2-ink-sub)]">
            開業するまでは、お客様の側から口コミや写真を投稿することはできません。登録したあとの育て方は、
            <Link href="/area/katsushika" className={link}>
              葛飾区のMEO対策
            </Link>
            で紹介しています。
          </p>
        </GuideSection>

        <GuideSection
          id="pages"
          en="First Pages"
          title="最初のホームページは、この5ページから"
          wide
          intro={<p>はじめての人が知りたいのは、「何の店か・いくらか・どこにあるか・どう頼むか」です。その順番で用意します。</p>}
        >
          <CompareTable
            caption="開業のときに用意する5つのページと、書く内容"
            head={["ページ", "書くこと", "なぜ要るか"]}
            rows={[
              ["トップ", "何の店か、どこの駅の近くか、予約の方法", "最初に見る人が、自分に合う店かどうかをすぐに判断できるように"],
              ["メニュー・サービス", "できること、料金、かかる時間", "料金が分からないと、問い合わせの前に離れてしまうため"],
              ["店・会社の紹介", "住所と地図、営業時間、駐車場、代表の名前と顔", "開業したばかりの店は、だれがやっているかが安心につながるため"],
              ["よくある質問", "支払い方法、子ども連れ、キャンセルなど、聞かれそうなこと", "同じ質問の電話を減らし、検索やAIの答えにも使われやすくするため"],
              ["予約・問い合わせ", "電話、フォーム、LINEなど。返事の目安", "営業時間の外に調べている人も、その場で連絡できるため"],
            ]}
          />
        </GuideSection>

        <GuideSection
          id="subsidy"
          en="Subsidy"
          title="区の補助は、いつ使えるか"
          tone="gray"
          intro={
            <p>
              葛飾区には、ホームページを作る費用の2分の1（日本語のみは5万円まで）を補助する制度があります。使える時期は、開業の前に何をしたかで変わります。
            </p>
          }
        >
          <FactRows
            rows={[
              {
                label: "創業塾をすべて受けて開業",
                value: "開業から1年たっていなくても申請できる",
                note: "開業のホームページに使いたい方は、開業より先に創業塾を受けておきます。",
              },
              {
                label: "創業塾を受けずに開業",
                value: "区内で1年以上営業してから申請できる",
                note: "開業のときは小さなサイトで始め、1年たって内容が固まってから、全面的な作り直しで申請する方法があります。",
              },
              { label: "どちらの場合も", value: "制作に着手する前に申請する", note: "作り始めてからの申請は、対象になりません。" },
            ]}
          />
          <p className="mt-6 text-[14px] leading-[2]">
            金額・対象・必要な書類は、
            <Link href="/area/katsushika/web-design-subsidy" className={link}>
              葛飾区のホームページ作成費補助
            </Link>
            にまとめました。創業塾の日程は、
            <Link href="/area/katsushika/start-business" className={link}>
              起業・開業する人の手引き
            </Link>
            へ。
          </p>
        </GuideSection>

        <GuideSection
          id="words"
          en="Local Words"
          title="近くの人が使う言葉で書く"
          intro={
            <p>近くの店は、「葛飾区」だけでなく、駅や町の名前でも探されます。店から歩ける範囲の名前を選びます。</p>
          }
        >
          <FactRows
            rows={[
              { label: "いちばん近い駅", value: "「亀有駅から歩いて5分」のように、道順と一緒に書く", note: "駅の出口や目印も書くと、はじめての人が迷いません。" },
              { label: "となりの駅・町", value: "実際にお客様が来る範囲だけ", note: "金町・新小岩・立石・青砥・高砂・柴又・お花茶屋・堀切など、来ない町の名前まで並べても、読む人の役に立ちません。" },
              { label: "お客様の言葉", value: "店の専門用語ではなく、電話で聞かれた言い方のまま書く", note: "「カラーのリタッチ」と「根元だけ染める」なら、両方を書いておきます。" },
            ]}
          />
        </GuideSection>

        <GuideSection
          id="split"
          en="Do It Yourself"
          title="自分ですることと、頼むこと"
          tone="gray"
          wide
          intro={<p>開業の時期は、お金も時間も足りません。自分でできることは自分でして、手間のかかる所だけ頼むのが現実的です。</p>}
        >
          <CompareTable
            caption="開業の集客で、自分でできることと、制作会社に頼むとよいこと"
            head={["", "自分でできること", "頼むとよいこと"]}
            rows={[
              ["Googleマップ", "登録、写真、投稿、口コミへの返信", "カテゴリや説明文の整え方、ほかの店との比べ方、開業後の数字の見方"],
              ["ホームページ", "写真を撮る、メニューと料金を決める、よく聞かれることを書き出す", "構成と文章、スマホでの見やすさ、表示の速さ、検索に伝わる作り"],
              ["SNS", "日々のようす、開業までの準備の写真", "続けられる投稿の型づくり、予約につながる導線"],
            ]}
          />
        </GuideSection>

        <FaqSection items={FAQ} heading="開業の集客についてのよくある質問" structuredData />

        <SourceList checkedAt={PROGRAMS_CHECKED_AT} sources={[SOURCES.gbpOpening, SOURCES.gbpReviewPolicy, SOURCES.hpSubsidy, SOURCES.hpSubsidyGuide]} />

        <RelatedPages
          links={[
            { href: "/area/katsushika/start-business", label: "起業・開業する人の手引き", desc: "創業塾・融資・届出" },
            { href: "/area/katsushika/web-design-subsidy", label: "ホームページ作成費補助", desc: "金額・対象・申請の順番" },
            { href: "/area/katsushika/web-design", label: "葛飾区のホームページ制作", desc: "3つの大きさと、費用の決まり方" },
            { href: "/services/getting-started", label: "最初の12週間の計画", desc: "仕事と、使える時間を選ぶと、1週ずつ並ぶ" },
          ]}
        />

        <PageContactCTA
          heading="開業に合わせた集客の相談"
          body="開業の時期と、お店や仕事の内容を教えてください。自分でできることと、頼んだほうがよいことを分けてお伝えします。"
          href="/contact?type=startup"
          ctaLabel="開業の集客を相談する（無料）"
        />
      </main>
      <Footer />
    </>
  );
}
