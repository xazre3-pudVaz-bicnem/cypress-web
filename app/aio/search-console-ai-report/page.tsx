import Link from "next/link";
import AiPage from "@/components/aio/AiPage";
import { CompareTable, FactRows, GuideSection, MarkList, StepList } from "@/components/area/GuideParts";
import { AI_SOURCES } from "@/lib/data/aiSearch";
import { pageMetadata } from "@/lib/pageMetadata";

const DESCRIPTION =
  "Search Consoleの生成AIパフォーマンスレポートで、AIによる概要とAIモードに自社のページが表示された回数とクリックを調べる方法です。数字の読み方と次にすること、Bingの引用レポートも紹介します。";

export const metadata = pageMetadata({
  path: "/aio/search-console-ai-report",
  title: "Search Console「生成AIレポート」の見方｜AI検索の計測",
  description: DESCRIPTION,
  keywords: ["Search Console 生成AI レポート", "AI Overview 計測", "AIモード 計測", "AI検索 効果測定", "Bing AI Performance", "インプレッションシェア"],
  image: "b-analytics",
});

const FAQ = [
  {
    q: "レポートが見当たりません。",
    a: "多くは、AIの回答に表示された回数が、まだ十分でないためです。Search Consoleの「設定」→「検索の生成AI」で、サイトを除外する設定になっていないかも確かめてください。",
  },
  {
    q: "どんな言葉で表示されたのかは、分かりますか？",
    a: "1つひとつの検索の言葉は、公開されていません。AIへの質問は長くて人それぞれで、個人の情報を守る基準を満たせないためと説明されています。代わりに、意味の近い言葉をまとめた「クエリグループ」が、一部のサイトから順番に公開されています。",
  },
  {
    q: "ChatGPTやGeminiアプリでの表示も分かりますか？",
    a: "分かりません。このレポートに入るのは、Google検索のAIによる概要とAIモードです。Geminiアプリは含まれません。ChatGPTなどは、アクセス解析で、どこから来た人かを見て数えます。",
  },
  {
    q: "表示されているのに、クリックがありません。失敗ですか？",
    a: "そうとは限りません。答えだけで用が足りる質問では、クリックは少なくなります。料金や申し込みのように、頼む前に調べる内容のページで、クリックが増えているかを見てください。",
  },
  {
    q: "使うのに、お金はかかりますか？",
    a: "Search Consoleも、BingのWebmaster Toolsも無料で使えます。サイトの持ち主であることの確認が必要です。",
  },
];

const link = "font-bold text-[var(--v2-blue)] underline underline-offset-4 hover:no-underline";

export default function Page() {
  return (
    <AiPage
      path="/aio/search-console-ai-report"
      en="AI Report"
      title="Search Console「生成AIレポート」の見方"
      lead="AI検索の対策は、効果が見えにくいと言われてきました。2026年の夏から、GoogleのAIに表示された回数を、だれでも無料で見られるようになっています。どこを見て、次に何をすればよいかをまとめます。"
      description={DESCRIPTION}
      crumb="生成AIレポートの見方"
      faq={FAQ}
      sources={[AI_SOURCES.scReport, AI_SOURCES.scBlog, AI_SOURCES.scSetting, AI_SOURCES.guide, AI_SOURCES.bingAi, AI_SOURCES.bingAiJune, AI_SOURCES.gaChannels]}
      related={[
        { href: "/seo/search-console", label: "Search Consoleの使い方", desc: "登録の手順と、毎月10分で見る所" },
        { href: "/aio/ai-overview", label: "AIによる概要に載る条件", desc: "表示が無いときに確かめること" },
        { href: "/seo/analytics", label: "アクセス解析（GA4）の見方", desc: "毎月見る5つの数字と、問い合わせの数え方" },
        { href: "/services/aio", label: "AIO対策サービス", desc: "計測と改善のお手伝い" },
      ]}
      cta={{
        heading: "数字の読み方から、次に直すページまで",
        body: "Search Consoleの画面を一緒に見ながら、伸びているページと、直したほうがよいページをお伝えします。閲覧だけの権限で拝見できます。",
      }}
    >
      <GuideSection id="what" en="What You See" title="レポートで分かること" intro={<p>正式な名前は「生成AIパフォーマンスレポート（検索）」です。2026年8月31日に、世界中のサイトで使えるようになりました。</p>}>
        <FactRows
          rows={[
            { label: "対象", value: "AIによる概要と、AIモード", note: "Discoverの生成AI機能には、別のレポートがあります。" },
            { label: "クリック数", value: "AIの回答から、自社のページが開かれた回数" },
            { label: "インプレッション数", value: "AIの回答の中に、自社へのリンクが表示された回数" },
            { label: "CTR（クリック率）", value: "クリック数を、表示された回数で割ったもの", note: "クリック数とクリック率は、2026年12月1日に加わりました。" },
            { label: "分けて見られるもの", value: "ページ・国・日付・端末（パソコン、タブレット、スマートフォン）", note: "文字での検索か、カメラや画像を使った検索かでも分けられます。" },
          ]}
        />
      </GuideSection>

      <GuideSection id="steps" en="How to Read" title="はじめての人の見方" tone="gray">
        <StepList
          steps={[
            { title: "「ページ」で、表示の多い順に並べる", body: "AIがよく使っているページが分かります。上から10枚を書き出します。" },
            { title: "そのページの中身を読み直す", body: "金額・営業時間・制度の内容が、いまも正しいかを確かめます。AIに読まれているページの間違いが、いちばん広まりやすいからです。" },
            { title: "クリック率の高いページを見つける", body: "ほかのページと何が違うのかを比べます。料金表・写真・手順がそろっていないかを見ます。" },
            { title: "前の3か月と比べる", body: "「比較」で、増えたページと減ったページを見ます。季節で動くページ（畳替え・エアコンなど）は、前の年の同じ時期と比べます。" },
            { title: "足りない答えを、1つ足す", body: "表示されているのにクリックが少ないページに、料金の目安や、頼む前の流れを足します。" },
          ]}
        />
      </GuideSection>

      <GuideSection id="action" en="Next Action" title="数字から決める、次にすること" wide intro={<p>数字だけでは理由までは分かりません。考えられることと、試すことの例です（当社の考え）。</p>}>
        <CompareTable
          caption="レポートの数字ごとの、考えられることと次にすること"
          head={["見えたこと", "考えられること", "次にすること"]}
          rows={[
            ["表示が0に近い", "検索に登録されていない／内容が質問に合っていない", "URL検査で登録を確かめ、よく聞かれることに答えるページを作る"],
            ["表示は多く、クリックが少ない", "答えだけで用が足りている／続きを読む理由がない", "料金・写真・事例など、開かないと分からない内容を足す"],
            ["ふつうの検索は多いのに、AIでは出ない", "答えがページの奥にある／情報が古い", "見出しのすぐ下に答えを書き、確かめた日を入れる"],
            ["急に減った", "季節／情報が古くなった／設定を変えた", "同じ時期の前の年と比べ、robots.txtと「検索の生成AI」の設定を見る"],
          ]}
        />
      </GuideSection>

      <GuideSection
        id="group"
        en="Query Groups"
        title="新しい「クエリグループ」と「インプレッションシェア」"
        tone="gray"
        intro={<p>2026年12月に発表された機能です。一部のサイトから順番に公開されているので、まだ出ていないサイトもあります。</p>}
      >
        <FactRows
          rows={[
            { label: "クエリグループ", value: "AIの回答に自社が出たときの検索を、意味の近いものでまとめた一覧", note: "上位のもの・増えているもの・減っているものに分かれます。Insightsレポートの中にあります。" },
            { label: "インプレッションシェア", value: "そのグループのAIの回答のうち、自社へのリンクが1つ以上入っていた割合", note: "0〜20%、20〜40%のような5つの幅で示されます。表示が100回を超えたグループが対象です。" },
            { label: "使い方", value: "自社の本業のグループで、割合が低いものから、内容を見直す" },
          ]}
        />
      </GuideSection>

      <GuideSection id="others" en="Other AI" title="Google以外のAIでの見え方を調べる" wide>
        <CompareTable
          caption="Google以外のAIでの見え方の調べ方"
          head={["調べる相手", "使うもの", "分かること"]}
          rows={[
            [
              "Copilot・BingのAI",
              "Bing Webmaster Toolsの「AI Performance」",
              "引用された回数、引用されたページ、AIがページを探すときに使った言葉。2026年6月からは、話題ごとのまとめや、引用に占める割合も（試験版）",
            ],
            [
              "ChatGPT・Gemini・Copilotなど",
              "Googleアナリティクスの「トラフィック獲得」の「AI Assistant」",
              "AIの答えのリンクから来た人の、合計の数。Googleの「AIによる概要」と「AIモード」は入りません",
            ],
            ["ChatGPTだけ", "アクセス解析の参照元（chatgpt.com）", "ChatGPTのリンクから来た人の数。表示された回数は分かりません"],
            ["Perplexity・Claude", "アクセス解析の参照元（perplexity.ai・claude.ai）", "リンクから来た人の数"],
            ["どのAIでも", "問い合わせのときの「何で知りましたか」", "数字に出ない、実際のきっかけ"],
          ]}
        />
      </GuideSection>

      <GuideSection id="limits" en="Limits" title="数字を見るときに気をつけること" tone="gray" wide>
        <div className="grid gap-5 md:grid-cols-2">
          <MarkList
            kind="yes"
            title="こう使う"
            items={[
              "3か月くらいの長さで、増えたか減ったかを見る",
              "本業のページと、問い合わせにつながるページを中心に見る",
              "ふつうの検索のレポートと並べて見る",
            ]}
          />
          <MarkList
            kind="no"
            title="こう使わない"
            items={[
              "1日ごとの増減で、良し悪しを決める（最新の日は、まだ集計中の数字です）",
              "グラフの合計と、表の合計が合わないことを間違いだと思う（数え方が違います）",
              "表示の回数だけを、成果として受け取る",
            ]}
          />
        </div>
        <p className="mt-6 max-w-[60em] text-[14px] leading-[2] text-[var(--v2-ink-sub)]">
          表示がまったく無いときは、
          <Link href="/aio/ai-overview#conditions" className={link}>
            載るための4つの条件
          </Link>
          を先に確かめてください。
        </p>
      </GuideSection>
    </AiPage>
  );
}
