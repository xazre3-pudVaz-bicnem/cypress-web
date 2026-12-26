import Link from "next/link";
import AiPage from "@/components/aio/AiPage";
import { CompareTable, FactRows, GuideSection, MarkList, StepList } from "@/components/area/GuideParts";
import { AI_SOURCES } from "@/lib/data/aiSearch";
import { pageMetadata } from "@/lib/pageMetadata";

const DESCRIPTION =
  "Googleが2026年5月に公開した「AI最適化ガイド」の要点です。llms.txtや文章の切り分けなど、やらなくてよい5つのことと、小さな会社が先にやることを、公式の説明をもとに整理しました。";

export const metadata = pageMetadata({
  path: "/aio/google-ai-optimization-guide",
  title: "Google「AI最適化ガイド」の要点｜やること・不要なこと",
  description: DESCRIPTION,
  keywords: ["Google AI最適化ガイド", "生成AI検索 最適化 Google 公式", "AEO 不要", "GEO 不要", "llms.txt 不要"],
  image: "b-guide",
});

const FAQ = [
  {
    q: "ガイドに書かれていることは、全部やらないといけませんか？",
    a: "いいえ。Google自身が、ガイドのすべてを行う必要はなく、SEOを特に意識しなくても成果を上げているサイトは多いと書いています。検索に登録されているか、情報が正しいかの2つから確かめてください。",
  },
  {
    q: "AIを使って書いた記事は、不利になりますか？",
    a: "AIを使ったこと自体は、問題にされていません。Googleが求めているのは、検索の基本の決まりとスパムのポリシーを満たすことです。検索の言葉の組み合わせごとに、似たページを大量に作るやり方は、違反にあたります。",
  },
  {
    q: "AEOやGEOを専門にする会社へ頼む意味はありますか？",
    a: "名前ではなく、作業の中身で判断してください。Googleは、AEO・GEOと呼ばれるものも、検索の立場から見ればSEOだと説明しています。提案の根拠がGoogleの公式ガイドのどこにあるかを聞くと、見分けやすくなります。",
  },
  {
    q: "このガイドは、ChatGPTなどほかのAIにも当てはまりますか？",
    a: "ガイドは、Google検索の生成AI機能（AIによる概要・AIモードなど）についての説明です。ほかのAIには、それぞれの案内があります。ただ、検索のロボットを止めないこと、正しく新しい情報を分かりやすく書くことは、どのAIにも共通しています。",
  },
];

const link = "font-bold text-[var(--v2-blue)] underline underline-offset-4 hover:no-underline";

export default function Page() {
  return (
    <AiPage
      path="/aio/google-ai-optimization-guide"
      en="Google's Guide"
      title="Google公式「AI最適化ガイド」の要点"
      lead="AI検索の対策には、いろいろな説があります。Googleは2026年5月に公式のガイドを出し、必要なことと、必要のないことをはっきり書きました。忙しい方のために、要点だけを整理します。"
      description={DESCRIPTION}
      crumb="Google「AI最適化ガイド」の要点"
      faq={FAQ}
      sources={[AI_SOURCES.guide, AI_SOURCES.updates, AI_SOURCES.hireSeo, AI_SOURCES.thirdParty, AI_SOURCES.genAiContent, AI_SOURCES.spam]}
      related={[
        { href: "/aio/ai-overview", label: "AIによる概要に載る条件", desc: "4つの条件と、間違いの直し方" },
        { href: "/aio/llms-txt", label: "llms.txtは必要か", desc: "置く意味がある場合・ない場合" },
        { href: "/aio/search-console-ai-report", label: "生成AIレポートの見方", desc: "AIに表示された回数を調べる" },
        { href: "/column/how-to-choose-seo-company-guide", label: "SEO会社の選び方", desc: "提案の根拠の確かめ方" },
      ]}
      cta={{
        heading: "公式の指針に沿って、できることから進めます",
        body: "いま受けている提案が必要なものかどうか、だけのご相談でもかまいません。根拠になる公式の資料をお見せしながらお答えします。",
      }}
    >
      <GuideSection
        id="about"
        en="Summary"
        title="ガイドがひと言で伝えていること"
        intro={<p>「AI検索でも、これまでのSEOの基本がそのまま効く」。これがガイドの結論です。</p>}
      >
        <FactRows
          rows={[
            { label: "公開された日", value: "2026年5月15日", note: "6月にllms.txtの説明が足され、12月には、以前からあった「AI機能とウェブサイト」のページがここにまとめられました。" },
            { label: "対象", value: "Google検索の生成AI機能（AIによる概要・AIモードなど）" },
            {
              label: "なぜ同じでよいのか",
              value: "AIの回答は、検索に登録されたページを探して作られるから",
              note: "検索の順位を決める仕組みと、品質を見る仕組みの上に作られていると説明されています。",
            },
            { label: "AEO・GEOの扱い", value: "検索から見れば、どちらもSEO", note: "AEOは回答エンジン最適化、GEOは生成エンジン最適化の略です。" },
          ]}
        />
      </GuideSection>

      <GuideSection
        id="not-needed"
        en="Not Needed"
        title="Google検索のためには、やらなくてよい5つのこと"
        tone="gray"
        wide
        intro={<p>よく勧められる作業のうち、Googleが「必要ない」と書いたものです。右の列は、当社の考えです。</p>}
      >
        <CompareTable
          caption="やらなくてよい5つのことと、Googleの説明、当社の考え"
          head={["よく勧められること", "Googleの説明", "当社の考え"]}
          rows={[
            ["llms.txtなど、AI向けのファイルを作る", "検索では使わない。置いても、順位や見え方に良い影響も悪い影響もない", "ほかのサービスのために置くのは自由です。お金をかける順番は最後にします"],
            ["文章を細かく切り分ける", "切り分けは不要。ちょうどよいページの長さというものもない", "読む人が探しやすい見出しを付けるだけで十分です"],
            ["AI向けの書き方に直す", "似た言葉や大まかな意味は、AIが理解する", "言い回しごとに、ページを増やさないようにします"],
            ["自作自演で「言及」を増やす", "思ったほどの効果はない。スパムは別の仕組みで止めている", "口コミと引き換えの割引も、Googleの決まりで禁じられています"],
            ["AIのために構造化データを増やす", "AI検索には必要ない。特別な書き方もない", "検索結果の表示に使われる種類だけを、正しく書きます"],
          ]}
        />
      </GuideSection>

      <GuideSection
        id="needed"
        en="Focus On"
        title="力を入れるように書かれていること"
        intro={<p>ガイドは「ほかのどの提案よりも、独自の役に立つ内容が長く効く」と書いています。</p>}
      >
        <FactRows
          rows={[
            { label: "自社にしかない内容", value: "実際の経験や、専門の立場からの見方を書く。ほかのサイトの要約や、AIで簡単に作れる一般論で終わらせない" },
            { label: "正しくて新しい情報", value: "事実の間違いがないかを見直し、変わったら直す", note: "中身を大きく変えていないのに、日付だけ新しくするのは避けるよう書かれています。" },
            { label: "読みやすい整理", value: "段落と見出しで分け、写真や動画も添える。相手はAIではなく、読む人" },
            { label: "技術の土台", value: "ロボットが読めること、検索に登録されること、重なったページを減らすこと、どの端末でも速く見やすいこと" },
            { label: "お店や商品の情報", value: "Googleビジネスプロフィールや、商品を扱うならMerchant Centerを整える" },
          ]}
        />
      </GuideSection>

      <GuideSection
        id="example"
        en="Example"
        title="「自社にしかない内容」とは、たとえばこういうこと"
        tone="gray"
        wide
        intro={
          <p>
            ガイドには、「初めて住宅を購入する人向けの7つのヒント」のような誰でも書ける話と、「検査を省いて費用を抑えた理由」を下水管の調査とともに語る体験談の対比が載っています。身近な仕事に置きかえると、次のようになります（当社の例です）。
          </p>
        }
      >
        <CompareTable
          caption="誰でも書ける内容と、自社にしか書けない内容の例"
          head={["業種", "誰でも書ける内容", "自社にしか書けない内容"]}
          rows={[
            ["畳店", "畳を長持ちさせる5つのコツ", "6畳の表替えで、当日に追加になった作業とその金額"],
            ["美容室", "髪が傷む原因とは", "ブリーチ2回の人に、当店が断るメニューと、その理由"],
            ["整骨院", "腰痛に効くストレッチ", "はじめての方に最初の15分で聞いていること"],
            ["工務店", "リフォーム会社の選び方", "見積もりより高くなった工事と、その前に何を説明していたか"],
          ]}
        />
      </GuideSection>

      <GuideSection
        id="first"
        en="First Steps"
        title="小さな会社が、はじめにやる5つ"
        intro={<p>ガイドの内容を、当社がおすすめする順番に並べました。どれも、自分たちで始められます。</p>}
      >
        <StepList
          steps={[
            { title: "主なページが検索に登録されているかを見る", body: "Search Consoleの「URL検査」に、トップ・料金・会社概要のURLを入れます。登録されていなければ、AIにも出ません。" },
            { title: "会社名・住所・営業時間をそろえる", body: "ホームページとGoogleビジネスプロフィールを並べて、違うところを直します。" },
            { title: "終わった案内と、古い金額を消す", body: "閉店した店舗、終わったキャンペーン、改定前の料金表。AIは古いまま伝えてしまいます。" },
            { title: "電話でよく聞かれることを、1つずつ書く", body: "答えに、金額・日数・条件を入れます。「お気軽にお問い合わせください」で終わらせません。" },
            {
              title: "3か月に1回、生成AIレポートを見る",
              body: (
                <>
                  AIに表示されたページが分かります。見方は
                  <Link href="/aio/search-console-ai-report" className={link}>
                    Search Consoleの生成AIレポートのページ
                  </Link>
                  で説明しています。
                </>
              ),
            },
          ]}
        />
      </GuideSection>

      <GuideSection
        id="vendor"
        en="Ask First"
        title="業者の提案を受けたときの確かめ方"
        tone="gray"
        wide
        intro={<p>Googleは、業者に頼むときの注意も公開しています。当社に頼むときも、同じことを聞いてください。</p>}
      >
        <div className="grid gap-5 md:grid-cols-2">
          <MarkList
            kind="yes"
            title="聞いておくこと"
            items={[
              "その提案は、Googleの公式ガイドのどこに沿っていますか",
              "成果は、いつ、何の数字で確かめますか",
              "サイトに加えた変更と、その理由を教えてもらえますか",
              "過去の仕事を見せてもらえますか",
              "調査の段階では、Search Consoleは閲覧だけの権限でよいですか",
            ]}
          />
          <MarkList
            kind="no"
            title="こう言われたら、立ち止まる"
            items={[
              "「必ず1ページ目に出ます」「1位を保証します」",
              "「AIの回答に必ず載せます」",
              "「Googleに認められたツールです」（Googleは外部のツールを評価も承認もしていません）",
              "「Googleと特別な関係があります」「優先して登録できます」",
              "何をしたのかを、説明してくれない",
            ]}
          />
        </div>
      </GuideSection>
    </AiPage>
  );
}
