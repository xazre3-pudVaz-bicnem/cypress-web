import type { BusinessGuide } from "@/lib/data/industryGuides/types";
import { GLOSSARY_CHECKED_AT } from "@/lib/data/glossary";
import { S, SERVICE_NOTE } from "./common";

/** 用語集（/glossary）。言葉の一覧は lib/data/glossary.ts。ページの区画は app/glossary/page.tsx で並べる */
export const glossaryGuide: BusinessGuide = {
  path: "/glossary",
  label: "用語集",
  rule: "分からない言葉は、「それで何が変わりますか」と聞く",
  en: "Glossary",
  title: "ホームページと集客の用語集｜見積書・打ち合わせで出る言葉",
  description:
    "見積書や打ち合わせで出てくる、ホームページ・検索・Googleマップ・AI・広告の言葉を、専門用語を使わずに説明します。意味だけでなく、その言葉が出たときに相手に聞くことも添えました。",
  keywords: ["ホームページ 用語集", "ホームページ制作 用語", "Web 用語 わかりやすく", "SEO 用語集", "見積書 ディレクション費 とは", "MEO 用語"],
  h1: "ホームページと集客の用語集",
  lead: "見積書や打ち合わせで、知らない言葉が続くと、「はい」と答えるしかなくなります。よく出てくる言葉を、2文までで説明しました。言葉の意味だけでなく、その言葉が出てきたときに、相手に聞くとよいことも書いています。",
  image: "b-guide",
  imageAlt: "開いた本と電球の立体イラスト",
  points: [
    "意味が分からないときは、「それで、お客様の何が変わりますか」と聞きます。",
    "見積書の言葉は、「何回分・何枚分・だれがするか」をそろえて比べます。",
    "点数や率は、「何の数字を、何で割ったものか」を聞きます。",
  ],
  sections: [],
  faq: [
    {
      q: "打ち合わせで、専門の言葉ばかり使われます。どうすればよいですか？",
      a: "「お客様に説明するつもりで、言いかえてください」とお願いしてみてください。言いかえられない提案は、相手も中身を決めきれていないことがあります。分からないまま契約しないことが、いちばん大事です。",
    },
    {
      q: "見積書の「一式」は、何が入っていますか？",
      a: "会社によって違います。「一式」と書かれた行ごとに、回数・枚数・だれが作業するかを書いてもらってください。ほかの会社と比べるときも、中身がそろっていないと、高いか安いかが分かりません。",
    },
    {
      q: "SEOとMEOと広告は、どれから始めるのがよいですか？",
      a: "近くのお客様が来るお店なら、無料で始められるGoogleマップが先です。来週にも問い合わせがほしいときは広告、時間をかけて減らない流れを作りたいときはSEOが向いています。どれも、行き先のホームページに料金と連絡先があることが前提です。",
    },
  ],
  sources: [S.howSearch, S.scReport, S.vitals, S.robots, S.sitemaps, S.coreUpdates, S.stealth, S.gaEngagement],
  sourceNote: SERVICE_NOTE,
  checkedAt: GLOSSARY_CHECKED_AT,
  faqHeading: "言葉が分からないときの、よくある質問",
  related: [
    { href: "/web-design", label: "ホームページの作り方", desc: "作る前に決めることと、見積もりの見方" },
    { href: "/seo", label: "SEOの始め方", desc: "自分で進める順番" },
    { href: "/meo", label: "MEO対策とは", desc: "Googleマップの順位の決まり方" },
    { href: "/faq", label: "よくある質問", desc: "お金・契約・情報の扱い" },
  ],
  cta: {
    heading: "その見積書、いっしょに読みます",
    body: "ほかの会社の見積書でも構いません。金額と会社の名前を消して送っていただければ、書いてある言葉の意味と、聞いておくとよいことを、2営業日以内にお返事します。",
  },
};
