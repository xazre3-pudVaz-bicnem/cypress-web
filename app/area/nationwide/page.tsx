import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageContactCTA from "@/components/shared/PageContactCTA";
import FaqSection from "@/components/shared/FaqSection";
import RelatedPages from "@/components/shared/RelatedPages";
import AreaServiceLinks from "@/components/shared/AreaServiceLinks";
import { Phrase } from "@/components/ui/Phrase";

export const metadata: Metadata = {
  title: "全国対応のSEO・AIO対策・Web制作｜株式会社サイプレス",
  description: "株式会社サイプレスはSEO対策・AIO対策・AI活用支援・Web制作を全国リモートで対応。Zoom・Google Meetでの初回相談から提案・施策実行・月次レポートまで完全オンライン対応。北海道から沖縄まで。",
  keywords: ["全国対応 SEO", "全国 MEO対策", "リモート Web制作", "オンライン SEO相談", "全国 ホームページ制作", "全国 AIO対策", "Zoom Web制作"],
  openGraph: {
    title: "全国対応｜SEO対策・AIO対策・Web制作はリモートで日本全国対応",
    description: "サイプレスのSEO・AIO・Web制作は全国完全リモート対応。Zoomで初回相談〜納品まで完結。北海道から沖縄まで対応。",
    images: [{ url: "/hero.jpg", width: 1200, height: 630 }],
    locale: "ja_JP",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "https://www.cypress-all.co.jp/area/nationwide" },
};

const faqItems = [
  {
    q: "全国どこからでも依頼できますか？",
    a: "はい。SEO対策・AIO対策・Web制作はZoom・Google Meet・メールで全国完全リモート対応しています。北海道・東北・関西・中部・九州・沖縄など、日本全国どこからでもご依頼いただけます。MEO対策は東京・首都圏が得意ですが、全国のご相談も受け付けています。",
  },
  {
    q: "リモートで打ち合わせに不安がありますが大丈夫ですか？",
    a: "はい。Zoom・Google Meetでのオンライン打ち合わせは画面共有・資料説明・ヒアリングと対面と変わらないコミュニケーションが可能です。議事録・提案書はメールで共有し、進捗はSlack・チャットで随時報告しますので、距離を感じさせないサポートをお約束します。",
  },
  {
    q: "全国対応のSEO対策の費用はどのように決まりますか？",
    a: "地域・業種・競合レベルと、コンサルティングのみか施策の実行まで含むかによって決まります。まずは無料相談でヒアリングのうえ、最適なプランと費用をご提案します。",
  },
  {
    q: "MEO対策は全国対応できますか？",
    a: "MEO対策（Googleビジネスプロフィールの最適化）自体はリモートで全国対応可能です。ただし、地域特性の深い把握という観点では東京・首都圏が最も得意としています。地方エリアのMEO対策についてもまずはご相談ください。",
  },
  {
    q: "AIO対策（AI検索対策）とは何ですか？全国対応していますか？",
    a: "AIO対策とはChatGPT・Gemini・Perplexityなどのアシスタント型AI検索で引用・推薦されるための対策です。E-E-A-T強化・構造化データ・FAQ設計・著者情報の整備などが主な施策です。地域に関わらず全国でリモート対応しています。",
  },
  {
    q: "ホームページ制作も全国対応していますか？",
    a: "はい。ホームページ・LP制作はZoom・メールで全国完全対応しています。ヒアリング・デザイン確認・修正・納品まですべてオンラインで完結します。Next.js+TypeScript構成の高速・SEO対応サイトを全国どこでも制作します。",
  },
  {
    q: "地方・郊外でも集客に成果が出ますか？",
    a: "はい。地方・郊外エリアは東京都心と比較してSEO・MEOの競合が少なく、正しい施策を実行すれば短期間での集客改善が期待できます。競合が少ないほど施策効果が出やすいため、地方エリアこそWeb集客のチャンスが大きいと言えます。",
  },
  {
    q: "複数都道府県にまたがる事業者にも対応できますか？",
    a: "はい。複数の都道府県にわたって店舗・拠点を持つ事業者の一括SEO・MEO管理に対応しています。統合的な集客戦略の設計から各拠点の施策実行まで一貫してサポートします。",
  },
  {
    q: "オンライン相談はどのように進めますか？",
    a: "まずはお問い合わせフォーム・メール・LINE公式アカウントでご連絡ください。日程調整後にZoom・Google Meetで30〜60分の無料初回相談を実施します。現状の課題・目標・予算をヒアリングし、最適な施策プランをご提案します。事前にURLや現状データを共有いただくとより具体的なご提案が可能です。",
  },
  {
    q: "地方（東京以外）でのMEO対策は効果がありますか？",
    a: "はい。むしろ地方・郊外エリアはMEO競合が少ないため、東京都心より効果が出やすいケースが多いです。「〇〇市 〇〇」のGoogleマップ検索で上位を取ることで、来店・問い合わせへの直接的なつながりが生まれます。地方のMEO対策は今が参入の大きなチャンスです。",
  },
  {
    q: "遠距離でのプロジェクト進行はスムーズにできますか？",
    a: "はい。Zoom定例ミーティング・プロジェクト管理ツール（Notion等）・メール・LINE公式アカウントを組み合わせた体制で、全国どこからでもスムーズな進行が可能です。週次または月次での定期報告で常に現状と次のアクションを共有します。コミュニケーション頻度・方法はご要望に合わせて柔軟に調整します。",
  },
  {
    q: "全国チェーン店・フランチャイズの一括MEO対応はできますか？",
    a: "はい。複数拠点のGBP一括管理・統一した情報設計・エリア別キーワード戦略の設計に対応しています。各拠点の個別最適化と全体ブランドの統一性を両立した戦略を提供します。詳細はご相談ください。",
  },
  {
    q: "首都圏以外でのSEO対策の競合状況はどうですか？",
    a: "地域・業種によりますが、地方都市・郊外エリアはSEO競合が東京都心より少ない傾向があります。特に「〇〇市 〇〇（業種）」のローカルキーワードは競合が薄く、比較的少ない施策費用で上位表示が狙えるケースが多いです。まずは競合調査のうえ現実的な期待値をご説明します。",
  },
  {
    q: "SNS運用・広告運用の全国対応も可能ですか？",
    a: "Instagram・X（Twitter）・LINE公式アカウントの運用支援はリモートで全国対応しています。Google広告・Meta広告の運用サポートについてもご相談いただけます。ただし、広告運用は別途お見積もりとなります。",
  },
  {
    q: "全国対応のホームページ制作の納期はどのくらいですか？",
    a: "サイト規模・ページ数・コンテンツ量によりますが、5〜10ページ程度のコーポレートサイトであれば4〜8週間を目安としています。急ぎの案件はご相談ください。オンラインで進行するためヒアリング・確認のスピード感はご要望に合わせて調整します。",
  },
  {
    q: "全国対応の支払い方法を教えてください。",
    a: "銀行振込に対応しています。月額サービスは月初または月末の請求となります。制作案件は着手金・中間金・納品時の分割払いが基本です。詳細は契約時にご説明します。",
  },
  {
    q: "初回相談から契約までの流れを教えてください。",
    a: "お問い合わせ→日程調整→Zoom無料初回相談（30〜60分）→ご提案・お見積もり（1〜3営業日以内）→ご確認・修正対応→ご契約→施策開始、という流れになります。初回相談から契約まで最短1〜2週間で進めることも可能です。",
  },
  {
    q: "サイプレスはどこに拠点がありますか？",
    a: "東京都葛飾区亀有3-16-14-201に拠点を置くWeb集客専門会社です。葛飾区・足立区・江戸川区・墨田区・草加市・越谷市などには対面相談にも対応しています。それ以外の全国エリアは完全リモートで対応します。",
  },
  {
    q: "全国対応の場合のオンライン打合せの具体的な流れは？",
    a: "お問い合わせ後に担当者より日程調整のご連絡をします。Zoom（またはGoogle Meet）で初回相談（30〜60分）を実施し、課題のヒアリングと大まかな方向性をご提案します。その後、現状分析レポートをもとに具体的な施策プランと費用をオンラインでご説明します。ご契約後はZoom定例・プロジェクト管理ツールで進捗を共有しながら施策を進め、毎月末に月次レポートをZoomまたはメールでご報告します。",
  },
  {
    q: "地方でのSEO・MEO競合状況は都市部と比べてどうですか？",
    a: "地方都市・郊外エリアは東京都心と比較してSEO・MEO競合が大幅に少ない状態です。東京23区内では数十〜数百社が競合するキーワードでも、地方の市区町村レベルでは競合が5〜10社以下というケースが多く、正しい施策を実行するだけで上位表示を達成できる可能性が高いです。月次費用が同じであれば、地方エリアのほうが費用対効果が大きくなりやすいです。",
  },
  {
    q: "沖縄・北海道など遠方も対応できますか？",
    a: "はい。SEO対策・AIO対策・ホームページ制作はすべてリモートで完結するため、沖縄・北海道・離島など日本全国どこからでもご依頼いただけます。時差もないため通常のZoom打合せで進行できます。実際に遠方のお客様とのプロジェクト進行もオンラインで滞りなく完結しています。",
  },
  {
    q: "複数拠点・チェーン店の全国一括支援は可能ですか？",
    a: "はい。複数の都道府県にまたがる店舗・フランチャイズチェーン・企業グループの一括SEO・MEO管理に対応しています。各拠点ごとのGBP最適化・エリア別キーワード設計・統一されたブランドコンセプトのもとでの施策展開を提供します。拠点数・エリアに応じたご提案をしますのでまずはご相談ください。",
  },
  {
    q: "外国語（英語・中国語）対応SEOの相談は可能ですか？",
    a: "はい。英語・中国語でのウェブサイト制作・GBP多言語設定・外国語キーワードSEO対応についてご相談いただけます。インバウンド需要が見込まれる観光地・宿泊施設・飲食店・小売店などで特に有効です。外国語対応のコンテンツ設計からSEO施策まで一括して対応します。",
  },
  {
    q: "全国対応で訪問（現地）サポートは受けられますか？",
    a: "基本的には全国完全リモートでの対応となります。東京都内・首都圏（葛飾区・足立区・江戸川区・墨田区・千葉・埼玉近郊）については訪問相談にも対応できます。その他エリアへの出張については案件規模・状況によってご相談に応じますので、まずはお問い合わせください。",
  },
  {
    q: "地方の中小企業が相談する場合、費用はどのように決まりますか？",
    a: "MEO・ローカルSEOは施策の範囲と競合状況、ホームページ制作は規模によって決まります。地方エリアは競合が少ないため、比較的少ない施策費用でも成果が出やすく、費用対効果を重視した施策設計が可能です。まずは無料相談でご予算と目標をお聞きし、現実的なプランを個別にお見積りします。",
  },
];

const relatedLinks = [
  { href: "/area", label: "対応エリア一覧", desc: "全対応エリアを見る" },
  { href: "/area/tokyo", label: "東京都", desc: "東京都の集客支援" },
  { href: "/area/saitama", label: "埼玉県", desc: "埼玉県の集客支援" },
  { href: "/area/kanagawa", label: "神奈川県", desc: "神奈川県の集客支援" },
  { href: "/area/chiba", label: "千葉県", desc: "千葉県の集客支援" },
  { href: "/area/katsushika", label: "葛飾区", desc: "葛飾区（拠点エリア）" },
  { href: "/meo", label: "MEO対策とは", desc: "順位の決まり方と、自分でできる始め方" },
  { href: "/services/meo", label: "MEO対策の代行・相談", desc: "お手伝いの内容と、費用の決まり方" },
  { href: "/services/seo", label: "SEO対策サービス", desc: "サービス内容・進め方" },
  { href: "/services/aio", label: "AIO対策サービス", desc: "AI検索対策サービス" },
  { href: "/services/web-design", label: "Web制作サービス", desc: "サービス詳細" },
  { href: "/seo", label: "SEO対策とは", desc: "SEO基礎知識" },
  { href: "/aio", label: "AIO対策とは", desc: "AI検索対策基礎知識" },
  { href: "/web-design/corporate-site", label: "コーポレートサイト制作", desc: "法人サイト制作" },
  { href: "/seo/local-seo", label: "ローカルSEOとは", desc: "地域名の検索で見つけてもらう" },
  { href: "/company", label: "会社情報", desc: "サイプレス会社概要" },
  { href: "/contact", label: "無料相談・お問い合わせ", desc: "まずはご相談ください" },
  { href: "/services", label: "サービス一覧", desc: "全サービスを見る" },
  { href: "/area/edogawa", label: "江戸川区", desc: "江戸川区の集客支援" },
  { href: "/area/adachi", label: "足立区", desc: "足立区の集客支援" },
  { href: "/industries/restaurant", label: "飲食店の集客", desc: "飲食業向け支援" },
  { href: "/industries/clinic", label: "クリニックの集客", desc: "医療・治療院向け支援" },
];

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "ホーム", item: "https://www.cypress-all.co.jp/" },
          { "@type": "ListItem", position: 2, name: "対応エリア", item: "https://www.cypress-all.co.jp/area" },
          { "@type": "ListItem", position: 3, name: "全国対応", item: "https://www.cypress-all.co.jp/area/nationwide" },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: faqItems.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main>
        {/* Hero */}
        <section data-page-hero style={{ background: "#f0f1f2", paddingTop: "128px", paddingBottom: "64px" }}>
          <div style={{ maxWidth: "72rem", margin: "0 auto", padding: "0 24px" }}>
            <nav style={{ fontSize: "12px", color: "#9CA3AF", marginBottom: "24px" }}>
              <Link href="/" style={{ color: "#6B7280" }}>ホーム</Link>
              <span style={{ margin: "0 8px" }}>/</span>
              <Link href="/area" style={{ color: "#6B7280" }}>対応エリア</Link>
              <span style={{ margin: "0 8px" }}>/</span>
              <span style={{ color: "#333333" }}>全国対応</span>
            </nav>
            <p style={{ fontFamily: "var(--font-display)", letterSpacing: "0.25em", color: "#9CA3AF", fontSize: "11px", marginBottom: "12px", textTransform: "uppercase" }}>Nationwide Remote</p>
            <h1 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(28px,4vw,48px)", color: "#333333", fontWeight: 700, lineHeight: 1.25, marginBottom: "24px" }}>
              <Phrase>全国対応｜SEO・AIO・Web制作</Phrase><br /><Phrase>リモートで日本全国をサポート</Phrase>
            </h1>
            <p style={{ fontSize: "16px", lineHeight: "1.9", color: "#374151", maxWidth: "640px", marginBottom: "16px" }}>
              株式会社サイプレスのSEO対策・AIO対策・AI活用支援・Web制作はオンラインで完全対応可能です。北海道から沖縄まで、日本全国どこからでもご依頼いただけます。
            </p>
            <p style={{ fontSize: "15px", lineHeight: "1.9", color: "#374151", maxWidth: "640px" }}>
              Zoom・Google Meetでの初回相談から提案・施策実行・月次レポートまで、すべてオンラインで完結します。地方エリアほど競合が少なくSEO・MEOの効果が出やすいため、全国どこからでも気軽にご相談ください。
            </p>
          </div>
        </section>

        {/* Image Band */}
        <section style={{ position: "relative", height: "360px", overflow: "hidden" }}>
          <Image
            src="/images/v2/b-area-japan.jpg"
            alt="日本列島と都市を結ぶ線の立体イラスト（全国対応のイメージ）"
            fill
            sizes="100vw"
            priority
            style={{ objectFit: "cover" }}
          />
          <div style={{ position: "absolute", inset: 0, background: "rgba(13,27,42,0.45)" }} />
        </section>

        {/* Section 1: 全国対応の強みと背景 */}
        <section style={{ background: "#ffffff", padding: "96px 0" }}>
          <div style={{ maxWidth: "72rem", margin: "0 auto", padding: "0 24px" }}>
            <p style={{ fontFamily: "var(--font-display)", letterSpacing: "0.25em", color: "#9CA3AF", fontSize: "11px", marginBottom: "12px", textTransform: "uppercase" }}>Remote Support</p>
            <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(22px,3vw,34px)", color: "#333333", fontWeight: 700, marginBottom: "48px" }}>
              <Phrase>全国対応のビジネス環境とWeb集客の機会</Phrase>
            </h2>
            <div style={{ maxWidth: "800px" }}>
              {[
                { n: "01", t: "地方・郊外ほどSEO・MEOの競合が少ない", b: "東京都心では激しいSEO・MEO競合が存在しますが、地方・郊外エリアはまだ競合が少ない状態です。正しい施策を実行するだけで、東京では難しいキーワードでも上位表示を短期間で達成できるケースが多くあります。地方こそWeb集客のチャンスが大きいエリアです。" },
                { n: "02", t: "リモートで質の高い施策が実現できる時代", b: "Zoom・Slack・プロジェクト管理ツールの普及により、オンラインでも対面と変わらない品質の打ち合わせ・施策実行・進捗報告が可能になっています。地理的な制約なく、全国どこのビジネスでも東京と同水準のWebマーケティング支援を受けられます。" },
                { n: "03", t: "SEO・AIO・Web制作はすべてリモートで完結", b: "SEO対策（コンサルティング・コンテンツ制作・内部最適化）・AIO対策（AI検索最適化）・ホームページ制作（デザイン・実装・納品）はすべてオンラインで完結します。現地訪問が不要なため、全国どこでも均一なサービス品質を提供できます。" },
                { n: "04", t: "AI検索（AIO）は地域問わず対応可能", b: "ChatGPT・Gemini・Perplexityなどのアシスタント型AI検索で引用されるためのAIO対策は、地域に関わらず全国どこでもリモートで対応可能です。AI検索対策は地方の中小企業にとっても新しい集客チャネルとして急速に重要性を増しています。" },
                { n: "05", t: "MEO対策は東京近郊が得意、全国もご相談可能", b: "MEO対策（Googleビジネスプロフィールの最適化）はリモートで全国対応できます。地域特性の深い理解という点では東京・首都圏（葛飾区・足立区・江戸川区・千葉・埼玉）が最も得意ですが、地方エリアについてもまずはご相談ください。" },
                { n: "06", t: "複数エリアの一括管理もリモートで対応", b: "全国に複数の店舗・拠点・フランチャイズを持つ事業者の一括SEO・MEO管理もリモートで対応しています。各拠点のGBP管理・統合的なSEO戦略の設計・月次レポートを一元的に提供します。" },
              ].map((item) => (
                <div key={item.n} style={{ display: "flex", gap: "24px", padding: "24px 0", borderTop: "1px solid #dde0e4" }}>
                  <span style={{ fontFamily: "var(--font-display)", color: "var(--v2-accent)", fontSize: "13px", minWidth: "32px", paddingTop: "2px" }}>{item.n}</span>
                  <div>
                    <p style={{ fontFamily: "var(--font-serif)", fontWeight: 600, fontSize: "16px", color: "#333333", marginBottom: "8px" }}>{item.t}</p>
                    <p style={{ fontSize: "14px", color: "#374151", lineHeight: "1.9" }}>{item.b}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 2: 全国対応サービスの特徴 */}
        <section style={{ background: "#f0f1f2", padding: "96px 0" }}>
          <div style={{ maxWidth: "72rem", margin: "0 auto", padding: "0 24px" }}>
            <p style={{ fontFamily: "var(--font-display)", letterSpacing: "0.25em", color: "#9CA3AF", fontSize: "11px", marginBottom: "12px", textTransform: "uppercase" }}>What We Offer</p>
            <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(22px,3vw,34px)", color: "#333333", fontWeight: 700, marginBottom: "16px" }}>
              <Phrase>全国対応で提供するSEO・AIO・Web制作の特徴</Phrase>
            </h2>
            <p style={{ fontSize: "15px", color: "#374151", lineHeight: "1.9", maxWidth: "680px", marginBottom: "48px" }}>
              地域を問わず、成果の出るWeb集客のために必要なすべての施策をリモートで提供します。地方エリアの地域特性を踏まえたキーワード設計・コンテンツ設計が得意です。
            </p>
            <div style={{ maxWidth: "800px" }}>
              {[
                { n: "01", t: "地方特化のキーワード設計", b: "「〇〇市 〇〇」「〇〇県 〇〇」などのローカルキーワードを徹底的に調査・分析します。競合が少ない地方エリアでは、適切なキーワード選定だけで大きな成果を生み出せます。Googleキーワードプランナー・競合分析ツールを活用した精度の高い設計を提供します。" },
                { n: "02", t: "AIO（AI検索）最適化で新しい集客を開拓", b: "ChatGPT・Gemini・Perplexityで「地域・業種のおすすめ」として引用されるためのE-E-A-T強化・FAQ設計・構造化データ実装を実施します。AI検索の台頭により、全国どの地域でも新しい集客チャネルとしてのAIO対策の重要性が急速に高まっています。" },
                { n: "03", t: "高速・SEO対応のホームページをリモートで制作", b: "Next.js+TypeScript構成の高速・SEO対応ウェブサイトを日本全国リモートで制作します。ヒアリング・デザイン確認・修正・納品まですべてZoom・メールで完結します。コアウェブバイタル最適化・スマートフォン対応・画像最適化は標準対応しています。" },
                { n: "04", t: "月次レポートで全国どこでも透明性の高い施策管理", b: "毎月の順位動向・GBP表示回数・サイトアクセス数をレポートにまとめ、Zoomでの解説・メール報告を行います。全国どこにいても施策の進捗と成果を明確に把握できる透明性の高い報告体制を維持しています。" },
              ].map((item) => (
                <div key={item.n} style={{ display: "flex", gap: "24px", padding: "24px 0", borderTop: "1px solid #dde0e4" }}>
                  <span style={{ fontFamily: "var(--font-display)", color: "var(--v2-accent)", fontSize: "13px", minWidth: "32px", paddingTop: "2px" }}>{item.n}</span>
                  <div>
                    <p style={{ fontFamily: "var(--font-serif)", fontWeight: 600, fontSize: "16px", color: "#333333", marginBottom: "8px" }}>{item.t}</p>
                    <p style={{ fontSize: "14px", color: "#374151", lineHeight: "1.9" }}>{item.b}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 3: オンライン対応プロセス */}
        <section style={{ background: "#ffffff", padding: "96px 0" }}>
          <div style={{ maxWidth: "72rem", margin: "0 auto", padding: "0 24px" }}>
            <p style={{ fontFamily: "var(--font-display)", letterSpacing: "0.25em", color: "#9CA3AF", fontSize: "11px", marginBottom: "12px", textTransform: "uppercase" }}>Remote Flow</p>
            <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(22px,3vw,34px)", color: "#333333", fontWeight: 700, marginBottom: "16px" }}>
              <Phrase>全国対応のオンラインサービスフロー</Phrase>
            </h2>
            <p style={{ fontSize: "15px", color: "#374151", lineHeight: "1.9", maxWidth: "680px", marginBottom: "48px" }}>
              オンライン相談申込から改善サイクルの定着まで、すべてのステップをリモートで完結します。全国どこからでも東京と同じプロセスで施策を進められます。
            </p>
            <div style={{ maxWidth: "800px" }}>
              {[
                { n: "01", t: "オンライン相談申込", b: "ウェブサイトのお問い合わせフォーム・メール・LINE公式アカウントよりご連絡ください。担当者が1営業日以内に返信し、Zoom初回相談の日程を調整します。全国どこからでも当日〜翌営業日中に対応します。" },
                { n: "02", t: "ヒアリング（Zoom）", b: "30〜60分のZoom相談で現状のWeb集客課題・目標売上・ターゲット顧客・競合状況をヒアリングします。事前にウェブサイトURLや現在の集客データを共有いただくと、より具体的な提案が可能です。" },
                { n: "03", t: "現状分析レポート", b: "ヒアリング内容をもとに対象エリア・業種の競合調査・キーワードボリューム分析・MEO競合状況の調査を実施します。地方エリアは競合が少なく、この段階で施策の優先順位が明確になります。分析結果はPDFレポートでご提出します。" },
                { n: "04", t: "施策提案（オンライン）", b: "競合調査の結果をもとにSEO・MEO・AIO・Web制作の優先施策と費用・スケジュールをZoomでご説明します。提案書はPDF・スライド形式でメール送付します。ご質問・修正要望にも丁寧に対応します。" },
                { n: "05", t: "契約・オンボーディング", b: "ご契約後は担当者によるオンボーディングMTGを実施し、施策スケジュール・報告頻度・連絡方法を確認します。プロジェクト管理ツール（Notion等）へのご招待も行い、いつでも進捗が確認できる体制を整えます。" },
                { n: "06", t: "施策実施（SEO・MEO・Web制作・AIO）", b: "合意した施策を順次実行します。GBP最適化・コンテンツ制作・内部SEO改善・ホームページ制作など、すべてリモートで実施します。進捗はプロジェクト管理ツールとメールで随時共有します。" },
                { n: "07", t: "月次レポート・定例Zoom", b: "毎月末に順位変動・アクセス数・GBP表示回数・問い合わせ数をまとめたレポートを作成し、Zoom（またはメール）でご説明します。データに基づく次月の施策改善方針もあわせて報告します。" },
                { n: "08", t: "改善サイクル（継続的最適化）", b: "月次レポートのデータをもとに施策を継続的に改善します。検索アルゴリズムの変動・競合状況の変化・季節性トレンドに柔軟に対応しながら、集客の成果を着実に積み上げていきます。" },
              ].map((item) => (
                <div key={item.n} style={{ display: "flex", gap: "24px", padding: "24px 0", borderTop: "1px solid #dde0e4" }}>
                  <span style={{ fontFamily: "var(--font-display)", color: "var(--v2-accent)", fontSize: "13px", minWidth: "32px", paddingTop: "2px" }}>{item.n}</span>
                  <div>
                    <p style={{ fontFamily: "var(--font-serif)", fontWeight: 600, fontSize: "16px", color: "#333333", marginBottom: "8px" }}>{item.t}</p>
                    <p style={{ fontSize: "14px", color: "#374151", lineHeight: "1.9" }}>{item.b}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 4: 対応エリア別の強み */}
        <section style={{ background: "#f0f1f2", padding: "96px 0" }}>
          <div style={{ maxWidth: "72rem", margin: "0 auto", padding: "0 24px" }}>
            <p style={{ fontFamily: "var(--font-display)", letterSpacing: "0.25em", color: "#9CA3AF", fontSize: "11px", marginBottom: "12px", textTransform: "uppercase" }}>Area Guide</p>
            <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(22px,3vw,34px)", color: "#333333", fontWeight: 700, marginBottom: "16px" }}>
              <Phrase>エリア別対応の強みと特徴</Phrase>
            </h2>
            <p style={{ fontSize: "15px", color: "#374151", lineHeight: "1.9", maxWidth: "680px", marginBottom: "48px" }}>
              地方エリアはMEO・SEO競合が少なく、同じ月次費用でも東京都心より大きな成果が期待できます。地方こそ今すぐWeb集客に着手するメリットが大きいエリアです。
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(280px,100%), 1fr))", gap: "24px" }}>
              {[
                { area: "東京都・葛飾区周辺", desc: "最も得意なエリア。葛飾区・足立区・江戸川区・墨田区への訪問相談対応。東京23区全域のSEO・MEO・Web制作を一貫してサポート。" },
                { area: "千葉・埼玉・神奈川（首都圏）", desc: "オンライン＋一部訪問で対応。東京より競合が少なく費用対効果が高いエリア多数。特に千葉・埼玉はMEO競合が少なくチャンスが大きい。" },
                { area: "関西（大阪・京都・神戸）", desc: "完全リモートで対応。東京のノウハウを関西マーケットに適応した施策設計を行う。AIO・SEO・Web制作はフル対応。MEOは競合分析のうえ提案。" },
                { area: "東海・北陸・東北・北海道", desc: "完全リモート対応。地方エリアほどSEO・MEO競合が少なく施策効果が出やすい。SEO・AIO・Web制作をオンラインで完全支援。" },
                { area: "九州・中国・四国・沖縄", desc: "完全リモートで全国対応。地方のWebマーケティング格差を解消するための施策設計が得意。今から始めれば早期に競合から頭一つ抜け出せる。" },
              ].map((item) => (
                <div key={item.area} style={{ background: "#FFFFFF", border: "1px solid #dde0e4", borderRadius: "8px", padding: "28px 24px" }}>
                  <p style={{ fontFamily: "var(--font-serif)", fontWeight: 700, fontSize: "16px", color: "#333333", marginBottom: "10px" }}>{item.area}</p>
                  <p style={{ fontSize: "13px", color: "#374151", lineHeight: "1.85" }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 5: 集客チャネル */}
        <section style={{ background: "#ffffff", padding: "96px 0" }}>
          <div style={{ maxWidth: "72rem", margin: "0 auto", padding: "0 24px" }}>
            <p style={{ fontFamily: "var(--font-display)", letterSpacing: "0.25em", color: "#9CA3AF", fontSize: "11px", marginBottom: "12px", textTransform: "uppercase" }}>Channel Mix</p>
            <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(22px,3vw,34px)", color: "#333333", fontWeight: 700, marginBottom: "48px" }}>
              <Phrase>全国対応のおすすめ集客チャネル</Phrase>
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(220px,100%), 1fr))", gap: "20px" }}>
              {[
                { label: "SEO対策", tag: "地域問わず有効", desc: "地域名+業種のローカルSEO・専門特化コンテンツSEOは全国どこでも有効。地方ほど競合が少なく、比較的少ない施策費用で上位表示を実現できる可能性が高い。" },
                { label: "AIO対策", tag: "全国・次世代集客", desc: "ChatGPT・Gemini等のAI検索での引用は地域に関わらず全国で重要性を増している。情報設計・E-E-A-T強化でAI検索での存在感を高める新しい集客施策。" },
                { label: "MEO対策", tag: "東京近郊特に得意", desc: "来店型ビジネスには最重要チャネル。東京・首都圏が最も得意だが、全国のご相談も受け付け。地方エリアは競合が少なくMEO効果が大きい。" },
                { label: "Web制作", tag: "全国完全リモート", desc: "SEO・MEO・SNS・AIの各チャネルからの集客を来店・問い合わせに変換するホームページ制作を全国リモートで対応。Next.js構成の高速・SEO対応サイト。" },
              ].map((item) => (
                <div key={item.label} style={{ border: "1px solid #dde0e4", borderRadius: "8px", padding: "28px 24px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px", flexWrap: "wrap" }}>
                    <p style={{ fontFamily: "var(--font-serif)", fontWeight: 700, fontSize: "16px", color: "#333333" }}>{item.label}</p>
                    <span style={{ fontSize: "11px", background: "#f0f1f2", color: "var(--v2-accent)", border: "1px solid #dde0e4", borderRadius: "4px", padding: "2px 8px", fontFamily: "var(--font-display)", letterSpacing: "0.05em" }}>{item.tag}</span>
                  </div>
                  <p style={{ fontSize: "13px", color: "#374151", lineHeight: "1.85" }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section A: 業種別の集客ポイント */}
        <section style={{ background: "#f0f1f2", padding: "96px 0" }}>
          <div style={{ maxWidth: "72rem", margin: "0 auto", padding: "0 24px" }}>
            <p style={{ fontFamily: "var(--font-display)", letterSpacing: "0.25em", color: "#9CA3AF", fontSize: "11px", marginBottom: "12px", textTransform: "uppercase" }}>Industry Guide</p>
            <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(22px,3vw,34px)", color: "#333333", fontWeight: 700, marginBottom: "16px" }}>
              <Phrase>業種別の集客ポイント</Phrase>
            </h2>
            <p style={{ fontSize: "15px", color: "#374151", lineHeight: "1.9", maxWidth: "680px", marginBottom: "48px" }}>
              全国どのエリアでも、業種ごとの集客特性を理解した施策設計が成果への近道です。地方・郊外では各業種の競合がさらに薄く、早期の参入効果が期待できます。
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(280px,100%), 1fr))", gap: "24px" }}>
              {[
                {
                  industry: "整体・整骨院・接骨院",
                  point: "地域密着型の来院ニーズが高く、「〇〇市 整体」などMEOが最重要チャネル。地方エリアは競合が少なくGBP最適化だけで大きな成果が見込める。施術特化ページのSEOと組み合わせると長期的な集客基盤を構築できる。",
                },
                {
                  industry: "飲食店・カフェ・居酒屋",
                  point: "GoogleマップのMEOが集客の中心。写真品質・口コミ数・投稿頻度が順位に直結する。地方都市ではホットペッパー等のポータル依存が高く、MEO・ホームページで差別化する余地が大きい。AIOでの「地域おすすめ」引用獲得も有効。",
                },
                {
                  industry: "美容室・ネイルサロン・エステ",
                  point: "指名検索と「〇〇市 美容室」の両方を狙うSEO+MEO戦略が有効。Instagramとの連携でビジュアル訴求を強化し、予約への導線を整備する。地方エリアはホットペッパー掲載料が高く、自社集客への切り替えメリットが大きい。",
                },
                {
                  industry: "歯科・クリニック・医療機関",
                  point: "「〇〇市 歯科」「近く 歯医者」などの地域検索MEOが患者獲得の主要チャネル。E-E-A-T（専門性・信頼性）の強化がSEO・AIO双方に効果的。YMYL分野のため情報の正確性・著者明示が特に重要。",
                },
                {
                  industry: "士業（税理士・行政書士・司法書士）",
                  point: "「〇〇市 税理士」などのローカルSEOと専門特化コンテンツSEOの両立が鍵。AI検索（AIO）での専門家推薦引用を狙うE-E-A-T強化が全国どこでも効果的。信頼性の高いホームページが問い合わせ転換率を左右する。",
                },
                {
                  industry: "工務店・リフォーム・建設業",
                  point: "「〇〇市 リフォーム」「〇〇県 工務店」の地域SEOが主要チャネル。施工事例ページの充実がSEO・信頼感の両面で重要。地方エリアはWeb集客に未着手の競合が多く、コンテンツSEOへの早期参入で差別化できる。",
                },
                {
                  industry: "不動産・賃貸・売買仲介",
                  point: "「〇〇市 不動産」「〇〇駅 賃貸」の地域キーワードSEOとMEOが集客の柱。物件情報ページの構造化データ実装でAI検索への対応も強化できる。ポータルサイト依存からの自社集客シフトが全国的な課題となっている。",
                },
                {
                  industry: "学習塾・スクール・教室",
                  point: "「〇〇市 塾」「〇〇駅 英会話」などのローカル検索MEOと体験授業への導線設計が重要。保護者向けコンテンツSEOで信頼感を醸成し、問い合わせ転換を高める。地方エリアは競合塾のWeb対策が遅れており、参入余地が大きい。",
                },
              ].map((item) => (
                <div key={item.industry} style={{ background: "#FFFFFF", border: "1px solid #dde0e4", borderRadius: "8px", padding: "28px 24px" }}>
                  <p style={{ fontFamily: "var(--font-serif)", fontWeight: 700, fontSize: "15px", color: "#333333", marginBottom: "10px" }}>{item.industry}</p>
                  <p style={{ fontSize: "13px", color: "#374151", lineHeight: "1.85" }}>{item.point}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section B: 実装フロー */}
        <section style={{ background: "#ffffff", padding: "96px 0" }}>
          <div style={{ maxWidth: "72rem", margin: "0 auto", padding: "0 24px" }}>
            <p style={{ fontFamily: "var(--font-display)", letterSpacing: "0.25em", color: "#9CA3AF", fontSize: "11px", marginBottom: "12px", textTransform: "uppercase" }}>Implementation Flow</p>
            <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(22px,3vw,34px)", color: "#333333", fontWeight: 700, marginBottom: "16px" }}>
              <Phrase>実装フロー</Phrase>
            </h2>
            <p style={{ fontSize: "15px", color: "#374151", lineHeight: "1.9", maxWidth: "680px", marginBottom: "48px" }}>
              全国どこからでもオンラインで進められるリモート対応の具体的な流れです。初回相談から施策の定着まで、透明性の高いプロセスで一貫サポートします。
            </p>
            <div style={{ maxWidth: "800px" }}>
              {[
                { n: "01", t: "お問い合わせ・日程調整", b: "ウェブサイトのお問い合わせフォーム・メール・LINE公式アカウントよりご連絡ください。担当者が1営業日以内に返信し、Zoom初回相談の日程を調整します。全国どこからでも当日〜翌営業日中に対応します。" },
                { n: "02", t: "Zoom無料初回相談（現状ヒアリング）", b: "30〜60分のZoom相談で現状のWeb集客課題・目標売上・ターゲット顧客・競合状況をヒアリングします。事前にウェブサイトURLや現在の集客データを共有いただくと、より具体的な提案が可能です。" },
                { n: "03", t: "競合調査・キーワード分析（リモート）", b: "ヒアリング内容をもとに対象エリア・業種の競合調査・キーワードボリューム分析・MEO競合状況の調査を実施します。地方エリアは競合が少なく、この段階で施策の優先順位が明確になります。" },
                { n: "04", t: "施策プラン・お見積もりの提案（オンライン）", b: "競合調査の結果をもとにSEO・MEO・AIO・Web制作の優先施策と費用・スケジュールをZoomでご説明します。提案書はPDF・スライド形式でメール送付します。ご質問・修正要望にも丁寧に対応します。" },
                { n: "05", t: "ご契約・オンボーディング", b: "ご契約後は担当者によるオンボーディングMTGを実施し、施策スケジュール・報告頻度・連絡方法を確認します。プロジェクト管理ツール（Notion等）へのご招待も行い、いつでも進捗が確認できる体制を整えます。" },
                { n: "06", t: "施策実行（SEO・MEO・Web制作・AIO）", b: "合意した施策を順次実行します。GBP最適化・コンテンツ制作・内部SEO改善・ホームページ制作など、すべてリモートで実施します。進捗はプロジェクト管理ツールとメールで随時共有します。" },
                { n: "07", t: "月次レポート・Zoom定例報告", b: "毎月末に順位変動・アクセス数・GBP表示回数・問い合わせ数をまとめたレポートを作成し、Zoom（またはメール）でご説明します。データに基づく次月の施策改善方針もあわせて報告します。" },
                { n: "08", t: "継続改善・追加施策の提案", b: "月次レポートのデータをもとに施策を継続的に改善します。成果が出てきたタイミングで追加施策（新規コンテンツ・広告・SNS連携）のご提案も行います。長期的な集客基盤を一緒に育てていきます。" },
              ].map((item) => (
                <div key={item.n} style={{ display: "flex", gap: "24px", padding: "24px 0", borderTop: "1px solid #dde0e4" }}>
                  <span style={{ fontFamily: "var(--font-display)", color: "var(--v2-accent)", fontSize: "13px", minWidth: "32px", paddingTop: "2px" }}>{item.n}</span>
                  <div>
                    <p style={{ fontFamily: "var(--font-serif)", fontWeight: 600, fontSize: "16px", color: "#333333", marginBottom: "8px" }}>{item.t}</p>
                    <p style={{ fontSize: "14px", color: "#374151", lineHeight: "1.9" }}>{item.b}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section C: サイプレスに依頼するメリット（ダーク背景・拡張版） */}
        <section data-tone="dark" style={{ background: "#293540", padding: "96px 0" }}>
          <div style={{ maxWidth: "72rem", margin: "0 auto", padding: "0 24px" }}>
            <p style={{ fontFamily: "var(--font-display)", letterSpacing: "0.25em", color: "var(--v2-accent)", fontSize: "11px", marginBottom: "12px", textTransform: "uppercase" }}>Why Cypress</p>
            <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(22px,3vw,34px)", color: "#FFFFFF", fontWeight: 700, marginBottom: "48px" }}>
              <Phrase>サイプレスに依頼するメリット</Phrase>
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(260px,100%), 1fr))", gap: "32px" }}>
              {[
                { n: "01", t: "完全リモートで全国どこでも均一品質", b: "Zoom・メール・プロジェクト管理ツールを活用したリモート対応体制で、北海道から沖縄まで均一品質のサービスを提供します。対面訪問不要で、スピーディかつ低コストなプロジェクト進行が可能です。" },
                { n: "02", t: "SEO・AIO・MEO・Web制作のワンストップ対応", b: "SEO対策・AIO対策（AI検索最適化）・MEO対策・ホームページ制作を全国リモートで一社に依頼できます。複数業者への発注コスト・コミュニケーション負荷を削減し、施策の一貫性を保てます。" },
                { n: "03", t: "地方エリアほど費用対効果が高い施策設計", b: "SEO・MEO競合が少ない地方エリアは、同じ施策費用でも東京都心より大きな成果が期待できます。地域の競合状況を踏まえた現実的な期待値設定と、費用対効果の高い施策の優先順位設計を得意としています。" },
                { n: "04", t: "データドリブンな月次報告で成果を可視化", b: "毎月の施策成果（順位変動・アクセス増加・GBP表示・問い合わせ数）をデータで報告します。感覚ではなく数字に基づく施策改善で、全国どこのビジネスでも集客成果を着実に積み上げます。" },
              ].map((item) => (
                <div key={item.n}>
                  <p style={{ fontFamily: "var(--font-display)", color: "var(--v2-accent)", fontSize: "13px", marginBottom: "12px" }}>{item.n}</p>
                  <p style={{ fontFamily: "var(--font-serif)", fontWeight: 600, fontSize: "17px", color: "#FFFFFF", marginBottom: "10px" }}>{item.t}</p>
                  <p style={{ fontSize: "14px", color: "#9CA3AF", lineHeight: "1.9" }}>{item.b}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section D: 地方エリアの集客機会 */}
        <section style={{ background: "#f0f1f2", padding: "96px 0" }}>
          <div style={{ maxWidth: "72rem", margin: "0 auto", padding: "0 24px" }}>
            <p style={{ fontFamily: "var(--font-display)", letterSpacing: "0.25em", color: "#9CA3AF", fontSize: "11px", marginBottom: "12px", textTransform: "uppercase" }}>Regional Opportunity</p>
            <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(22px,3vw,34px)", color: "#333333", fontWeight: 700, marginBottom: "16px" }}>
              <Phrase>地方エリアにこそある、大きなWeb集客の機会</Phrase>
            </h2>
            <p style={{ fontSize: "15px", color: "#374151", lineHeight: "1.9", maxWidth: "680px", marginBottom: "48px" }}>
              東京都心で難しいWeb集客も、地方・郊外エリアでは環境が大きく異なります。競合の少なさという構造的な優位性を活かした集客戦略が、地方ビジネスには有効です。
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(300px,100%), 1fr))", gap: "24px" }}>
              {[
                {
                  title: "MEO・SEO競合が少なく成果が出やすい",
                  body: "地方都市・郊外エリアはMEO・SEO競合が東京都心と比べて大幅に少ない状態です。「〇〇市 整体」「〇〇県 税理士」などのローカルキーワードでは、競合事業者が5〜10社以下というケースが多く、基本的なGBP最適化・コンテンツSEOだけで上位表示を達成できる可能性が高いです。早期参入ほど長期的な優位性を確保できます。",
                },
                {
                  title: "月次費用が同じでも効果が大きい",
                  body: "東京都心と同じSEO・MEO対策の月次費用を投じても、地方エリアでは競合が少ないため成果の規模が異なります。東京で数百社が競合するキーワードでも、地方では数社〜十数社の競合しかいないケースが多く、同じ費用投資で圧倒的に大きな集客成果が期待できます。地方中小企業にとってWeb集客は最も費用対効果の高い投資の一つです。",
                },
                {
                  title: "Webマーケティング未着手の競合が多い",
                  body: "地方・郊外エリアはWebマーケティングに未着手の競合事業者が多い状態です。GBP未整備・ホームページが古い・SNS未活用など、基本的な整備が完了していない競合が多く、今すぐ施策を始めれば短期間で地域内での存在感を圧倒的に高めることができます。",
                },
                {
                  title: "ポータルサイト依存からの脱却チャンス",
                  body: "地方の飲食・美容・医療・不動産業界では、ホットペッパー・食べログ・スーモ等のポータルサイトへの依存が高い傾向があります。掲載費が高騰する中、MEO・自社SEO・ホームページへの投資はポータル依存から脱却し、自社集客の安定基盤を築く絶好の機会です。リモートで全国対応可能なサイプレスがその移行を支援します。",
                },
                {
                  title: "AI検索（AIO）は地方でも同等に有効",
                  body: "ChatGPT・Gemini・Perplexityなどのアシスタント型AI検索は、地方エリアのビジネスにとっても重要な新しい集客チャネルです。「〇〇市のおすすめ整体は？」といった質問への回答に引用されるためのAIO対策（E-E-A-T強化・FAQ設計・構造化データ）は、地域に関わらず全国どこでもリモートで対応します。",
                },
                {
                  title: "オンラインで東京と同じ水準の支援を受けられる",
                  body: "これまで地方のビジネスが高品質なWebマーケティング支援を受けるには東京の会社への依頼が難しいという課題がありました。サイプレスは完全リモートの対応体制により、北海道から沖縄まで東京と全く同じ水準のSEO・AIO・MEO・Web制作の支援を提供します。地理的な制約を超えたサービス提供が強みです。",
                },
              ].map((item) => (
                <div key={item.title} style={{ background: "#FFFFFF", border: "1px solid #dde0e4", borderRadius: "8px", padding: "28px 24px" }}>
                  <p style={{ fontFamily: "var(--font-serif)", fontWeight: 700, fontSize: "15px", color: "#333333", marginBottom: "12px" }}>{item.title}</p>
                  <p style={{ fontSize: "13px", color: "#374151", lineHeight: "1.85" }}>{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <AreaServiceLinks area="nationwide" areaName="全国対応" />
        <FaqSection items={faqItems} heading="全国対応に関するよくある質問" bgColor="#f0f1f2" />
        <RelatedPages links={relatedLinks} />
        <PageContactCTA
          heading="全国どこからでもご相談ください"
          body="SEO対策・AIO対策・AI活用支援・Web制作は全国リモート対応です。まずはZoomでの無料相談から始めましょう。北海道から沖縄まで、お気軽にお問い合わせください。"
        />
      </main>
      <Footer />
    </>
  );
}
