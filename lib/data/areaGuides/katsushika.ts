import type { BusinessGuide } from "@/lib/data/industryGuides/types";
import { HP_SUBSIDY, SOURCES, WARD_DESK, jaDate, startupSchoolStatus } from "@/lib/data/katsushikaPrograms";
import { POPULATION, REGISTERED, STATS_CHECKED_AT, STATS_SOURCES, TRADES, WORKPLACES } from "@/lib/data/katsushikaStats";
import { H } from "@/lib/data/meoGuides/common";
import { man } from "@/lib/data/subsidyMath";

const n = (v: number) => v.toLocaleString("ja-JP");
/** 働く人が9人までの事業所の割合（「約8割」） */
const smallShare = Math.round(((WORKPLACES.upTo4 + WORKPLACES.from5to9) / WORKPLACES.total) * 10);

/**
 * 葛飾区の集客の相談先（/area/katsushika）。
 * 「葛飾区 MEO対策」「葛飾区 SEO対策」「葛飾区 集客」を受け持つ。ホームページ制作は /area/katsushika/web-design、補助は /web-design-subsidy。
 * 店の数・人口は lib/data/katsushikaStats.ts、区の制度は lib/data/katsushikaPrograms.ts から出す。
 * 「穴場」「競合が少ない」「○か月で上がる」のような、数えられないことは書かない。
 */
export function katsushikaGuide(today: string): BusinessGuide {
  const school = startupSchoolStatus(today);
  return {
    path: "/area/katsushika",
    label: "葛飾区",
    rule: "駅の周りの店の数を知って、何が違う店かを伝える",
    en: "Katsushika City",
    title: "葛飾区のMEO対策・SEO対策・集客の相談｜駅ごとの店の数と、区の補助",
    description:
      "葛飾区亀有の会社です。区の統計をもとに、亀有・新小岩・立石・金町など、駅の周りごとの飲食店や美容室の数をまとめました。Googleマップ・検索・ホームページで先にすることと、区の補助・相談の窓口も分かります。",
    keywords: ["葛飾区 MEO対策", "葛飾区 SEO対策", "葛飾区 集客", "葛飾区 Web集客", "亀有 集客", "新小岩 集客", "金町 集客", "葛飾区 Googleマップ 登録"],
    h1: "葛飾区の会社・お店の、集客の相談先",
    lead: "サイプレスの事務所は、葛飾区亀有にあります。区の統計で、駅の周りごとの店の数を調べました。Googleマップ・検索・ホームページのどこから手をつけるかを、場所と業種に分けてまとめています。",
    image: "b-area-suburb",
    imageAlt: "住宅と商店が並ぶ街並みと、地図のピンの立体イラスト",
    points: [
      `区内の会社とお店は${n(WORKPLACES.total)}。約${smallShare}割が、働く人が9人までの小さな所です（2021年6月）。`,
      "駅の周りの飲食の店は、亀有駅が197店でいちばん多く、新小岩駅の178店、立石駅の150店、金町駅の145店と続きます。",
      "ホームページを作る費用の補助、デジタル化の補助、IT相談を、区が用意しています。[くわしく](#support)",
      "ご相談とお見積もりは無料です。区内への訪問は、交通費を基本的にいただいていません。",
    ],
    sections: [
      {
        id: "industry",
        en: "By Trade",
        title: "業種ごとの数と、見つけてもらうための手引き",
        wide: true,
        intro: ["同じ業種の店が何軒あるかで、伝え方は変わります。数の多い業種ほど、「何の店か」だけでは選べません。右の手引きに、業種ごとのきまりと直す順番をまとめています。"],
        blocks: [
          {
            kind: "table",
            caption: "葛飾区の業種ごとの事業所の数（2021年6月1日）",
            head: ["業種", "区内の数", "手引き"],
            rows: [
              [
                "飲食店",
                `${n(TRADES.restaurants)}（専門の料理店 ${TRADES.specialty}・酒場 ${TRADES.pubs}・バーなど ${TRADES.bars}・そばとうどん ${TRADES.noodles}・喫茶店 ${TRADES.cafes}）`,
                "[飲食店の集客](/industries/restaurant)、[飲食店のGoogleマップ](/meo/restaurant-meo)",
              ],
              [
                "美容室・理容室",
                `美容 ${TRADES.hairSalons}・理容 ${TRADES.barbers}（保健所に届け出のある施設は、2026年3月末で美容所 ${REGISTERED.beauty}・理容所 ${REGISTERED.barber}）`,
                "[美容室・理容室の集客](/industries/beauty)、[美容室のGoogleマップ](/meo/beauty-salon-meo)",
              ],
              ["医院・歯科医院", `医院 ${TRADES.clinics}・歯科 ${TRADES.dentists}`, "[クリニックの集客](/industries/clinic)、[クリニックのGoogleマップ](/meo/clinic-meo)"],
              ["接骨院・鍼灸院・マッサージなど", `${TRADES.therapists}`, "[整骨院・整体院の集客](/industries/osteopathic)"],
              ["塾・習い事の教室", `学習塾 ${TRADES.cramSchools}・教室など ${TRADES.lessons}`, "[塾・教室の集客](/industries/school)"],
              [
                "建設・リフォーム・設備の工事",
                `${n(TRADES.construction)}（設備 ${TRADES.facilities}・内装 ${TRADES.interiors}・リフォーム ${TRADES.reforms}・塗装 ${TRADES.painters}）`,
                "[工務店・建設会社の集客](/industries/construction)、[リフォーム会社の集客](/industries/renovation)、[水まわり・設備の集客](/industries/plumbing)",
              ],
              ["不動産の仲介など", `${TRADES.estateAgents}`, "[不動産会社の集客](/industries/real-estate)"],
              ["税理士・会計士の事務所", `${TRADES.accountants}`, "[士業の集客](/industries/professional-service)"],
              [
                "製造業",
                `${n(TRADES.manufacturing)}（金属製品 ${TRADES.metal}・プラスチック製品 ${TRADES.plastic}・ゴム製品 ${TRADES.rubber}・革製品 ${TRADES.leather}）`,
                "[会社のサイトの作り方](/web-design/corporate-site)",
              ],
            ],
          },
        ],
      },
      {
        id: "start",
        en: "Where to Start",
        title: "場所と仕事で変わる、先にすること",
        wide: true,
        blocks: [
          {
            kind: "table",
            caption: "場所と仕事の種類ごとの、先にすること",
            head: ["こんな店・会社", "先にすること", "手順"],
            rows: [
              [
                "店の多い駅の周りで、来店を待つ店",
                "Googleマップの登録で、いちばん近い業種を選び、写真・メニュー・営業時間をそろえる。そのうえで、隣の店と何が違うかを、写真と説明文で1つにしぼる",
                "[順位の決まり方](/meo/ranking)、[写真](/meo/photo-posting)",
              ],
              [
                "駅から離れた店、路地や2階の店",
                "着けることを先に伝える。最寄りの出口、目印、入口の写真、自転車や車を止める所を、地図の登録とホームページの両方に書く",
                "[登録とオーナー確認](/meo/google-business-profile)",
              ],
              [
                "お客様の家や現場へ行く仕事",
                "来店の場所が無いときは、住所を出さずに、行ける地域を登録する。工事や作業の種類ごとに、内容と事例のページを用意する",
                "[住所と地域の書き方](/meo/nap)",
              ],
              [
                "取引先に調べられる会社・工場",
                "会社の名前で調べた人に、作れるもの、設備、数や大きさの目安、連絡先が1ページで分かるようにする",
                "[会社のサイトの作り方](/web-design/corporate-site)",
              ],
              ["これから開く店", "開業の届出と許可の順番に合わせて、登録とホームページの準備を始める", "[開業するときの集客の準備](/area/katsushika/startup-web-marketing)"],
            ],
          },
          {
            kind: "facts",
            rows: [
              {
                label: "昼と夜の人口",
                value: `夜の人口は約${(POPULATION.night / 10_000).toFixed(1)}万人、昼は約${(POPULATION.day / 10_000).toFixed(1)}万人です（2020年の国勢調査）。`,
                note: `仕事や学校で区の外へ出る人が、約${Math.round(POPULATION.leave / 10_000)}万人います。平日の夜と土日に開いているか、予約をどう受けるかを、地図の登録とホームページに書いておくと、昼に区の外にいる人にも届きます。`,
              },
              {
                label: "地名だけのページ",
                value: "「亀有の○○」「金町の○○」と、地名だけを替えた同じ文のページは作りません。",
                note: "Googleは、地域ごとの似たページを並べて、1つのページへ送るやり方を、スパムの例に挙げています。自社の葛飾畳店でも、約2,600あった似たページを、約130にまとめ直しました。[その事例](/cases/katsushika-tatami)",
              },
            ],
          },
        ],
      },
      {
        id: "support",
        en: "City Support",
        title: "葛飾区の会社が使える、区の補助と相談",
        wide: true,
        blocks: [
          {
            kind: "table",
            caption: "葛飾区の会社とお店が使える、区の補助と相談",
            head: ["制度", "使えること", "期限・日時", "くわしく"],
            rows: [
              [
                "ホームページ作成費補助",
                `新しく作る費用・全面的に作り直す費用の2分の1。日本語だけのサイトで${man(HP_SUBSIDY.caps.japanese)}、外国語にも対応すると${man(HP_SUBSIDY.caps.multilingual)}まで`,
                `${jaDate(HP_SUBSIDY.applyBy)}必着。作り始める前に申請する`,
                "[金額の計算と手順](/area/katsushika/web-design-subsidy)",
              ],
              [
                "デジタル化支援事業費補助金",
                "在庫・勤怠の管理などのソフトや、店のキャッシュレスの機器の費用の2分の1・50万円まで。ホームページの費用は対象外",
                `${jaDate(HP_SUBSIDY.applyBy)}必着。先に区のIT相談を受ける`,
                `[区の案内](${SOURCES.digital.href})`,
              ],
              [
                "IT相談",
                "ホームページの作成と更新、ネットショップ、キャッシュレス、業務の効率化の相談。事業所への訪問や、オンラインも選べる",
                "水曜日の9時30分〜17時に、1時間ほど。予約が要る",
                `[区の案内](${SOURCES.itConsult.href})`,
              ],
              ["創業塾", "これから創業する人、創業して間もない人の講座。すべて受けると、融資や補助で使える証明を受けられる", `${school.label}`, "[葛飾区で創業する人の手引き](/area/katsushika/start-business)"],
            ],
          },
          {
            kind: "text",
            paras: [
              `窓口は、どれも${WARD_DESK.name}（${WARD_DESK.address}・電話 ${WARD_DESK.tel}）です。ホームページの補助は、作り始めてからでは申請できません。使うつもりがあれば、制作会社を決める前に、期限と順番を確かめてください。`,
            ],
          },
        ],
      },
      {
        id: "visit",
        en: "Visit & Online",
        title: "訪問・来所・オンラインの相談",
        blocks: [
          {
            kind: "facts",
            rows: [
              { label: "訪問", value: "区内なら、どこへでも伺います（予約制）。", note: "店や現場を見ながら、写真の撮り方や、書いておくとよいことを決められます。" },
              { label: "事務所", value: "葛飾区亀有3-16-14-201。最寄りは、JR常磐線の亀有駅です。", note: "おいでになるときは、先にご予約ください。" },
              { label: "オンライン", value: "ZoomかGoogle Meetで、30〜60分ほど。", note: "いまの見え方を、画面でいっしょに確かめます。" },
              { label: "費用", value: "ご相談とお見積もりは無料です。フォームからのご相談には、2営業日以内にお返事します。" },
            ],
          },
        ],
      },
    ],
    faqHeading: "葛飾区での相談についての、よくある質問",
    faq: [
      {
        q: "葛飾区の会社に頼むと、葛飾区の検索で上に出やすくなりますか？",
        a: "なりません。Googleは、地図の順番を、探している言葉との関連性、お客様との距離、知名度で決めると説明しています。どの会社に頼んだかは、出てきません。近い会社に頼むよい所は、店や現場を見て写真と文章を決められることと、打ち合わせのしやすさです。",
      },
      {
        q: "Googleマップの登録（MEO）だけを頼めますか？",
        a: "頼めます。登録の見直し、写真、口コミの案内と返信の文面、投稿、毎月の数字の見方から、必要な所だけを選べます。登録のオーナーは、お店のままです。",
      },
      {
        q: "区のホームページの補助は、Googleマップの登録や広告にも使えますか？",
        a: "区の案内で対象になっているのは、ホームページを新しく作る費用、全面的に作り直す費用と、同時に作るネットショップ・PR動画です。公開したあとの管理や更新の費用は対象外です。迷う費用があるときは、申請の前に区の窓口（電話 03-3838-5556）で確かめてください。",
      },
      {
        q: "費用はいくらですか？",
        a: "仕事の中身で変わるため、ご相談のあとに、内訳を分けた見積書をお出しします。ご相談とお見積もりは無料です。自分で直せる所は、頼まずに済むように、やり方をお伝えします。",
      },
      {
        q: "足立区・江戸川区・松戸市の会社でも頼めますか？",
        a: "頼めます。東京都・神奈川県・埼玉県・千葉県へは、予約制で伺います。ホームページの補助は区や市ごとに違うので、会社やお店のある所の制度を、先に確かめてください。",
      },
      {
        q: "統計の店の数は、いまの数と同じですか？",
        a: "同じではありません。業種と駅の周りの数は、2021年6月1日の経済センサスの結果です。そのあとに開いた店・閉じた店は入っていません。立石駅の北側は、再開発で大きく変わっています。次の調査の結果が出たら、入れ替えます。",
      },
    ],
    sources: [STATS_SOURCES.book, STATS_SOURCES.census, STATS_SOURCES.tateishi, SOURCES.hpSubsidy, SOURCES.digital, SOURCES.itConsult, SOURCES.startupSchool, H.rank, H.spam],
    sourceNote: "店の数・人口は、調査した日の数です。区の制度は年度の途中でも変わることがあるので、申し込む前に、最新の案内をご覧ください。",
    checkedAt: STATS_CHECKED_AT,
    related: [
      { href: "/area/katsushika/web-design", label: "葛飾区のホームページ制作", desc: "3つの大きさと、費用の決まり方" },
      { href: "/area/katsushika/web-design-subsidy", label: "葛飾区のホームページ作成費補助", desc: "金額の計算と、申請の順番" },
      { href: "/area/katsushika/start-business", label: "葛飾区で創業する人の手引き", desc: "創業塾・融資・届出" },
      { href: "/services/meo", label: "MEO対策の代行・相談", desc: "お手伝いの内容と、費用の決まり方" },
      { href: "/meo/meo-audit", label: "Googleマップの20問の診断", desc: "いまの登録で足りない所が分かる" },
      { href: "/area/tokyo", label: "東京23区のホームページ補助金", desc: "区を選ぶと、使える補助が出ます" },
    ],
    cta: {
      heading: "葛飾区での集客の相談",
      body: "店や会社の名前と、最寄りの駅を教えてください。いまの見え方を確かめて、先に直す所と順番をお返しします。",
      note: "ご相談とお見積もりは無料です。",
    },
  };
}
