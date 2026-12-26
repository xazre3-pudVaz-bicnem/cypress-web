import Link from "next/link";
import AiPage from "@/components/aio/AiPage";
import { CompareTable, FactRows, GuideSection, MarkList } from "@/components/area/GuideParts";
import { AI_SOURCES } from "@/lib/data/aiSearch";
import { pageMetadata } from "@/lib/pageMetadata";

const DESCRIPTION =
  "AIO・AEO・GEO・LLMOは、どれもAIの回答で見つけてもらうための取り組みを指す言葉です。もとの英語と意味の違い、Googleの見方、見積もりで作業が重なっていないかの確かめ方をまとめました。";

export const metadata = pageMetadata({
  path: "/aio/answer-engine-optimization",
  title: "AIO・AEO・GEO・LLMOの違い｜意味と見積もりの見方",
  description: DESCRIPTION,
  keywords: ["AIO AEO GEO 違い", "LLMOとは", "AEOとは", "GEOとは SEO", "AIOとSEOの違い", "生成エンジン最適化"],
  image: "b-aio-graph",
});

const FAQ = [
  {
    q: "結局、どの言葉で頼めばよいですか？",
    a: "どれでもかまいません。「ChatGPTやGoogleのAIに、自社を正しく紹介してほしい」と伝えれば通じます。言葉ではなく、何をして、何を渡してもらえるのかで比べてください。",
  },
  {
    q: "SEOをやめて、AI検索対策に切り替えるべきですか？",
    a: "切り替えるものではありません。AIの回答は、検索に登録されたページを探して作られます。検索で見つからないページは、AIにも見つけてもらいにくくなります。",
  },
  {
    q: "MEO（Googleマップ）とは関係がありますか？",
    a: "あります。Googleは、Googleビジネスプロフィールを整えると、AIの回答でもお店や会社が表示されやすくなると案内しています。近くのお客様が相手なら、先に手を付けたいところです。",
  },
  {
    q: "「GEOスコア」「AI対策スコア」の点数は、信じてよいですか？",
    a: "参考にとどめてください。外部のツールはGoogleの内部の順位データを見られず、Googleも外部のツールを評価していません。点数の出し方と、上げると何が変わるのかを聞いてみてください。",
  },
];

const link = "font-bold text-[var(--v2-blue)] underline underline-offset-4 hover:no-underline";

export default function Page() {
  return (
    <AiPage
      path="/aio/answer-engine-optimization"
      en="AIO, AEO, GEO"
      title="AIO・AEO・GEO・LLMOの違い"
      lead="AI検索の話になると、よく似た略語がいくつも出てきます。中身はほとんど同じです。意味の違いと、見積もりを受け取ったときに見るところをまとめました。"
      description={DESCRIPTION}
      crumb="AIO・AEO・GEO・LLMOの違い"
      faq={FAQ}
      sources={[AI_SOURCES.guide, AI_SOURCES.thirdParty, AI_SOURCES.hireSeo, AI_SOURCES.bingAi]}
      related={[
        { href: "/aio/google-ai-optimization-guide", label: "AI最適化ガイドの要点", desc: "Googleが不要と書いた5つのこと" },
        { href: "/seo", label: "SEO対策", desc: "どの呼び名でも、土台になるもの" },
        { href: "/meo", label: "MEO対策とは", desc: "順位の決まり方と、自分でできる始め方" },
        { href: "/column/how-to-choose-seo-company-guide", label: "SEO会社の選び方", desc: "契約の前に聞いておくこと" },
      ]}
      cta={{
        heading: "見積もりの中身が分からないときも、ご相談ください",
        body: "ほかの会社の提案書を見ながら、必要な作業と、重なっている作業を一緒に分けることもできます。",
      }}
    >
      <GuideSection
        id="words"
        en="Glossary"
        title="4つの言葉の意味"
        wide
        intro={<p>決まった定義があるわけではなく、会社や国によって使い分けられています。目指しているのは、どれも「AIの回答で、正しく見つけてもらうこと」です。</p>}
      >
        <CompareTable
          caption="AIO・AEO・GEO・LLMOの、もとの言葉と意味"
          head={["略語", "もとの言葉", "だいたいの意味", "気をつけること"]}
          rows={[
            ["AIO", "AI Optimization（AI最適化）", "AI検索への対策をまとめた言い方", "Googleの「AIによる概要（AI Overviews）」の略として使われることもあります"],
            ["AEO", "Answer Engine Optimization（回答エンジン最適化）", "質問に、そのまま答えを返す仕組みへの対策", "音声で答える機器の話で使われていた言葉でもあります"],
            ["GEO", "Generative Engine Optimization（生成エンジン最適化）", "文章を作るAIへの対策", "地域や位置情報の「GEO」とは別の意味です"],
            ["LLMO", "Large Language Model Optimization（大規模言語モデル最適化）", "ChatGPTなどの、もとになるAIへの対策", "AIが学習した内容を、外から直接直すことはできません"],
          ]}
        />
      </GuideSection>

      <GuideSection
        id="google"
        en="Google's View"
        title="Googleは「SEOであることに変わりはない」と説明"
        tone="gray"
        intro={
          <p>
            Googleの
            <Link href="/aio/google-ai-optimization-guide" className={link}>
              AI最適化ガイド
            </Link>
            は、AEOとGEOを名指しで取り上げています。
          </p>
        }
      >
        <FactRows
          rows={[
            { label: "Googleの説明", value: "AI検索向けの最適化は、検索体験向けの最適化なので、SEOであることに変わりはない" },
            { label: "「ハック」への見方", value: "ネットで勧められているやり方の多くは効果がなく、検索の実際の仕組みにも合っていない" },
            { label: "Microsoftの使い方", value: "Bingは、AIの回答で引用された回数を見る機能を「GEOの道具への第一歩」と紹介している", note: "言葉は違っても、見出し・表・よくある質問を分かりやすくし、根拠を示し、新しく保つという助言は同じです。" },
          ]}
        />
      </GuideSection>

      <GuideSection
        id="overlap"
        en="Overlap"
        title="SEOと同じ作業・AI検索だけの作業"
        wide
        intro={<p>同じ作業に「SEO費」と「AIO費」の両方が付いていないかを、この分け方で確かめられます。</p>}
      >
        <div className="grid gap-5 md:grid-cols-2">
          <MarkList
            kind="yes"
            title="SEOと同じ作業"
            items={[
              "ページが検索に登録されているかの確認",
              "お客様の質問に答えるページ作り",
              "重なったページの整理",
              "表示の速さ・スマートフォンでの見やすさ",
              "会社概要・事例・写真の充実",
              "検索結果の表示に使われる構造化データ",
            ]}
          />
          <MarkList
            kind="yes"
            title="AI検索だけの作業"
            items={[
              "AIのロボットを止めていないかの確認",
              "ChatGPTなどに実際に質問して、答えの間違いを調べる",
              "間違いの出どころをたどって、直してもらう",
              "Search Consoleの生成AIレポート・BingのAI Performanceで計測する",
              "chatgpt.comなど、AIから来た人の数を分けて見る",
            ]}
          />
        </div>
      </GuideSection>

      <GuideSection id="estimate" en="Estimate" title="見積もりを受け取ったら見るところ" tone="gray" wide>
        <CompareTable
          caption="AI検索対策の見積もりの項目と、確かめること"
          head={["よくある項目", "確かめること"]}
          rows={[
            ["llms.txtの設置", "Google検索では使われません。どのサービスのために置くのかを聞く"],
            ["構造化データの実装", "どの種類を、どのページに入れるのか。FAQの表示は2026年5月に終わっています"],
            ["AI向けの記事制作（月◯本）", "自社にしか書けない内容になるのか。言い回しだけ違うページにならないか"],
            ["AIでの表示の調査", "だれが、どんな質問を、何回聞くのか。答えは毎回変わるので、1回だけでは分かりません"],
            ["「引用保証」「掲載保証」", "GoogleもOpenAIも保証していないものを、どうやって保証するのか"],
          ]}
        />
      </GuideSection>
    </AiPage>
  );
}
