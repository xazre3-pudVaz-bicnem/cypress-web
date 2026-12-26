import Link from "next/link";
import AiPage from "@/components/aio/AiPage";
import CasePicks from "@/components/cases/CasePicks";
import { CompareTable, FactRows, GuideSection, MarkList, StepList } from "@/components/area/GuideParts";
import { AI_SOURCES } from "@/lib/data/aiSearch";
import { pageMetadata } from "@/lib/pageMetadata";

const DESCRIPTION =
  "株式会社サイプレスのAI検索対策（AIO）サービス。ChatGPTやGoogleのAIでの紹介のされ方を確かめ、会社情報・料金・事例のページを整え、Search Consoleで計測します。することと、約束できないことを先にお伝えします。";

export const metadata = pageMetadata({
  path: "/services/aio",
  title: "AI検索対策（AIO）サービス｜確認・改善・計測の内容",
  description: DESCRIPTION,
  keywords: ["AIO対策 サービス", "AI検索対策 会社", "AIO対策 依頼", "ChatGPT 対策 会社", "AIO対策 費用", "AI検索 診断"],
  image: "b-seo-structure",
});

const FAQ = [
  {
    q: "費用はどのくらいですか？",
    a: "ページの数と、直す範囲で変わるため、いまのサイトを見てからお見積もりします。会社情報をそろえるだけのご依頼と、ページを新しく作るご依頼では、作業の量が大きく違うためです。ご相談とお見積もりは無料です。",
  },
  {
    q: "SEOをすでに別の会社に頼んでいます。AIOだけ頼めますか？",
    a: "はい、大丈夫です。ただ、AI検索のために直す場所は、SEOで直す場所とほとんど同じです。同じページを2社で別々に直すと食い違うので、だれが何を直すかを、はじめに決めてから進めます。",
  },
  {
    q: "どのくらいで効果が出ますか？",
    a: "決まった期間はお約束できません。直したページをGoogleやAIのロボットが読み直すまでに、数日から数週間かかります。そのあと、どの質問の答えに使われるかは、各社の仕組みが決めます。まず、間違った紹介が直ったか、読まれるページが増えたかを見ます。",
  },
  {
    q: "ホームページが無くても頼めますか？",
    a: "ご相談いただけます。AIは、ウェブのページを読んで答えを作るため、元になるページが必要です。会社のこと・料金・事例・連絡先を載せた小さなサイトを作るところから始めます。",
  },
  {
    q: "llms.txtも置いてもらえますか？",
    a: "ご希望があれば作ります。ただ、Googleの検索のためには必要ありません。先に、ロボットを止めていないか、会社の情報がそろっているかを確かめることをおすすめしています。",
  },
  {
    q: "遠くの会社でも頼めますか？",
    a: "はい。オンラインの打ち合わせ（Zoom・Google Meet）とメールで、全国のご依頼を受けています。東京・神奈川・埼玉・千葉なら、うかがってお話しすることもできます。",
  },
];

const link = "font-bold text-[var(--v2-blue)] underline underline-offset-4 hover:no-underline";

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "AI検索対策（AIO）サービス",
  description: DESCRIPTION,
  provider: { "@id": "https://www.cypress-all.co.jp/#organization" },
  areaServed: { "@type": "Country", name: "Japan" },
  url: "https://www.cypress-all.co.jp/services/aio",
  serviceType: "AI検索対策（AIO）",
};

export default function ServicesAioPage() {
  return (
    <AiPage
      path="/services/aio"
      en="AIO"
      title="AI検索対策（AIO）サービス"
      lead="AIに聞いて会社やお店を選ぶ人に、あなたの会社が正しく紹介されるように整える仕事です。いまの紹介のされ方を確かめ、足りない情報をページに足し、数字で変化を見ます。"
      description={DESCRIPTION}
      parents={[{ name: "サービス", href: "/services" }]}
      crumb="AI検索対策（AIO）"
      faq={FAQ}
      sources={[AI_SOURCES.guide, AI_SOURCES.hireSeo, AI_SOURCES.thirdParty, AI_SOURCES.scReport, AI_SOURCES.openaiBots, AI_SOURCES.openaiRanking, AI_SOURCES.bingAi]}
      related={[
        { href: "/aio", label: "AI検索対策（AIO）とは", desc: "しくみと、やること・やらなくてよいこと" },
        { href: "/services/seo", label: "SEO対策サービス", desc: "土台になる、検索の整え方" },
        { href: "/services/meo", label: "MEO対策サービス", desc: "近くの人にGoogleマップで見つけてもらう" },
        { href: "/checklist/aio-readiness", label: "AI検索のチェックリスト", desc: "頼む前に、自分で確かめる" },
      ]}
      cta={{
        heading: "いま、AIにどう紹介されているかを一緒に見ませんか",
        body: "社名・業種・地域をお知らせください。ご相談のときに、実際にAIへ聞いた答えを見ながら、直したほうがよい点をお話しします。",
      }}
      before={
        <CasePicks
          heading="読まれるページを、どう作っているか"
          lead="自社で運営しているサイトで、料金・手順・よくある質問をどう載せているかを紹介しています。"
          slugs={["katsushika-kyuto", "solar-shift", "water-heater-seo"]}
        />
      }
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />

      <GuideSection
        id="work"
        en="What We Do"
        title="することと、お渡しするもの"
        wide
        intro={<p>はじめの確認だけのご依頼も、全部まとめてのご依頼も受けています。何が手元に残るかを、先に決めてから始めます。</p>}
      >
        <CompareTable
          caption="AI検索対策の段階ごとの、作業の内容とお渡しするもの"
          head={["段階", "すること", "お渡しするもの"]}
          rows={[
            ["いまの見え方を確かめる", "お客様が聞きそうな質問を一緒に決めて、ChatGPT・GoogleのAI・Geminiなどで試す", "質問と、そのときの答え・出どころのページの一覧"],
            ["読まれない理由を直す", "検索への登録、ロボットの許可、説明文の設定、画像だけになっている文字を調べて直す", "見つかった問題と、直した箇所の一覧"],
            ["会社の情報をそろえる", "会社名・住所・営業時間・仕事の範囲を、ホームページとGoogleビジネスプロフィールで合わせる", "そろえた情報の一覧表"],
            ["答えになるページを作る", "料金の決まり方、仕事の流れ、事例、よくある質問を、文章と表で書く", "新しいページと、直した文章"],
            ["数字で変化を見る", "Search Consoleの生成AIレポートなどで、表示とクリックを記録する", "月ごとの記録と、次に直す場所"],
          ]}
        />
      </GuideSection>

      <GuideSection
        id="promise"
        en="Our Promise"
        title="約束できること・できないこと"
        tone="gray"
        wide
        intro={
          <p>
            Googleは、検索の1位を保証できる会社はないと説明しています。OpenAIも、上位に表示させる方法はないとしています。だから、できることとできないことを、契約の前に分けてお伝えします。
          </p>
        }
      >
        <div className="grid gap-5 md:grid-cols-2">
          <MarkList
            kind="yes"
            title="お約束できること"
            items={[
              "何を、なぜ直すのかを、直す前に説明する",
              "公式の資料に書いてあることと、当社の考えを分けて話す",
              "Search Consoleなどの元の数字を、そのままお見せする",
              "Googleが要らないと明言している作業を、必要だと言ってすすめない",
            ]}
          />
          <MarkList
            kind="no"
            title="お約束できないこと・しないこと"
            items={[
              "「ChatGPTで1位に紹介させる」という保証",
              "決まった期間で、必ず引用されるという約束",
              "ほめ言葉の投稿や口コミを、作って広めること",
              "地域名や言い回しだけを変えたページを、大量に作ること",
            ]}
          />
        </div>
      </GuideSection>

      <GuideSection
        id="flow"
        en="Flow"
        title="ご依頼の流れ"
        intro={
          <p>
            はじめの相談の前に、
            <Link href="/checklist/aio-readiness" className={link}>
              AI検索のチェックリスト
            </Link>
            で、いまの状態を見ておくと話が早く進みます。
          </p>
        }
      >
        <StepList
          steps={[
            { when: "無料", title: "ご相談", body: "社名・業種・地域と、AIに紹介されたい仕事をうかがいます。その場で、いくつかの質問をAIに聞いてみます。" },
            { when: "無料", title: "ご提案とお見積もり", body: "直す場所、作るページ、期間、金額を書いてお渡しします。自分たちで直せるところは、そうお伝えします。" },
            { title: "調べる", body: "決めた質問への答えと出どころを記録し、サイトの設定を調べます。Search Consoleは、見るだけの権限をいただきます。" },
            { title: "直す・作る", body: "間違った情報と、読まれない理由を先に直します。そのあとで、料金や事例のページを足します。" },
            { title: "数字を見て、次を決める", body: "同じ質問をもう一度聞き、レポートの数字と合わせて、続けるか・やめるかを一緒に決めます。" },
          ]}
        />
      </GuideSection>

      <GuideSection id="price" en="Estimate" title="お見積もりが変わるところ" tone="gray" intro={<p>金額は、サイトを見てからお出しします。次の4つで、作業の量が変わります。</p>}>
        <FactRows
          rows={[
            { label: "ページの数", value: "直すページと、新しく作るページの枚数" },
            { label: "原稿の用意", value: "そちらで書くか、当社が聞き取って書くか", note: "料金や工事の内容など、事実の確認は必ずお願いします。" },
            { label: "サイトの作り", value: "そのまま直せるか、作り直したほうが早いか" },
            { label: "続け方", value: "一度だけ直すか、毎月の記録と改善まで頼むか" },
          ]}
        />
        <p className="mt-6 text-[14px] leading-[2] text-[var(--v2-ink-sub)]">
          ほかの会社の見積もりを読むときの見分け方は、
          <Link href="/aio/answer-engine-optimization" className={link}>
            AIO・AEO・GEO・LLMOの違い
          </Link>
          のページにまとめています。
        </p>
      </GuideSection>
    </AiPage>
  );
}
