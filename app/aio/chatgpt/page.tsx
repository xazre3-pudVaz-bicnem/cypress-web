import Link from "next/link";
import AiPage from "@/components/aio/AiPage";
import { CodeSample, CompareTable, FactRows, GuideSection, StepList } from "@/components/area/GuideParts";
import { AI_CRAWLERS, AI_SOURCES } from "@/lib/data/aiSearch";
import { pageMetadata } from "@/lib/pageMetadata";

const DESCRIPTION =
  "ChatGPTの検索に自社のページを出すための条件を、OpenAIの公式資料をもとに説明します。順位を決める3つの要素、止めてはいけないロボット、robots.txtの書き方、来た人の数え方が分かります。";

export const metadata = pageMetadata({
  path: "/aio/chatgpt",
  title: "ChatGPTに自社を表示させるには｜公式資料で分かる条件",
  description: DESCRIPTION,
  keywords: ["ChatGPT 対策", "ChatGPT 自社 表示", "ChatGPT 会社 紹介 されない", "OAI-SearchBot", "ChatGPT SEO", "robots.txt AI"],
  image: "b-aio-chat",
});

const FAQ = [
  {
    q: "会社の情報を、ChatGPTに登録する窓口はありますか？",
    a: "OpenAIが案内しているのは、登録の申し込みではなく、検索用のロボット（OAI-SearchBot）にサイトを読んでもらうことです。robots.txtで断らず、サーバー側でもOpenAIのアドレスからのアクセスを止めないようにします。",
  },
  {
    q: "GPTBotを断ると、ChatGPTに出なくなりますか？",
    a: "出なくなるわけではありません。GPTBotはAIの学習に使うページを集めるロボットで、検索に出すかどうかを決めるのはOAI-SearchBotです。学習は断り、検索には出す、という分け方ができます。",
  },
  {
    q: "ChatGPTの検索は、無料の人も使えますか？",
    a: "使えます。無料版でも、ログインしていない場合でもウェブ検索を利用できると案内されています。最新の情報が役に立つ質問では、自動で検索することもあります。",
  },
  {
    q: "必ず紹介されるようにできますか？",
    a: "できません。OpenAIは、検索結果への掲載は保証されないと明記しています。同じ質問でも、聞く人の場所や、覚えている好みによって答えが変わります。",
  },
  {
    q: "ChatGPTから来た人は、どうすれば分かりますか？",
    a: "Googleアナリティクスの「トラフィック獲得」などで、参照元に chatgpt.com と出ている数を見ます。アプリから開かれた場合などは参照元が残らないこともあるので、問い合わせのときに「何で知りましたか」と聞くのも確実です。",
  },
];

const link = "font-bold text-[var(--v2-blue)] underline underline-offset-4 hover:no-underline";

export default function Page() {
  return (
    <AiPage
      path="/aio/chatgpt"
      en="ChatGPT"
      title="ChatGPTに自社を表示させるには"
      lead="「近くで頼める会社を教えて」と、ChatGPTに聞く人がいます。どうすれば自社が候補に入るのか。OpenAIが公開している資料から、分かっていることだけをまとめました。"
      description={DESCRIPTION}
      crumb="ChatGPT"
      faq={FAQ}
      sources={[AI_SOURCES.openaiSearch, AI_SOURCES.openaiRanking, AI_SOURCES.openaiBots, AI_SOURCES.perplexityBots, AI_SOURCES.anthropicBots, AI_SOURCES.controls]}
      related={[
        { href: "/aio/ai-overview", label: "GoogleのAIに載る条件", desc: "AIによる概要・AIモード" },
        { href: "/aio/entity-optimization", label: "会社情報のそろえ方", desc: "AIに正しく説明してもらう" },
        { href: "/problems/chatgpt-not-mentioned", label: "ChatGPTに紹介されない", desc: "よくある原因と、見る順番" },
        { href: "/aio/llms-txt", label: "llms.txtは必要か", desc: "置く意味がある場合" },
      ]}
      cta={{
        heading: "ChatGPTに、自社のことを聞いてみましたか",
        body: "紹介されない、内容が古い、競合しか出てこない。ご相談のときに実際の答えを一緒に見て、どこを直すかをお話しします。",
      }}
    >
      <GuideSection
        id="how"
        en="How It Finds You"
        title="ChatGPTが会社やお店を探す仕組み"
        intro={
          <>
            <p>ChatGPTは、最新の情報が役に立つ質問では、ウェブを検索してから答えます。</p>
            <p>聞かれた言葉のまま探すのではなく、会話の流れと場所をもとに、検索の言葉を作り直します。</p>
          </>
        }
      >
        <FactRows
          rows={[
            { label: "お客様が聞くこと", value: "「近くにあるおすすめの整骨院は？」" },
            { label: "ChatGPTが検索する言葉", value: "「葛飾区 整骨院 おすすめ」のように、地域の名前を補った言葉", note: "場所は、IPアドレスから大まかに推定するか、利用者が許した位置情報を使います。" },
            { label: "そこから言えること", value: "「地域の名前」と「業種」が、ホームページに文字で書かれていることが出発点になる（当社の考え）" },
          ]}
        />
      </GuideSection>

      <GuideSection
        id="ranking"
        en="Ranking"
        title="順位を決める3つの要素"
        tone="gray"
        wide
        intro={<p>OpenAIは、どの検索結果をどれだけ目立つ位置に出すかに影響するものとして、次の3つを挙げています。右の列は、会社のサイトに置きかえた当社の考えです。</p>}
      >
        <CompareTable
          caption="ChatGPT検索の順位を決める3つの要素と、会社のサイトでできること"
          head={["要素", "OpenAIの説明", "会社のサイトでできること"]}
          rows={[
            ["関連性", "ページの内容が、探しているテーマにどれだけ合っているか", "「サービス紹介」1枚にまとめず、料金・工事の種類・地域など、話題ごとにくわしいページを用意する"],
            ["情報の新しさ", "いまの状況を、どれだけ反映しているか", "料金・営業時間・休業日を最新にし、いつ確かめたかを書く"],
            ["検索意図", "その人のしたいことに、どれだけ合っているか", "方法を知りたい人には手順を、頼みたい人には料金と申し込み方を、分けて置く"],
          ]}
        />
      </GuideSection>

      <GuideSection
        id="setting"
        en="Settings"
        title="はじめに確かめる設定"
        intro={<p>どれだけ良いページがあっても、ロボットを止めていると出てきません。作った会社にしか分からない設定もあるので、確かめてもらってください。</p>}
      >
        <StepList
          steps={[
            {
              title: "robots.txtで、OAI-SearchBotを断っていないか",
              body: "ブラウザで「自社のアドレス/robots.txt」を開くと見られます。OAI-SearchBotや、すべてのロボット（*）を断る行がないかを見ます。",
            },
            {
              title: "サーバーや防御の仕組みで、止めていないか",
              body: "CDNやWAF（不正なアクセスを防ぐ仕組み）が、AIのロボットをまとめて止めていることがあります。OpenAIは、検索用のロボットのIPアドレスを公開しています。",
            },
            { title: "画像だけで情報を載せていないか", body: "料金表や営業時間が画像だけだと、読み取られないことがあります。文字でも書きます。" },
            { title: "直したら、約1日待つ", body: "robots.txtを変えてから、OpenAIの検索に反映されるまで約24時間かかると案内されています。" },
          ]}
        />
      </GuideSection>

      <GuideSection
        id="bots"
        en="Crawlers"
        title="AIのロボットの名前と役目"
        tone="gray"
        wide
        intro={<p>同じ会社でも、「検索のため」「学習のため」「利用者に頼まれて見に行くとき」で名前が分かれています。名前ごとに、許す・断るを決められます。</p>}
      >
        <CompareTable
          caption="AIのロボットの名前（検索・学習・利用者の操作）と、断ったときの影響"
          head={["サービス", "検索のため", "学習のため", "利用者の操作", "補足"]}
          rows={AI_CRAWLERS.map((c) => [c.service, c.search, c.training, c.user, c.note])}
        />
        <p className="mt-5 max-w-[60em] text-[13px] leading-[1.9] text-[var(--v2-ink-sub)]">
          ChatGPT-UserとPerplexity-Userは、利用者が頼んだときに見に行くものなので、robots.txtの指定が当てはまらないことがあると案内されています。
        </p>
      </GuideSection>

      <GuideSection
        id="robots"
        en="robots.txt"
        title="検索には出して、学習には使わせない書き方"
        intro={
          <>
            <p>何も書かなければ、どちらも許していることになります。学習だけを断りたいときの例です。</p>
            <p>
              検索のロボット（OAI-SearchBot・Claude-SearchBot・PerplexityBot・Googlebot）は断らないでください。設定を変える前に、いまのrobots.txtを控えておきます。
            </p>
          </>
        }
      >
        <CodeSample
          title="robots.txt の例"
          code={`User-agent: GPTBot
Disallow: /

User-agent: ClaudeBot
Disallow: /

User-agent: Google-Extended
Disallow: /

User-agent: *
Allow: /

Sitemap: https://www.example.com/sitemap.xml`}
        />
      </GuideSection>

      <GuideSection id="wrong" en="Wrong Answers" title="間違って紹介されているとき" tone="gray">
        <FactRows
          rows={[
            { label: "出どころを見る", value: "回答の「情報源」を開き、どのページを読んだのかを確かめる" },
            { label: "自社のページなら", value: "その日のうちに直す。古いページが残っていれば、新しいページへ転送する" },
            { label: "ほかのサイトなら", value: "地図・ポータルサイト・求人サイトの古い情報を直してもらう" },
            {
              label: "会社の情報がばらばらなら",
              value: (
                <>
                  <Link href="/aio/entity-optimization" className={link}>
                    会社情報のそろえ方
                  </Link>
                  の順番で、もとから直す
                </>
              ),
            },
          ]}
        />
      </GuideSection>
    </AiPage>
  );
}
