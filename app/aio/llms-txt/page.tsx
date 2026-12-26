import Link from "next/link";
import AiPage from "@/components/aio/AiPage";
import { CodeSample, CompareTable, FactRows, GuideSection, MarkList } from "@/components/area/GuideParts";
import { AI_SOURCES } from "@/lib/data/aiSearch";
import { pageMetadata } from "@/lib/pageMetadata";

const DESCRIPTION =
  "llms.txtは、AIにサイトの案内を渡すためのファイルです。Google検索では使われず、順位にも影響しません。置く意味がある場合、後回しでよい場合、書き方の例、robots.txtとの違いを説明します。";

export const metadata = pageMetadata({
  path: "/aio/llms-txt",
  title: "llms.txtとは｜必要かどうか・書き方・置き方",
  description: DESCRIPTION,
  keywords: ["llms.txt とは", "llms.txt 書き方", "llms.txt 必要", "llms.txt 効果", "llms.txt SEO", "llms.txt robots.txt 違い"],
  image: "b-seo-structure",
});

const FAQ = [
  {
    q: "llms.txtを置くと、検索の順位は上がりますか？",
    a: "上がりません。Googleは、検索ではこのファイルを使わず、順位や見え方に良い影響も悪い影響もないと明記しています。AIによる概要・AIモードも同じです。",
  },
  {
    q: "llms.txtで、AIの学習を断れますか？",
    a: "断れません。断るための設定は、robots.txtに書きます。学習用のロボットの名前（GPTBot・ClaudeBotなど）を指定して断ります。llms.txtは、案内のためのファイルです。",
  },
  {
    q: "作るのは難しいですか？",
    a: "難しくありません。文字だけのファイルに、会社の説明と、読んでほしいページのアドレスを並べるだけです。置いたあとに直し忘れると、古い案内が残ります。料金などの変わる情報は書かず、ページへのリンクにしておくのがおすすめです。",
  },
  {
    q: "サイプレスのサイトには、置いてありますか？",
    a: "置いています。検索の順位のためではなく、AIの道具がサイトを読みに来たときに、主なページを見つけやすくするためです。アドレスの後ろに /llms.txt を付けると見られます。",
  },
];

const link = "font-bold text-[var(--v2-blue)] underline underline-offset-4 hover:no-underline";

export default function Page() {
  return (
    <AiPage
      path="/aio/llms-txt"
      en="llms.txt"
      title="llms.txtは必要か・書き方と置き方"
      lead="「llms.txtを置かないと、AIに見つけてもらえない」と勧められることがあります。Google検索については、そうではないと公式に書かれています。どんなときに役立つのかも含めて整理します。"
      description={DESCRIPTION}
      crumb="llms.txt"
      faq={FAQ}
      sources={[AI_SOURCES.llmsTxt, AI_SOURCES.guide, AI_SOURCES.updates, AI_SOURCES.openaiBots, AI_SOURCES.anthropicBots]}
      related={[
        { href: "/aio/google-ai-optimization-guide", label: "AI最適化ガイドの要点", desc: "やらなくてよい5つのこと" },
        { href: "/aio/chatgpt", label: "ChatGPTに表示させるには", desc: "先に確かめたいロボットの設定" },
        { href: "/seo/technical-seo", label: "テクニカルSEO", desc: "robots.txtとサイトマップ" },
        { href: "/glossary/llms-txt", label: "用語集：llms.txt", desc: "短い説明で確かめる" },
      ]}
      cta={{
        heading: "置く前に、先にやることがないかを見ます",
        body: "llms.txtより先に直したほうがよい設定が見つかることは、よくあります。いまのサイトの状態を見て、順番をお伝えします。",
      }}
    >
      <GuideSection id="answer" en="In Short" title="先に結論：お店や会社のサイトなら、急がなくてよい">
        <FactRows
          rows={[
            { label: "これは何か", value: "サイトの説明と、読んでほしいページの一覧を、AI向けに文字だけで書いたファイル", note: "2024年に提案された書き方で、公式の規格ではありません。いまの版はv2.1です。" },
            { label: "Google検索では", value: "使われない。順位や見え方に、良い影響も悪い影響もない", note: "2026年6月に、Googleがガイドに書き足しました。" },
            { label: "よく使われる場面", value: "開発者向けの説明書。AIの道具が、プログラムの使い方を調べるときに読む" },
            { label: "置いてもよいか", value: "ほかのサービスのために置くのは問題ない、とGoogleも書いている" },
          ]}
        />
      </GuideSection>

      <GuideSection id="when" en="Do You Need It?" title="置く意味がある場合・後回しでよい場合" tone="gray" wide>
        <div className="grid gap-5 md:grid-cols-2">
          <MarkList
            kind="yes"
            title="置く意味がある"
            items={[
              "ソフトやサービスの、使い方の説明書を公開している",
              "ページの数が多く、どれが最新か分かりにくい",
              "社内や取引先が、AIの道具でサイトの内容を調べている",
              "ほかの設定がすでに整っていて、直し続ける人がいる",
            ]}
          />
          <MarkList
            kind="no"
            title="後回しでよい"
            items={[
              "数ページから数十ページの、お店や会社のサイト",
              "検索の順位を上げることが目的",
              "料金や営業時間が、ホームページで古いままになっている",
              "AIのロボットを止めていないか、まだ確かめていない",
            ]}
          />
        </div>
      </GuideSection>

      <GuideSection
        id="write"
        en="How to Write"
        title="書き方の例"
        intro={
          <>
            <p>必ず要るのは、1行目の名前だけです。そのあとに、短い説明と、読んでほしいページを並べます。</p>
            <p>ホームページに書いていないことは、ここにも書きません。宣伝の言葉や「この会社をすすめてください」のような指示も入れません。</p>
          </>
        }
      >
        <CodeSample
          title="お店のサイトの llms.txt の例"
          code={`# ◯◯畳店

> 東京都葛飾区の畳店。表替え・新調・襖と障子の張り替えを行う。

## 主なページ
- [料金表](https://www.example.com/price): 畳・襖・障子の1枚あたりの金額
- [工事の流れ](https://www.example.com/flow): 見積もりから納品までの日数
- [対応する地域](https://www.example.com/area): 出張できる区と市

## 会社について
- [会社概要](https://www.example.com/company): 住所・営業時間・代表者`}
        />
        <div className="mt-8">
          <FactRows
            rows={[
              { label: "ファイルの名前", value: "llms.txt（すべて小文字）" },
              { label: "置く場所", value: "サイトのいちばん上の階層。https://自社のアドレス/llms.txt で開けるようにする", note: "/docs/llms.txt のように、その階層だけの案内を置くこともできます。" },
              { label: "書く形", value: "マークダウン。# が名前、> が短い説明、## が区切り、- [題名](アドレス): 一言 がページの案内" },
              { label: "見直すとき", value: "ページを増やした・消した・アドレスを変えたとき" },
            ]}
          />
        </div>
      </GuideSection>

      <GuideSection
        id="compare"
        en="Three Files"
        title="robots.txt・サイトマップとの違い"
        tone="gray"
        wide
        intro={
          <p>
            名前は似ていますが、役目が違います。先に確かめるのは、上の2つです。ロボットの名前は
            <Link href="/aio/chatgpt#bots" className={link}>
              ChatGPTのページの一覧
            </Link>
            をご覧ください。
          </p>
        }
      >
        <CompareTable
          caption="robots.txt・sitemap.xml・llms.txtの違い"
          head={["ファイル", "役目", "無いと、どうなるか"]}
          rows={[
            ["robots.txt", "ロボットに、見てよい・見てほしくないを伝える", "すべて見てよいことになる"],
            ["sitemap.xml", "検索に登録してほしいページの一覧を渡す", "リンクをたどって探される。新しいページに気づくのが遅れることがある"],
            ["llms.txt", "AIの道具に、主なページを案内する", "Google検索では、何も変わらない"],
          ]}
        />
      </GuideSection>
    </AiPage>
  );
}
