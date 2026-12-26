import { COMPANY, COMPANY_ADDRESS_WITH_POSTAL, COMPANY_MAP_QUERY } from "@/lib/company";
import { CONTACT_HOURS, CONTACT_REPLY_TIME } from "@/lib/contact";
import type { BusinessGuide } from "@/lib/data/industryGuides/types";
import { WEBSITE_PROGRAMS } from "@/lib/data/websitePrograms";
import { H } from "@/lib/data/meoGuides/common";
import { AREA_CHECKED_AT } from "./common";

/** 補助のある区・市（くわしいページのある所だけ。並びは事務所から近い順） */
const has = (area: string) => WEBSITE_PROGRAMS.some((p) => p.area === area);
const TOWNS: { area: string; href: string; body: string }[] = [
  { area: "葛飾区", href: "/area/katsushika/web-design-subsidy", body: "2分の1・5万円まで。外国語にも対応すると8万円まで" },
  { area: "足立区", href: "/area/adachi", body: "2分の1・20万円まで。先に区のアドバイザーへの相談が要る" },
  { area: "江戸川区", href: "/area/edogawa", body: "2分の1・10万円まで。作って支払ったあとに申請する" },
  { area: "墨田区", href: "/area/sumida", body: "お店の改善の補助と、国・都の制度の使い分け" },
  { area: "荒川区", href: "/area/arakawa", body: "2分の1・20万円まで。申請はメール" },
  { area: "江東区", href: "/area/koto", body: "はじめて作るときだけ。2分の1・10万円まで" },
  { area: "台東区", href: "/area/taito", body: "産業振興事業団の販路開拓支援。2分の1・30万円まで" },
  { area: "北区", href: "/area/kita", body: "制作だけの補助は無い。代わりに使える制度" },
  { area: "豊島区", href: "/area/toshima", body: "続けている会社と、創業5年未満の会社の2つのコース" },
];

/**
 * 対応エリアと打ち合わせのしかた（/area）。事務所・訪問・オンラインの案内と、区や市ごとのページへの入口。
 * 訪問の範囲・日数・費用の扱いは、会社が公開している内容だけを書く。交通費は、葛飾区の外では「見積書に書く」とだけ伝える。
 */
export const areaHubGuide: BusinessGuide = {
  path: "/area",
  label: "対応エリア",
  rule: "首都圏は訪問、そのほかの地域はオンライン",
  en: "Service Area",
  title: "対応エリア｜東京・神奈川・埼玉・千葉は訪問、全国はオンライン",
  description:
    "葛飾区亀有の事務所から、東京・神奈川・埼玉・千葉へ伺います（予約制）。そのほかの地域は、ZoomかGoogle Meetで進めます。仕事ごとの進め方、事務所の場所、区や市のホームページ補助金の一覧もまとめました。",
  keywords: ["サイプレス 対応エリア", "葛飾区 ホームページ制作 訪問", "ホームページ制作 オンライン 打ち合わせ", "MEO対策 オンライン", "東京 ホームページ 補助金 区"],
  h1: "対応エリアと、打ち合わせのしかた",
  lead: "事務所は、葛飾区亀有にあります。東京・神奈川・埼玉・千葉へは伺い、そのほかの地域はオンラインで進めます。どちらでも、ご相談とお見積もりは無料です。",
  image: "b-area-japan",
  imageAlt: "日本地図の上に並ぶ、地図のピンの立体イラスト",
  points: [
    "訪問は、東京都・神奈川県・埼玉県・千葉県です（予約制）。葛飾区内は、交通費を基本的にいただいていません。",
    "そのほかの地域は、ZoomかGoogle Meetで、1回30〜60分ほど。写真や資料は、画面で見ながら進めます。",
    `フォームからのご相談には、${CONTACT_REPLY_TIME}にお返事します。`,
    "ホームページの補助金は、区や市ごとに違います。会社のある所の制度から確かめます。[一覧](#subsidy)",
  ],
  sections: [
    {
      id: "how",
      en: "Visit or Online",
      title: "訪問・オンライン・来所の選び方",
      wide: true,
      blocks: [
        {
          kind: "table",
          caption: "訪問・オンライン・来所の選び方",
          head: ["方法", "できる地域", "向いている場合", "用意するもの"],
          rows: [
            ["訪問", "東京都・神奈川県・埼玉県・千葉県（予約制）", "店や現場を見て、写真の撮り方、入口や看板の見え方を決めたいとき", "お店の場所と、伺ってよい時間"],
            ["オンライン", "全国", "いまのサイトや地図の登録を、画面でいっしょに見たいとき。早く相談したいとき", "パソコンかスマートフォン。参加するためのアドレスは、こちらからお送りします"],
            ["来所", "葛飾区亀有の事務所（予約制）", "資料やパンフレットを広げて話したいとき", "いまのパンフレット、名刺、サイトの契約の書類"],
          ],
        },
        { kind: "text", paras: ["多摩地域など、事務所から遠い所へ伺うときは、日程を先にご相談ください。葛飾区の外への交通費は、見積書に書いてお伝えします。"] },
      ],
    },
    {
      id: "work",
      en: "By Service",
      title: "離れた場所からでも、できること",
      wide: true,
      blocks: [
        {
          kind: "table",
          caption: "仕事ごとの、離れた場所での進め方",
          head: ["仕事", "オンラインで進めること", "お店・会社でしていただくこと"],
          rows: [
            ["[ホームページ制作](/web-design)", "内容の聞き取り、文章とデザインの確認、公開の手続き", "写真を撮る（首都圏は、撮影の手配もできる）"],
            ["[Googleマップ（MEO）](/services/meo)", "登録の見直し、説明文と投稿の下書き、口コミの返信の文面", "オーナー確認の動画を撮る、店内の写真を撮る"],
            ["[検索（SEO）](/seo)と[AIの検索（AIO）](/services/aio)", "いまの見え方の調査、ページの直し、毎月の確認", "お客様によく聞かれることを教える"],
            ["[SNS](/sns)", "投稿の計画、文章と画像の用意、予約投稿", "商品や作業の様子を、スマートフォンで撮る"],
            ["[AIの活用](/ai)", "仕事の手順の聞き取り、道具の設定、使い方の説明", "いま手で行っている作業を書き出す"],
          ],
        },
        {
          kind: "text",
          paras: [
            "Googleの地図の順番は、探している言葉との関連性、お客様との距離、知名度で決まります。お手伝いする会社の場所は、関係しません。遠い地域のお店も、同じ手順で進められます。",
          ],
        },
      ],
    },
    {
      id: "office",
      en: "Office",
      title: "事務所の場所",
      blocks: [
        {
          kind: "facts",
          rows: [
            { label: "住所", value: COMPANY_ADDRESS_WITH_POSTAL, note: `[Googleマップで開く](https://www.google.com/maps/search/?api=1&query=${COMPANY_MAP_QUERY})` },
            { label: "最寄りの駅", value: COMPANY.nearestStation },
            { label: "受付の時間", value: CONTACT_HOURS.replace(" – ", "〜"), note: "おいでになるときは、先にご予約ください。" },
            { label: "会社について", value: "[会社概要](/company/profile)と、[自社で運営しているサイトの事例](/cases)をご覧いただけます。" },
          ],
        },
      ],
    },
    {
      id: "subsidy",
      en: "Subsidies",
      title: "区や市ごとの、ホームページの補助金",
      intro: ["会社やお店のある区や市で、使える制度が違います。金額だけでなく、申請の順番も違うので、契約の前に確かめてください。", "東京23区は、[区を選ぶと使える補助が出るページ](/area/tokyo)で、まとめて調べられます。"],
      blocks: [
        {
          kind: "links",
          links: [
            { href: "/area/tokyo", title: "東京23区の一覧", body: "いま申し込める区、終わった区、見つからなかった区" },
            ...TOWNS.filter((t) => has(t.area) || t.area === "北区").map((t) => ({ href: t.href, title: t.area, body: t.body })),
            { href: "/area/chiba", title: "松戸市・柏市", body: "松戸市は3分の2・25万円まで。柏市は創業する人向け" },
            { href: "/area/saitama", title: "三郷市・越谷市・川口市・草加市", body: "ホームページに使える制度と、使うときの条件" },
          ],
        },
      ],
    },
  ],
  faqHeading: "対応エリアについての、よくある質問",
  faq: [
    {
      q: "地方の会社でも頼めますか？",
      a: "頼めます。打ち合わせはZoomかGoogle Meetで行い、書類と下書きはメールなどでお送りします。写真は、お店で撮っていただくものの一覧と、撮り方のメモをお渡しします。",
    },
    {
      q: "事務所へ行って相談できますか？",
      a: "できます。葛飾区亀有の事務所で、最寄りはJR常磐線の亀有駅です。留守のことがあるので、お問い合わせフォームで先にご予約ください。",
    },
    {
      q: "店がいくつもあり、県をまたいでいます。まとめて頼めますか？",
      a: "まとめてお受けします。どの店にも共通する内容と、店ごとに違う内容（住所、営業時間、写真など）を分けて整理します。補助金は、店の場所ではなく、会社の本店や主な事業所のある所の制度を使うのが基本です。",
    },
    {
      q: "オンラインの相談には、何が要りますか？",
      a: "パソコンかスマートフォンがあれば参加できます。主にZoomを使い、Google Meetも選べます。日時が決まったら、参加するためのアドレスをお送りします。",
    },
    {
      q: "相談だけで終わっても、費用はかかりませんか？",
      a: "かかりません。ご相談とお見積もりは無料です。自分で直せる所は、やり方をお伝えします。",
    },
  ],
  sources: [H.rank],
  sourceNote: "補助金の金額・期限と出典は、区や市ごとのページに書いています。",
  checkedAt: AREA_CHECKED_AT,
  related: [
    { href: "/area/katsushika", label: "葛飾区の集客の相談先", desc: "駅ごとの店の数と、先にすること" },
    { href: "/area/katsushika/web-design", label: "葛飾区のホームページ制作", desc: "3つの大きさと、費用の決まり方" },
    { href: "/area/katsushika/start-business", label: "葛飾区で創業する人の手引き", desc: "創業塾・融資・届出" },
    { href: "/services", label: "サービス一覧", desc: "MEO・SEO・ホームページ・SNS・AI" },
    { href: "/cases", label: "支援の事例", desc: "自社で運営するサイトと、お客様のサイト" },
    { href: "/company/profile", label: "会社概要", desc: "所在地と、5つの事業" },
  ],
  cta: {
    heading: "お近くでも、離れていても、相談できます",
    body: "会社やお店の場所と、相談したいことを教えてください。訪問とオンラインのどちらがよいかも、あわせてお返事します。",
    note: "ご相談とお見積もりは無料です。",
  },
};
