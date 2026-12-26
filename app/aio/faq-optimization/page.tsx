import Link from "next/link";
import AiPage from "@/components/aio/AiPage";
import { CompareTable, FactRows, GuideSection, MarkList, StepList } from "@/components/area/GuideParts";
import { AI_SOURCES } from "@/lib/data/aiSearch";
import { pageMetadata } from "@/lib/pageMetadata";

const DESCRIPTION =
  "よくある質問（FAQ）ページの作り方です。質問の集め方、答え方の良い例と悪い例、置く場所を紹介します。検索結果にFAQが出る機能は2026年5月に終わったので、これからの考え方も説明します。";

export const metadata = pageMetadata({
  path: "/aio/faq-optimization",
  title: "よくある質問（FAQ）ページの作り方｜集め方と答え方",
  description: DESCRIPTION,
  keywords: ["よくある質問 ページ 作り方", "FAQ 作り方", "FAQ リッチリザルト 終了", "FAQPage 構造化データ", "FAQ AI検索"],
  image: "b-faq",
});

const FAQ = [
  {
    q: "質問は、いくつくらい要りますか？",
    a: "数の決まりはありません。実際に聞かれたことだけを載せるのがいちばんです。はじめは5つほどから始めて、電話やメールで聞かれるたびに足していくと、むだがありません。",
  },
  {
    q: "FAQPageの構造化データは、消したほうがよいですか？",
    a: "消さなくてもかまいません。Googleは、使われていない構造化データが検索で問題になることはないと説明しています。ただ、表示にはもう使われないので、新しく入れる必要もありません。画面の質問と答えとは違う内容が残っている場合だけ、直すか外してください。",
  },
  {
    q: "AIに質問を考えさせて、たくさん載せてもよいですか？",
    a: "おすすめしません。誰でも書ける答えが増えるだけで、読む人の役に立ちにくくなります。AIには、集めた質問の整理や、答えの下書きを短くする手伝いを頼み、答えの中身は自分たちの決まりで書いてください。",
  },
  {
    q: "料金の質問に、はっきり答えたくないときは？",
    a: "金額を出せないなら、金額が変わる理由と、目安を出すために必要なものを書きます。「広さ・いまの状態の写真2枚・駐車場の有無が分かれば、その日のうちに目安をお返しします」のように書けば、次に何をすればよいかが伝わります。",
  },
];

const link = "font-bold text-[var(--v2-blue)] underline underline-offset-4 hover:no-underline";

export default function Page() {
  return (
    <AiPage
      path="/aio/faq-optimization"
      en="FAQ Page"
      title="よくある質問（FAQ）ページの作り方"
      lead="頼む前の不安に、先に答えておくページです。電話で何度も聞かれることを載せておくと、お客様は安心して問い合わせができ、お店の手間も減ります。集め方から、答え方の良い例まで紹介します。"
      description={DESCRIPTION}
      crumb="よくある質問ページの作り方"
      faq={FAQ}
      sources={[AI_SOURCES.updates, AI_SOURCES.faqHowto, AI_SOURCES.guide, AI_SOURCES.sdGallery, AI_SOURCES.sdIntro, AI_SOURCES.bingAi]}
      related={[
        { href: "/seo/structured-data", label: "構造化データ", desc: "いまも検索の表示に使われる種類" },
        { href: "/seo/content-seo", label: "検索されるページの書き方", desc: "役に立つ中身と、直す順番" },
        { href: "/web-design/contact-form", label: "お問い合わせフォームの作り方", desc: "項目の選び方と、自動返信の例文" },
        { href: "/aio/google-ai-optimization-guide", label: "AI最適化ガイドの要点", desc: "AI向けの書き換えは要らない理由" },
      ]}
      cta={{
        heading: "お客様に聞かれることを、ページにします",
        body: "電話やメールでよく聞かれることを教えていただければ、答えの整理から、載せる場所の設計までお手伝いします。",
      }}
    >
      <GuideSection
        id="ended"
        en="What Changed"
        title="検索結果のFAQ表示は、2026年5月に終わりました"
        intro={<p>以前は、構造化データを入れると、Googleの検索結果に質問と答えが並ぶことがありました。いまは、どのサイトでも出ません。</p>}
      >
        <FactRows
          rows={[
            { label: "2023年8月", value: "表示されるのが、政府や医療などの、よく知られた一部のサイトだけになった" },
            { label: "2026年5月7日", value: "Google検索での表示が、すべて終わった" },
            { label: "2026年6月15日", value: "Googleの説明書からも、FAQの項目がなくなった" },
            { label: "変わらないこと", value: "よくある質問のページそのものは、これからも役に立つ", note: "お客様の不安を消すことが本来の目的です。Microsoftも、見出し・表・よくある質問で要点を見やすくすると、AIが内容を正しく参照しやすくなると案内しています。" },
          ]}
        />
      </GuideSection>

      <GuideSection
        id="collect"
        en="Collect"
        title="質問の集め方"
        tone="gray"
        intro={<p>机の上で考えるより、実際に聞かれたことを集めるほうが早くて確かです。</p>}
      >
        <StepList
          steps={[
            { title: "電話とメールで聞かれたことを書き出す", body: "2週間だけ、聞かれたことを1行ずつメモします。同じ質問が3回あれば、載せる候補です。" },
            { title: "見積もりのあとに断られた理由を思い出す", body: "「高い」「日程が合わない」「何をされるか分からない」。その裏にある疑問が、そのまま質問になります。" },
            { title: "Googleの口コミを読む", body: "良い口コミに「◯◯が心配だったけれど」と書かれていれば、その心配に先に答えます。" },
            { title: "検索で使われた言葉を見る", body: "Search Consoleの「検索結果」で、料金・日数・持ち物などの言葉が入った検索を探します。" },
          ]}
        />
      </GuideSection>

      <GuideSection id="answer" en="Answer" title="答え方の良い例と、もったいない例" wide intro={<p>先に答えを言い、そのあとに条件を書きます。数字・日数・場所のどれかが入ると、ぐっと分かりやすくなります（文章は例です）。</p>}>
        <CompareTable
          caption="よくある質問の答え方の例"
          head={["質問", "もったいない答え", "役に立つ答え"]}
          rows={[
            ["見積もりは無料ですか？", "お気軽にお問い合わせください。", "無料です。写真を送っていただければ目安をお返しします。伺う場合も、市内なら出張費はかかりません。"],
            ["何日かかりますか？", "内容によって異なります。", "6畳の表替えなら、朝に引き取って夕方にお届けします。家具が多い部屋は、1日ずれることがあります。"],
            ["当日に行っても、入れますか？", "混雑状況によります。", "平日の14時から16時なら、お待たせしないことが多いです。土日は、前日までのご予約をおすすめします。"],
            ["追加の料金はありますか？", "事前にご説明いたします。", "あるのは2つです。駐車場がないときの駐車代と、3階以上の階段での運び上げです。どちらも、作業の前に金額をお伝えします。"],
          ]}
        />
      </GuideSection>

      <GuideSection
        id="place"
        en="Placement"
        title="どこに載せるか"
        tone="gray"
        intro={<p>1枚の長い「よくある質問」に全部まとめるより、迷う場所の近くに置いたほうが読まれます。</p>}
      >
        <FactRows
          rows={[
            { label: "料金の質問", value: "料金表の、すぐ下" },
            { label: "日数・流れの質問", value: "工事や施術の流れを説明するページ" },
            { label: "支払い・キャンセル", value: "予約や問い合わせのボタンの近く" },
            { label: "会社全体の質問", value: "「よくある質問」のページにまとめる", note: "同じ質問と答えを、何枚ものページに写さないようにします。" },
          ]}
        />
      </GuideSection>

      <GuideSection id="avoid" en="Avoid" title="やめたほうがよいFAQ" wide>
        <div className="grid gap-5 md:grid-cols-2">
          <MarkList
            kind="no"
            title="読む人の役に立たない"
            items={[
              "答えが、全部「お問い合わせください」で終わっている",
              "だれも聞いていない質問を、数をそろえるために足している",
              "地域の名前だけを替えた、同じ質問が並んでいる",
              "答えの金額が、料金表と違っている",
            ]}
          />
          <MarkList
            kind="no"
            title="検索の決まりに合わない"
            items={[
              "画面に出していない質問を、構造化データにだけ入れている",
              "AIに読ませるためだけに、同じ内容を言いかえて並べている",
              "検索の言葉の組み合わせごとに、FAQのページを量産している",
            ]}
          />
        </div>
        <p className="mt-6 max-w-[60em] text-[14px] leading-[2] text-[var(--v2-ink-sub)]">
          構造化データの決まりは、
          <Link href="/seo/structured-data" className={link}>
            構造化データのページ
          </Link>
          で説明しています。
        </p>
      </GuideSection>
    </AiPage>
  );
}
