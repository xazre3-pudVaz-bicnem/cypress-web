import Link from "next/link";
import AiPage from "@/components/aio/AiPage";
import AnswerFlow from "@/components/aio/AnswerFlow";
import CasePicks from "@/components/cases/CasePicks";
import { CompareTable, FactRows, GuideSection, LinkRows, MarkList, StepList } from "@/components/area/GuideParts";
import { AI_SOURCES } from "@/lib/data/aiSearch";
import { pageMetadata } from "@/lib/pageMetadata";

const DESCRIPTION =
  "AI検索対策（AIO）の進め方を、Google・OpenAI・Microsoftの公式資料をもとに説明します。やること、やらなくてよいこと、AIごとの設定、効果の確かめ方が分かります。";

export const metadata = pageMetadata({
  path: "/aio",
  title: "AI検索対策（AIO）とは｜公式の指針に沿った進め方",
  description: DESCRIPTION,
  keywords: ["AIO対策", "AI検索対策", "AIO対策とは", "ChatGPT対策", "生成AI検索 対策", "AI検索 最適化"],
  image: "b-aio-chat",
});

const FAQ = [
  {
    q: "SEOとは別に、AI検索対策を頼む必要がありますか？",
    a: "別々に頼む必要はありません。Googleは、生成AI検索向けの最適化もSEOであることに変わりはないと説明しています。当社でも、検索の土台を整える仕事と一緒に進めます。AI検索だけの作業は、ロボットの設定、回答の内容の確認、専用のレポートでの計測です。",
  },
  {
    q: "どのくらいで変化が出ますか？",
    a: "決まった期間はありません。robots.txtの設定を変えた場合は、ChatGPTの検索に反映されるまで約24時間かかるとOpenAIが案内しています。ページの内容を直したときは、検索のロボットが読み直してからになります。",
  },
  {
    q: "AIの回答に、必ず載せてもらえますか？",
    a: "お約束できません。GoogleもOpenAIも、掲載は保証されないと案内しています。当社がお約束できるのは、載るための条件を満たすこと、間違った情報を直すこと、変化を数字でお見せすることです。",
  },
  {
    q: "小さなお店でも、意味はありますか？",
    a: "あります。たとえばChatGPTは「近くのおすすめの店」と聞かれると、位置情報から地域の名前を補って検索することがあります。地域の名前・業種・営業時間・料金が書かれたページと、Googleビジネスプロフィールが整っているほど、見つけてもらいやすくなります。",
  },
  {
    q: "AIが、自社について間違ったことを答えます。どうすればよいですか？",
    a: "回答に付いているリンクを開き、どのページの情報が元になっているかを確かめます。自社のページが古ければ直し、ほかのサイトの情報が違っていれば修正を依頼します。Googleの回答は、画面の「フィードバック」からも報告できます。",
  },
  {
    q: "自社のサイトを、AIの学習に使われたくありません。",
    a: "検索には出しながら、学習だけを断る設定ができます。robots.txtで、GPTBot・ClaudeBot・Google-Extendedを断ります。検索用のロボット（OAI-SearchBotなど）まで断ると、AIの回答にも出なくなるので、名前を分けて書くのが大切です。",
  },
];

const link = "font-bold text-[var(--v2-blue)] underline underline-offset-4 hover:no-underline";

export default function Page() {
  return (
    <AiPage
      path="/aio"
      en="AI Search"
      title="AI検索対策（AIO）"
      lead="ChatGPTやGoogleのAIに質問して、お店や会社を探す人がいます。そこで自社を正しく紹介してもらうために、何をすればよくて、何はしなくてよいのか。各社の公式の資料をもとにまとめました。"
      description={DESCRIPTION}
      parents={[]}
      crumb="AI検索対策（AIO）"
      faq={FAQ}
      sources={[
        AI_SOURCES.guide,
        AI_SOURCES.controls,
        AI_SOURCES.attribution,
        AI_SOURCES.scReport,
        AI_SOURCES.openaiSearch,
        AI_SOURCES.openaiRanking,
        AI_SOURCES.openaiBots,
        AI_SOURCES.bingAi,
        AI_SOURCES.perplexityBots,
        AI_SOURCES.anthropicBots,
      ]}
      related={[
        { href: "/services/aio", label: "AIO対策サービス", desc: "ご依頼いただいたときに、すること" },
        { href: "/seo", label: "SEO対策", desc: "AI検索の土台になる、検索の整え方" },
        { href: "/meo", label: "MEO対策", desc: "近くの人に見つけてもらうGoogleマップ" },
        { href: "/checklist/aio-readiness", label: "AI検索のチェックリスト", desc: "自社サイトを自分で確かめる" },
      ]}
      cta={{
        heading: "自社がAIにどう紹介されるか、確かめてみませんか",
        body: "ご相談のときに、ChatGPTやGoogleのAIでの紹介のされ方を一緒に見て、直したほうがよい点をお話しします。社名と業種をお知らせください。",
      }}
      before={
        <CasePicks
          heading="AIの検索でも読まれるサイトの事例"
          lead="金額・手順・よくある質問を文章と表で載せ、出典を添えたサイトの作り方を、公開中のサイトで紹介しています。"
          slugs={["solar-shift", "katsushika-kyuto", "katsushika-tatami"]}
        />
      }
    >
      <GuideSection
        id="flow"
        en="How It Works"
        title="AIの回答ができるまで"
        wide
        intro={<p>どのAIも、最新のことを答えるときは、ウェブのページを探して読んでいます。元になるのは、あなたの会社のページです。</p>}
      >
        <AnswerFlow
          steps={[
            { icon: "ask", title: "質問を受け取る", body: "話し言葉の、長い質問が多くなります。", example: "葛飾区で畳を替えたい。いくらかかって、何日かかる？" },
            { icon: "search", title: "検索の言葉に直す", body: "AIが、いくつかの検索の言葉に言いかえて探します。", example: "葛飾区 畳 表替え 料金／畳替え 日数" },
            { icon: "read", title: "ページを選んで読む", body: "検索に登録されているページから、質問に合うものを選んで読みます。", example: "料金表のページ・工事の流れのページ" },
            { icon: "answer", title: "回答とリンクを出す", body: "読んだ内容をもとに答えを作り、出どころのページへのリンクを付けます。" },
          ]}
        />
      </GuideSection>

      <GuideSection
        id="do"
        en="Do / Don't"
        title="やることと、やらなくてよいこと"
        tone="gray"
        wide
        intro={
          <p>
            Googleは2026年5月に「AI最適化ガイド」を公開し、AI検索のための特別な仕掛けは要らないと明記しました。くわしくは
            <Link href="/aio/google-ai-optimization-guide" className={link}>
              ガイドの要点をまとめたページ
            </Link>
            をご覧ください。
          </p>
        }
      >
        <div className="grid gap-5 md:grid-cols-2">
          <MarkList
            kind="yes"
            title="やること"
            items={[
              "検索に登録され、説明文（スニペット）を出せる状態にする",
              "自社にしか書けない内容を載せる（実際の仕事、料金の決まり方、よく聞かれること）",
              "会社名・住所・営業時間を、ホームページとGoogleビジネスプロフィールでそろえる",
              "古くなった金額・営業時間・担当者を直す",
              "同じ内容のページを、1つにまとめる",
            ]}
          />
          <MarkList
            kind="no"
            title="Googleの検索では、やらなくてよいこと"
            items={[
              "AI向けのファイル（llms.txt）を置く",
              "文章を、AIのために細かく切り分ける",
              "AI向けの書き方に、文章を書き換える",
              "自作自演で、口コミや「言及」を増やす",
              "AIのために、構造化データを増やし続ける",
            ]}
          />
        </div>
      </GuideSection>

      <GuideSection
        id="table"
        en="Each AI"
        title="AIごとの、見つけてもらう条件"
        wide
        intro={<p>AIによって、探しに来るロボットと、確かめられる場所が違います。どれか1つを止めていると、そのAIには出てきません。</p>}
      >
        <CompareTable
          caption="AIごとの、どこから探すか・会社のサイトで確かめること・効果の確かめ方"
          head={["AI", "どこから探すか", "自社サイトで確かめること", "効果の確かめ方"]}
          rows={[
            [
              "GoogleのAIによる概要・AIモード",
              "Google検索に登録されたページ",
              "検索に登録されているか。Search Consoleの「検索の生成AI」で除外していないか",
              <Link key="g" href="/aio/search-console-ai-report" className={link}>
                Search Consoleの生成AIレポート
              </Link>,
            ],
            ["ChatGPT", "OpenAIのロボットと、提携先の検索サービス", "robots.txtやサーバーの設定で、OAI-SearchBotを止めていないか", "アクセス解析（chatgpt.comから来た人の数）"],
            ["Copilot（Microsoft）", "Bingの検索", "Bingに登録されているか", "Bing Webmaster ToolsのAI Performance"],
            ["Perplexity", "Perplexityのロボット", "PerplexityBotを止めていないか", "アクセス解析（perplexity.aiから来た人の数）"],
            ["Claude", "Anthropicのロボット", "Claude-SearchBotとClaude-Userを止めていないか", "アクセス解析（claude.aiから来た人の数）"],
          ]}
        />
      </GuideSection>

      <GuideSection
        id="service"
        en="What We Do"
        title="当社がお手伝いすること"
        tone="gray"
        intro={<p>特別な裏技ではなく、AIが読む元のページと情報を整えます。検索（SEO）やGoogleマップの仕事と、別々にはしません。</p>}
      >
        <FactRows
          rows={[
            { label: "いまの見え方の確認", value: "AIに実際に質問して、紹介のされ方・間違い・競合の出方を記録します。ロボットを止めていないか、検索に登録されているかも調べます。" },
            { label: "会社の情報をそろえる", value: "会社名・住所・営業時間・対応する地域を、ホームページ・Googleマップ・SNSで同じにします。" },
            { label: "答えになるページを作る", value: "料金の決まり方、日数、断る場合など、お客様が本当に聞くことに答えるページを作ります。写真と実際の仕事の例も載せます。" },
            { label: "サイトの仕組みを直す", value: "重なったページの整理、表示の速さ、スマートフォンでの読みやすさ、構造化データの間違いを直します。" },
            { label: "数字で確かめる", value: "Search Console・Bing・アクセス解析で、AIからの表示とクリックを見て、次に直すページを決めます。" },
          ]}
        />
      </GuideSection>

      <GuideSection id="steps" en="Process" title="進める順番">
        <StepList
          steps={[
            { title: "止めている設定がないかを見る", body: "ロボットを断っていたり、検索に登録されていなかったりすると、ほかの作業は効きません。はじめに確かめます。" },
            { title: "間違いと古い情報を直す", body: "AIは、書いてあることをそのまま伝えます。古い金額や閉めた店舗の情報を、先になくします。" },
            { title: "よく聞かれることに、1つずつ答える", body: "電話や見積もりのときに聞かれることを集め、金額・日数・条件を入れて答えます。" },
            { title: "同じ話のページをまとめる", body: "言い回しを変えただけのページが多いと、どれが本命か分からなくなります。いちばんくわしい1枚に集めます。" },
            { title: "3か月ごとに、数字を見て直す", body: "AIに表示されたページと、クリックされたページを見くらべて、足りない答えを足します。" },
          ]}
        />
      </GuideSection>

      <GuideSection id="pages" en="Read More" title="くわしく知りたい方へ" tone="gray">
        <LinkRows
          links={[
            { href: "/aio/google-ai-optimization-guide", title: "Google公式「AI最適化ガイド」の要点", body: "やること、やらなくてよい5つのこと、業者の提案の確かめ方" },
            { href: "/aio/ai-overview", title: "AIによる概要・AIモードに載る条件", body: "載るための4つの条件と、載せたくないとき・間違っているときの対処" },
            { href: "/aio/chatgpt", title: "ChatGPTに自社を表示させるには", body: "OpenAIが公開している、順位を決める3つの要素とロボットの設定" },
            { href: "/aio/search-console-ai-report", title: "Search Consoleの生成AIレポートの見方", body: "AIに表示された回数・クリック・ページの読み方と、次にすること" },
            { href: "/aio/entity-optimization", title: "会社情報のそろえ方", body: "AIに自社を正しく説明してもらうための、会社概要と構造化データ" },
            { href: "/aio/faq-optimization", title: "よくある質問ページの作り方", body: "質問の集め方と答え方。検索結果のFAQ表示が終わったあとの考え方" },
            { href: "/aio/llms-txt", title: "llms.txtは必要か", body: "置く意味がある場合と、後回しでよい場合。書き方の例" },
            { href: "/aio/answer-engine-optimization", title: "AIO・AEO・GEO・LLMOの違い", body: "呼び名の意味と、見積もりで重なりやすい項目" },
          ]}
        />
      </GuideSection>
    </AiPage>
  );
}
