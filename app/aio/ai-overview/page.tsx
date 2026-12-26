import Link from "next/link";
import AiPage from "@/components/aio/AiPage";
import { CompareTable, FactRows, GuideSection, StepList } from "@/components/area/GuideParts";
import { AI_SOURCES } from "@/lib/data/aiSearch";
import { pageMetadata } from "@/lib/pageMetadata";

const DESCRIPTION =
  "Google検索の「AIによる概要」と「AIモード」に、自社のページを載せるための4つの条件です。リンクが選ばれる仕組み、載せたくないときの設定、間違った内容が出たときの直し方も説明します。";

export const metadata = pageMetadata({
  path: "/aio/ai-overview",
  title: "AIによる概要・AIモードに載るには｜条件と設定・直し方",
  description: DESCRIPTION,
  keywords: ["AIによる概要 対策", "AI Overview 対策", "AIモード 対策", "AIによる概要 載せる", "AIによる概要 表示されない", "生成AI検索 対策"],
  image: "b-aio-chat",
});

const FAQ = [
  {
    q: "何もしなくても、AIによる概要に載りますか？",
    a: "条件を満たしていれば、申し込みなどをしなくても対象になります。ただし、載ることが保証されるわけではありません。Googleは、質問に合っているか、内容の質が高いかなどから、そのつど選んでいます。",
  },
  {
    q: "広告を出すと、載りやすくなりますか？",
    a: "なりません。Googleは、広告を出しても検索結果での見え方は変わらず、掲載や順位のためにお金を受け取ることはないと説明しています。",
  },
  {
    q: "AIによる概要に載ると、クリックは減りますか？",
    a: "サイトや質問の種類によって違うので、一般論ではなく自分のデータで見るのが確実です。2026年12月から、Search Consoleの生成AIレポートで、表示された回数に加えて、クリックの数と割合も見られるようになりました。",
  },
  {
    q: "SGEとは違うものですか？",
    a: "SGEは、2023年に試験として始まったころの呼び名です。いまは「AIによる概要」という名前で検索結果に表示され、会話しながら調べる「AIモード」も加わっています。",
  },
  {
    q: "AIの機能から除外すると、検索の順位は下がりますか？",
    a: "Googleは、この設定を順位や掲載の判断には使わないと説明しています。ただし、AIの回答からの表示とクリックはなくなります。",
  },
];

const link = "font-bold text-[var(--v2-blue)] underline underline-offset-4 hover:no-underline";

export default function Page() {
  return (
    <AiPage
      path="/aio/ai-overview"
      en="AI Overviews"
      title="GoogleのAIによる概要・AIモードに載る条件"
      lead="Googleで調べると、結果のいちばん上にAIのまとめが出ることがあります。そこにリンクとして載るには、何が要るのか。Googleが公開している条件と、選ばれる仕組みをまとめました。"
      description={DESCRIPTION}
      crumb="AIによる概要・AIモード"
      faq={FAQ}
      sources={[AI_SOURCES.guide, AI_SOURCES.attribution, AI_SOURCES.controls, AI_SOURCES.technical, AI_SOURCES.scSetting, AI_SOURCES.scReport, AI_SOURCES.aiOverview, AI_SOURCES.aiMode, AI_SOURCES.hireSeo]}
      related={[
        { href: "/aio/google-ai-optimization-guide", label: "AI最適化ガイドの要点", desc: "やること・やらなくてよいこと" },
        { href: "/aio/search-console-ai-report", label: "生成AIレポートの見方", desc: "表示とクリックを調べる" },
        { href: "/aio/chatgpt", label: "ChatGPTに表示させるには", desc: "Google以外のAIの条件" },
        { href: "/seo/internal-seo", label: "題名・見出し・リンクの整え方", desc: "検索に伝わるページの作り" },
      ]}
      cta={{
        heading: "AIの回答に出てこない理由を、一緒に調べます",
        body: "検索に登録されていないのか、内容が足りないのか、設定で止まっているのか。まず原因を分けてから、直す順番をご提案します。",
      }}
    >
      <GuideSection id="what" en="Two Features" title="「AIによる概要」と「AIモード」の違い" wide intro={<p>どちらも日本で使えます。元にしているのは、同じGoogleの検索です。</p>}>
        <CompareTable
          caption="AIによる概要とAIモードの違い"
          head={["", "AIによる概要", "AIモード"]}
          rows={[
            ["出てくる場所", "ふつうの検索結果のページの中", "AIと会話しながら調べる、専用の画面"],
            ["出てくるとき", "AIのまとめが特に役に立つと、Googleが判断したとき", "利用者がAIモードを選んだとき"],
            ["得意なこと", "主な情報と関連リンクを、短くまとめる", "質問をいくつかに分けて同時に調べ、続けて聞ける"],
            ["サイトへのリンク", "あり", "あり"],
          ]}
        />
      </GuideSection>

      <GuideSection
        id="conditions"
        en="Requirements"
        title="載るための4つの条件"
        tone="gray"
        intro={<p>1つでも欠けていると、内容がどれだけ良くても対象になりません。申し込みや費用は要りません。</p>}
      >
        <FactRows
          rows={[
            { label: "検索に登録されている", value: "ページが検索のインデックスに入っていること", note: "Search Consoleの「URL検査」で確かめられます。noindexを付けたページは対象外です。" },
            { label: "説明文を出せる", value: "検索結果にスニペット（説明文）を表示できること", note: "nosnippetを付けていると、AIの回答の材料としても使われません。" },
            { label: "技術の要件を満たす", value: "Googlebotを止めていない・正常に開く（200）・読める内容がある", note: "ログインしないと見られないページは、対象になりません。" },
            {
              label: "AIの機能から除外していない",
              value: "Search Consoleの「設定」→「検索の生成AI」が「含める」になっていること",
              note: "初期の設定は「含める」です。2026年8月31日から、世界中のサイトで設定できるようになりました。",
            },
          ]}
        />
      </GuideSection>

      <GuideSection id="how" en="Selection" title="リンクが選ばれる仕組み" intro={<p>AIが覚えていることだけで答えているのではなく、そのつど検索して、裏付けになるページを選んでいます。</p>}>
        <StepList
          steps={[
            { title: "検索に登録されたページから探す", body: "検索の順位を決める仕組みと、品質を見る仕組みで、質問に合うページを選びます。" },
            { title: "質問を分けて、追加で調べる", body: "「葛飾区で畳を替えたい」なら、料金・日数・張り替えの種類のように分けて、同時に検索します（クエリ ファンアウトと呼ばれます）。" },
            { title: "ページの内容で、回答を裏付ける", body: "見つけたページをもとに答えを作り、その内容を支えるページにリンクを付けます。" },
            { title: "いろいろな出どころを混ぜて見せる", body: "関連の強さと品質に加えて、見やすさと、さまざまなサイトを紹介することのバランスを取っています。" },
          ]}
        />
      </GuideSection>

      <GuideSection
        id="improve"
        en="Improve"
        title="選ばれやすくするために、できること"
        tone="gray"
        intro={
          <p>
            特別なタグや、AI用の書き方はありません（
            <Link href="/aio/google-ai-optimization-guide" className={link}>
              ガイドの要点
            </Link>
            ）。読む人の役に立つページにすることが、そのまま近道になります。
          </p>
        }
      >
        <FactRows
          rows={[
            { label: "大事なことは文字で書く", value: "料金表や営業時間を、画像だけで載せない" },
            { label: "だれが書いたかを示す", value: "会社概要・担当者・調べた資料の出どころを載せる" },
            { label: "変わったら直す", value: "金額・営業時間・制度の内容が変わったら、その日のうちに直す" },
            { label: "分けて聞かれる質問に答える", value: "料金・日数・対応する地域・断る場合を、1つのページの中で見つけられるようにする" },
            { label: "写真を添える", value: "実際の仕事の写真に、何の写真かの説明を付ける。画像がAIの回答に出ることもあります" },
          ]}
        />
      </GuideSection>

      <GuideSection
        id="control"
        en="Control"
        title="載せたくないとき・一部だけ見せたくないとき"
        wide
        intro={<p>目的によって、使う設定が違います。まとめて全部止めると、ふつうの検索からも消えてしまうことがあります。</p>}
      >
        <CompareTable
          caption="目的ごとの設定の方法と、検索への影響"
          head={["したいこと", "使う設定", "ふつうの検索への影響"]}
          rows={[
            ["検索には出したまま、AIの回答からは外す", "Search Consoleの「検索の生成AI」で「除外する」を選ぶ", "なし。反映には数日かかることがあります"],
            ["GeminiアプリやAIの学習に使わせない", "robots.txtでGoogle-Extendedを断る", "なし"],
            ["ページの一部だけ見せない", "その部分にdata-nosnippetを付ける", "その部分が、説明文に出なくなる"],
            ["説明文の長さを抑える", "robotsメタタグのmax-snippetを使う", "説明文が短くなる"],
            ["検索にもAIにも出さない", "noindexを付ける", "検索から消える"],
          ]}
        />
      </GuideSection>

      <GuideSection id="wrong" en="Wrong Answers" title="間違った内容で紹介されたとき" tone="gray">
        <FactRows
          rows={[
            { label: "自社のページが古い", value: "ページを直して、Search Consoleの「URL検査」から再クロールを頼む" },
            { label: "ほかのサイトの情報が違う", value: "回答に付いているリンクから出どころを確かめ、そのサイトに修正を頼む" },
            { label: "出どころと違う説明をしている", value: "回答のすぐ下にある「フィードバック」から報告する" },
            { label: "急いで消したい", value: "Search Consoleの「削除」を使う", note: "およそ6か月のあいだ有効で、AIだけでなく検索全体から見えなくなります。" },
          ]}
        />
      </GuideSection>
    </AiPage>
  );
}
