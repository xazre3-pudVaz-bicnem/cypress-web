import Link from "next/link";
import AiPage from "@/components/aio/AiPage";
import { CodeSample, CompareTable, FactRows, GuideSection, MarkList, StepList } from "@/components/area/GuideParts";
import { AI_SOURCES } from "@/lib/data/aiSearch";
import { pageMetadata } from "@/lib/pageMetadata";

const DESCRIPTION =
  "構造化データの種類と書き方です。いまGoogleの検索結果に使われる種類と、終わった種類（FAQ・HowTo）、お店と会社のJSON-LDの例、守る決まり、確かめ方を、公式の説明をもとにまとめました。";

export const metadata = pageMetadata({
  path: "/seo/structured-data",
  title: "構造化データの種類と書き方｜検索の表示に効くものだけ",
  description: DESCRIPTION,
  keywords: ["構造化データ とは", "構造化データ 種類", "構造化データ 書き方", "JSON-LD 書き方", "LocalBusiness 構造化データ", "リッチリザルト 種類"],
  image: "b-seo-structure",
});

const FAQ = [
  {
    q: "構造化データを入れると、検索の順位は上がりますか？",
    a: "順位を上げるためのものではありません。検索結果に、パンくず・商品の価格・営業時間などが見やすく出る可能性があり、選んでもらいやすくなるのが効果です。正しく書いても、表示されるかどうかはGoogleが決めます。",
  },
  {
    q: "AI検索のためにも、入れたほうがよいですか？",
    a: "AI検索のために必要ではない、とGoogleは説明しています。そのうえで、検索結果の表示に使われるので、SEOの一部として続けることをすすめています。種類を増やすより、正しいものを少しだけ入れるほうがよいというのが当社の考えです。",
  },
  {
    q: "お客様の口コミを、星で表示できますか？",
    a: "自社のサイトに載せた自社の口コミは、星の表示の対象になりません。お店や会社が自分で管理している口コミだからです。Googleの口コミを表示する部品を貼っている場合も同じです。星は、Googleマップの口コミで見てもらいましょう。",
  },
  {
    q: "WordPressでも入れられますか？",
    a: "入れられます。SEO用のプラグインが、パンくずや記事のデータを自動で書いていることもあります。同じ種類が二重に入ると食い違いのもとになるので、足す前に、いま何が入っているかをリッチリザルトテストで確かめてください。",
  },
  {
    q: "FAQやHowToのデータが残っています。消すべきですか？",
    a: "急いで消す必要はありません。Googleは、使われていない構造化データが検索で問題になることはないと説明しています。画面に出ていない内容や、古い内容が書かれている場合だけ、直すか外してください。",
  },
];

const link = "font-bold text-[var(--v2-blue)] underline underline-offset-4 hover:no-underline";

export default function Page() {
  return (
    <AiPage
      path="/seo/structured-data"
      en="Structured Data"
      title="構造化データの種類と書き方"
      lead="ページに書いてあることを、検索に正しく伝えるための目印です。昔のまとめ記事には、もう使われていない種類がたくさん残っています。いま役に立つものだけを、例と一緒に紹介します。"
      description={DESCRIPTION}
      parents={[{ name: "SEO対策", href: "/seo" }]}
      crumb="構造化データ"
      faq={FAQ}
      sources={[AI_SOURCES.sdGallery, AI_SOURCES.sdIntro, AI_SOURCES.sdLocalBusiness, AI_SOURCES.sdOrganization, AI_SOURCES.sdReview, AI_SOURCES.faqHowto, AI_SOURCES.updates, AI_SOURCES.guide]}
      related={[
        { href: "/aio/entity-optimization", label: "会社情報のそろえ方", desc: "会社概要と一緒に整える" },
        { href: "/aio/faq-optimization", label: "よくある質問ページの作り方", desc: "FAQ表示が終わったあとの考え方" },
        { href: "/seo/technical-seo", label: "テクニカルSEO", desc: "検索に登録されるための土台" },
        { href: "/column/schema-localBusiness-implementation", label: "お店の構造化データの実装", desc: "LocalBusinessをくわしく" },
      ]}
      cta={{
        heading: "いま入っている構造化データを確かめます",
        body: "間違い・二重・古い種類が残っていないかを調べて、直すものと、そのままでよいものを分けてお伝えします。",
        type: "seo",
        label: "SEOについて相談する",
      }}
    >
      <GuideSection
        id="types"
        en="Types"
        title="いま、Googleの検索結果に使われる主な種類"
        wide
        intro={<p>お店や会社のサイトなら、上の4つで足ります。残りは、当てはまる仕事のときだけ使います。</p>}
      >
        <CompareTable
          caption="Googleがサポートしている主な構造化データと、向いているサイト"
          head={["種類", "検索での使われ方", "向いているサイト・ページ"]}
          rows={[
            ["組織（Organization）", "会社名・ロゴ・住所などを、ナレッジパネルなどに使う", "すべての会社の、トップか会社概要"],
            ["ローカルビジネス（LocalBusiness）", "営業時間・場所などを、ナレッジパネルに使う", "お店・医院・教室・工事店"],
            ["パンくずリスト（BreadcrumbList）", "ページがサイトのどこにあるかを示す", "下の階層があるすべてのサイト"],
            ["記事（Article）", "題名と、大きな画像を付けた表示に使う", "ブログ・お知らせ・コラム"],
            ["商品（Product）", "価格・在庫・評価を表示する", "通販・メーカー"],
            ["求人情報（JobPosting）", "Googleの求人検索に出す", "採用のページ"],
            ["イベント（Event）", "日時と場所を一覧で出す", "体験会・講座・公演"],
            ["動画（VideoObject）", "動画の長さや場面を示す", "動画のあるページ"],
            ["レシピ（Recipe）", "写真・調理時間などを出す", "料理のページ"],
          ]}
        />
      </GuideSection>

      <GuideSection id="ended" en="Ended" title="もう表示に使われない種類" tone="gray" intro={<p>「入れると検索結果が目立つ」とすすめられることがありますが、いまは表示されません。</p>}>
        <FactRows
          rows={[
            { label: "よくある質問（FAQPage）", value: "2026年5月7日に、検索での表示が終わった", note: "2023年8月からは、政府や医療の一部のサイトだけに出ていました。" },
            { label: "手順（HowTo）", value: "2023年9月13日に、パソコンでの表示も終わった", note: "スマートフォンでは、その前の月に出なくなっていました。" },
            {
              label: "残っている場合",
              value: "消さなくても、検索で問題になることはない",
              note: (
                <>
                  質問と答えのページ自体は、これからも役に立ちます。作り方は
                  <Link href="/aio/faq-optimization" className={link}>
                    よくある質問ページの作り方
                  </Link>
                  で紹介しています。
                </>
              ),
            },
          ]}
        />
      </GuideSection>

      <GuideSection
        id="write"
        en="JSON-LD"
        title="お店の書き方の例"
        intro={
          <>
            <p>HTMLの中に、JSON-LDという形で書きます。画面の見た目は変わりません。</p>
            <p>「@type」は、当てはまるいちばん細かい種類にします。美容室ならHairSalon、歯科医院ならDentist、飲食店ならRestaurantです。</p>
          </>
        }
      >
        <div className="space-y-6">
          <CodeSample
            title="お店の情報（LocalBusiness）"
            code={`<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "HairSalon",
  "name": "◯◯美容室",
  "image": "https://www.example.com/shop.jpg",
  "url": "https://www.example.com/",
  "telephone": "03-0000-0000",
  "address": {
    "@type": "PostalAddress",
    "postalCode": "125-0000",
    "addressRegion": "東京都",
    "addressLocality": "葛飾区",
    "streetAddress": "◯◯1-2-3",
    "addressCountry": "JP"
  },
  "openingHoursSpecification": [{
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    "opens": "10:00",
    "closes": "19:00"
  }]
}
</script>`}
          />
          <CodeSample
            title="パンくずリスト（BreadcrumbList）"
            code={`<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "ホーム", "item": "https://www.example.com/" },
    { "@type": "ListItem", "position": 2, "name": "メニュー", "item": "https://www.example.com/menu" },
    { "@type": "ListItem", "position": 3, "name": "カラー" }
  ]
}
</script>`}
          />
        </div>
      </GuideSection>

      <GuideSection id="rules" en="Rules" title="守る決まり" tone="gray" wide>
        <div className="grid gap-5 md:grid-cols-2">
          <MarkList
            kind="yes"
            title="こう書く"
            items={[
              "画面に出ている内容と、同じことを書く",
              "その内容が載っているページに入れる",
              "営業時間や価格を変えたら、データも一緒に直す",
              "分かっていることだけを書く。空欄を埋めるための推測はしない",
            ]}
          />
          <MarkList
            kind="no"
            title="してはいけないこと"
            items={[
              "画面に無い情報を、データにだけ書く（正しい内容でも不可）",
              "構造化データを入れるためだけの、中身のないページを作る",
              "実際に使っていない人の口コミや、見返りを隠した口コミを入れる",
              "自社のサイトに集めた自社の口コミに、星の評価を付ける",
            ]}
          />
        </div>
      </GuideSection>

      <GuideSection id="check" en="Check" title="入れたあとの確かめ方">
        <StepList
          steps={[
            { title: "リッチリザルトテストに、ページのURLを入れる", body: "Googleの無料の道具です。重大なエラーは直します。重大ではない注意は、足せるものだけ足せば十分です。" },
            { title: "Search Consoleの「URL検査」で、Googleからの見え方を見る", body: "ロボットを止めていないか、データが読めているかを確かめて、再クロールを頼みます。" },
            { title: "数日から数週間、待つ", body: "公開してからGoogleが読みに来るまでに、数日かかることがあります。" },
            { title: "Search Consoleの、種類ごとのレポートを見る", body: "パンくずや商品などの項目が左のメニューに出ます。エラーの数が増えていないかを、月に1回見ます。" },
          ]}
        />
      </GuideSection>
    </AiPage>
  );
}
