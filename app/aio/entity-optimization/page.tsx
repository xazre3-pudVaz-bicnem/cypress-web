import Link from "next/link";
import AiPage from "@/components/aio/AiPage";
import { CodeSample, CompareTable, FactRows, GuideSection, StepList } from "@/components/area/GuideParts";
import { AI_SOURCES } from "@/lib/data/aiSearch";
import { pageMetadata } from "@/lib/pageMetadata";

const DESCRIPTION =
  "AIや検索が会社を間違って紹介する原因の多くは、情報の食い違いです。会社名・住所・営業時間のそろえ方と順番、会社概要に書くこと、Organizationの構造化データ、ナレッジパネルを説明します。";

export const metadata = pageMetadata({
  path: "/aio/entity-optimization",
  title: "会社情報のそろえ方｜AIと検索に正しく紹介されるために",
  description: DESCRIPTION,
  keywords: ["会社情報 AI 間違い", "ナレッジパネル 出し方", "Organization 構造化データ", "エンティティ SEO", "NAP 統一", "会社概要 書き方 SEO"],
  image: "b-company",
});

const FAQ = [
  {
    q: "ナレッジパネルは、申し込めば作ってもらえますか？",
    a: "いいえ。ナレッジパネルは、ウェブ上の情報をもとに自動で作られます。表示されたあとであれば、本人や会社の代表者として認証を受けて、内容の変更を提案できます。",
  },
  {
    q: "検索すると右側に出る、お店の情報の枠とは違うのですか？",
    a: "お店や、出張で仕事をする会社の枠は「ビジネスプロフィール」です。こちらは自分で登録して、内容を直せます。近くのお客様が相手の会社は、まずこちらを整えます。",
  },
  {
    q: "構造化データを入れれば、AIは正しく答えますか？",
    a: "それだけでは足りません。Googleも、AI検索のために構造化データは必要ないと説明しています。会社概要のページに文字で書いてあること、ほかのサイトの情報と合っていることのほうが先です。",
  },
  {
    q: "会社名に「株式会社」は、付けたほうがよいですか？",
    a: "看板や名刺で実際に使っている形に合わせます。大事なのは、どちらかに決めて、すべての場所で同じにすることです。Googleビジネスプロフィールの名前に、地域名やサービス名を足すことは決まりで禁じられています。",
  },
];

const link = "font-bold text-[var(--v2-blue)] underline underline-offset-4 hover:no-underline";

export default function Page() {
  return (
    <AiPage
      path="/aio/entity-optimization"
      en="Company Info"
      title="会社情報のそろえ方"
      lead="AIは、ウェブのあちこちに書かれた情報をもとに会社を説明します。古い住所や、前の営業時間がどこかに残っていると、それがそのまま伝わります。どこを、どの順番で直せばよいかをまとめました。"
      description={DESCRIPTION}
      crumb="会社情報のそろえ方"
      faq={FAQ}
      sources={[AI_SOURCES.sdOrganization, AI_SOURCES.sdLocalBusiness, AI_SOURCES.knowledgePanel, AI_SOURCES.guide, AI_SOURCES.attribution]}
      related={[
        { href: "/meo/nap", label: "Googleマップの店名・住所の書き方", desc: "名前に入れてよいものと、そろえる場所" },
        { href: "/meo/google-business-profile", label: "Googleビジネスプロフィールの登録", desc: "オーナー確認の進め方と、項目の入れ方" },
        { href: "/seo/structured-data", label: "構造化データ", desc: "種類と書き方" },
        { href: "/aio/chatgpt", label: "ChatGPTに表示させるには", desc: "間違って紹介されているときの直し方" },
      ]}
      cta={{
        heading: "会社の情報が、どこで食い違っているかを調べます",
        body: "ホームページ・Googleマップ・SNS・地図や求人のサイトを見くらべて、直す場所の一覧を作るところからお手伝いします。",
      }}
    >
      <GuideSection id="mismatch" en="Mismatch" title="食い違いやすいところ" wide intro={<p>自分では気づきにくいものほど、長く残っています。</p>}>
        <CompareTable
          caption="会社の情報で食い違いやすいところと、確かめる場所"
          head={["項目", "よくある食い違い", "確かめる場所"]}
          rows={[
            ["会社名・店名", "「株式会社」の有る無し、前の店名、英語の表記", "会社概要、Googleマップ、請求書や領収書"],
            ["住所", "移転前の住所、ビル名や部屋番号の抜け", "Googleマップ、地図のサイト、昔のブログ"],
            ["電話番号", "使わなくなった番号、広告用の番号", "SNSのプロフィール、ポータルサイト"],
            ["営業時間・休み", "年末年始の休み、コロナ禍のころの短縮営業", "Googleマップ、予約サイト、店の貼り紙"],
            ["仕事の内容", "やめたサービスが残っている、始めたことが載っていない", "ホームページのサービス一覧、求人サイト"],
            ["対応する地域", "「都内全域」と書いてあるが、実際は区内だけ", "ホームページ、Googleマップの対応地域"],
          ]}
        />
      </GuideSection>

      <GuideSection id="order" en="Order" title="直す順番" tone="gray" intro={<p>もとになるページを先に決めてから、ほかの場所を合わせます。</p>}>
        <StepList
          steps={[
            { title: "会社概要のページを、正しい見本にする", body: "会社名・住所・営業時間・仕事の内容を、いまの正しい内容に直します。ここが、すべての基準になります。" },
            { title: "Googleビジネスプロフィールを合わせる", body: "お客様がいちばん見る場所です。祝日や年末年始の営業時間も入れます。" },
            { title: "SNSのプロフィールを合わせる", body: "Instagram・X・Facebook・LINEのプロフィール欄を直し、ホームページへのリンクを付けます。" },
            { title: "ほかの会社のサイトに、修正を頼む", body: "地図・業界の名簿・求人・予約サイト。会社名で検索して、出てきた順に確かめます。" },
            { title: "自社の古いページを片づける", body: "移転前の案内や、終わったサービスのページは、直すか、新しいページへ転送します。" },
          ]}
        />
      </GuideSection>

      <GuideSection
        id="about-page"
        en="About Page"
        title="会社概要のページに書くこと"
        intro={<p>画像ではなく、文字で書きます。書いていないことは、AIにもお客様にも伝わりません。</p>}
      >
        <FactRows
          rows={[
            { label: "会社の基本", value: "正式な会社名、代表者、住所、設立の年、営業時間、問い合わせの方法" },
            { label: "何をしているか", value: "仕事の内容を、お客様の言葉で。「住環境ソリューション」ではなく「畳・襖・障子の張り替え」" },
            { label: "どこで、だれに", value: "対応する地域と、個人・会社のどちらの仕事を受けるか" },
            { label: "資格と許可", value: "許可の番号や、持っている資格。公的な名簿で確かめられるものを書く" },
            { label: "ほかの公式の場所", value: "Googleマップ、SNSなど、自社で運営しているページへのリンク" },
          ]}
        />
      </GuideSection>

      <GuideSection
        id="schema"
        en="Organization"
        title="会社の構造化データ（Organization）"
        tone="gray"
        intro={
          <>
            <p>画面に書いた会社情報を、検索に正しく伝えるための書き方です。Googleは、組織を見分けたり、ロゴを表示したりするのに使うと説明しています。</p>
            <p>
              必ず要る項目はなく、当てはまるものだけを書きます。お店なら、LocalBusinessの種類を使います（
              <Link href="/seo/structured-data" className={link}>
                構造化データの種類
              </Link>
              ）。
            </p>
          </>
        }
      >
        <CodeSample
          title="会社概要のページに入れる例"
          code={`<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "株式会社◯◯",
  "url": "https://www.example.com/",
  "logo": "https://www.example.com/logo.png",
  "address": {
    "@type": "PostalAddress",
    "postalCode": "125-0000",
    "addressRegion": "東京都",
    "addressLocality": "葛飾区",
    "streetAddress": "◯◯1-2-3",
    "addressCountry": "JP"
  },
  "sameAs": [
    "https://www.instagram.com/◯◯",
    "https://x.com/◯◯"
  ]
}
</script>`}
        />
      </GuideSection>

      <GuideSection id="panel" en="Knowledge Panel" title="ナレッジパネルについて知っておくこと">
        <FactRows
          rows={[
            { label: "作られ方", value: "ウェブ上のさまざまな情報から、自動で作られる", note: "有名な会社や人物が対象になりやすく、出ないこと自体は問題ではありません（当社の考え）。" },
            { label: "直し方", value: "対象の本人・代表者として認証を受けると、変更を提案できる" },
            { label: "間違いを見つけたら", value: "代表者でなくても、パネルの下の「フィードバック」から報告できる" },
            { label: "お店・出張の会社", value: "Googleビジネスプロフィールで、自分で登録して直す" },
          ]}
        />
      </GuideSection>
    </AiPage>
  );
}
