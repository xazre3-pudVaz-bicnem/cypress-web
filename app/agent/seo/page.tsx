import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageContactCTA from "@/components/shared/PageContactCTA";
import FaqSection from "@/components/shared/FaqSection";
import { Phrase } from "@/components/ui/Phrase";

export const metadata: Metadata = {
  title: "SEO対策の販売代理店募集｜記事制作・運用支援｜株式会社サイプレス",
  description:
    "株式会社サイプレスでは、SEO対策を販売いただける代理店様を募集しています。内部SEO・コンテンツSEO・ブログ運用までサイプレスが対応するため、代理店様は販売活動に集中できます。",
  keywords: [
    "SEO対策 代理店募集",
    "SEO対策 販売代理店",
    "SEO 商材 代理店",
    "コンテンツSEO 代理店",
    "Webマーケティング 代理店募集",
    "SEO 取次店",
  ],
  openGraph: {
    title: "SEO対策の販売代理店募集｜記事制作・運用支援｜株式会社サイプレス",
    description: "SEO対策の販売代理店募集。内部SEO・コンテンツSEO・ブログ運用はサイプレスが対応。代理店は販売に集中できます。",
    locale: "ja_JP",
    type: "website",
    images: [{ url: "/hero.jpg", width: 1774, height: 887, alt: "株式会社サイプレス" }],
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "https://www.cypress-all.co.jp/agent/seo" },
};

const faqItems = [
  {
    q: "SEO対策代理店とはどのような仕組みですか？",
    a: "サイプレスのSEO対策サービス（内部SEO・コンテンツSEO・キーワード設計・ブログ運用など）を、代理店様が中小企業の経営者・オーナーへ提案・販売する仕組みです。実際のSEO施策・コンテンツ制作・分析はサイプレスが担当します。",
  },
  {
    q: "SEOの専門知識がなくても代理店になれますか？",
    a: "はい。「Googleの検索結果で上位表示させてホームページへのアクセスを増やす施策」という基本的な説明ができれば十分です。詳細なSEO技術はサイプレスがバックアップします。提案サポート資料もご提供します。",
  },
  {
    q: "SEO対策はどのような顧客に提案できますか？",
    a: "ホームページはあるが問い合わせが少ない企業、ブログを書いていない企業、競合に検索で負けている企業、採用応募が少ない企業、地域名検索で弱い企業などが主なターゲットです。",
  },
  {
    q: "サイプレスが担当するSEO施策の内容を教えてください。",
    a: "内部SEO（タグ・見出し・meta設定）・コンテンツSEO（記事制作・ブログ運用）・キーワード設計・サイト構造設計・構造化データ（Schema.org）・Google Search Console分析・改善提案などを担当します。",
  },
  {
    q: "SEO対策は効果が出るまで時間がかかりますか？顧客への説明は？",
    a: "Googleは、直した内容が検索に反映されるまで、数時間のことも、数か月かかることもあると説明しています。お客様には「すぐに増えるものではないが、作ったページは残り、読まれ続ける」とお伝えください。順位や期間を約束する言い方は、しないようにお願いします。",
  },
  {
    q: "代理店の報酬・マージンはどのくらいですか？",
    a: "報酬体系の詳細は個別のご相談の中でお伝えします。顧客の成約内容・販売量・契約形態によって個別に協議させていただきます。まずはお問い合わせください。",
  },
  {
    q: "MEO対策やホームページ制作とのセット提案はできますか？",
    a: "はい。SEO対策とMEO対策・ホームページ制作・AIO対策のセット提案が非常に有効です。「検索で見つけてもらう（SEO）→Googleマップでも上位表示（MEO）→AI検索でも引用（AIO）」という複合提案で顧客への価値を最大化できます。",
  },
  {
    q: "SEO対策の結果はどのように報告されますか？",
    a: "Google Search Consoleのデータを元にした月次レポートをサイプレスが作成します。検索順位・クリック数・表示回数の推移をご確認いただけます。代理店様から顧客に共有していただくことで継続契約につながります。",
  },
  {
    q: "継続収益化しやすいですか？",
    a: "はい。SEO対策は月額継続サービスです。一度の受注で長期的な継続収益が生まれるため、コストパフォーマンスの良い商材です。コンテンツ制作・ブログ運用の継続によって顧客のサイトが成長し、解約されにくい関係になります。",
  },
  {
    q: "AIO対策（AI検索最適化）との違いは何ですか？",
    a: "SEO対策はGoogleの通常検索での上位表示を目的とし、AIO対策はChatGPT・Gemini・Perplexityなどの生成AI検索からの引用・露出を高めることを目的とします。両方を組み合わせることで、より広いWeb集客が実現できます。",
  },
  {
    q: "ホームページを持っていない顧客にもSEO提案できますか？",
    a: "ホームページがない場合はまずホームページ制作を提案し、制作後にSEO対策を開始するという流れが一般的です。ホームページ制作とSEO対策のセット提案として受注できます。",
  },
  {
    q: "申し込みから代理店活動開始まで、どのくらいかかりますか？",
    a: "お問い合わせから面談・契約・サポートツール提供まで、通常2〜4週間程度で活動開始いただけます。",
  },
  {
    q: "代理店向けの提案資料は提供されますか？",
    a: "はい。SEO対策の必要性・サービス内容・費用感などを説明するための提案サポート資料をご提供します。顧客への説明や商談時にそのままご使用いただける形式で用意しています。",
  },
  {
    q: "SEO対策を既にやっている顧客への提案はどうすればいいですか？",
    a: "現状の施策内容・効果・品質を確認した上で、改善・強化の余地をご提案ください。「現在の施策に加えてAIO対策・MEO対策も」という追加提案も有効です。サイプレスへの切り替え提案についても相談いただけます。",
  },
  {
    q: "一人（個人）で代理店として活動できますか？",
    a: "はい。法人・個人事業主・副業での参加も相談可能です。既存の顧客接点や人脈を活かして販売活動ができれば、規模を問わず参加いただけます。まずはお問い合わせください。",
  },
];

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "SEO対策販売代理店プログラム",
  provider: {
    "@type": "Organization",
    name: "株式会社サイプレス",
    url: "https://www.cypress-all.co.jp",
  },
  description: "SEO対策を中小企業へ販売する代理店プログラム。内部SEO・コンテンツSEO・ブログ運用はサイプレスが全対応。",
  areaServed: { "@type": "Country", name: "Japan" },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://www.cypress-all.co.jp/" },
    { "@type": "ListItem", position: 2, name: "販売代理店募集", item: "https://www.cypress-all.co.jp/agent" },
    { "@type": "ListItem", position: 3, name: "SEO対策代理店", item: "https://www.cypress-all.co.jp/agent/seo" },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

export default function AgentSeoPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Header />
      <main>
        {/* Hero */}
        <section data-page-hero data-tone="dark" style={{ background: "#293540", position: "relative", paddingTop: "128px", paddingBottom: "80px", overflow: "hidden" }}>
          <div style={{ position: "absolute", inset: 0 }}>
            <Image
              src="/images/v2/b-partner.jpg"
              alt="かみ合う2つのパズルの立体イラスト（パートナーシップのイメージ）"
              fill
              className="object-cover"
              sizes="100vw"
              priority
              style={{ opacity: 0.18 }}
            />
          </div>
          <div style={{ position: "relative", zIndex: 10, maxWidth: "72rem", margin: "0 auto", padding: "0 32px" }}>
            <nav style={{ fontSize: "12px", color: "rgba(255,255,255,0.4)", marginBottom: "32px" }}>
              <Link href="/" style={{ color: "rgba(255,255,255,0.4)" }}>ホーム</Link>
              <span style={{ margin: "0 8px" }}>/</span>
              <Link href="/agent" style={{ color: "rgba(255,255,255,0.4)" }}>販売代理店募集</Link>
              <span style={{ margin: "0 8px" }}>/</span>
              <span>SEO対策代理店</span>
            </nav>
            <p style={{ fontFamily: "var(--font-display)", letterSpacing: "0.25em", color: "rgba(255,255,255,0.35)", fontSize: "11px", marginBottom: "16px" }}>SEO Agency</p>
            <h1 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(24px,4vw,48px)", color: "#ffffff", fontWeight: 700, lineHeight: 1.2, marginBottom: "24px" }}>
              <Phrase>SEO対策の</Phrase><br /><Phrase>販売代理店募集</Phrase>
            </h1>
            <p style={{ fontSize: "16px", lineHeight: "1.9", color: "rgba(255,255,255,0.8)", maxWidth: "580px" }}>
              内部SEO・コンテンツ制作・ブログ運用まで、サイプレスが全対応。<br />
              代理店様は<strong style={{ color: "#ffffff" }}>販売に専念</strong>できます。
            </p>
          </div>
        </section>

        {/* SEO対策が代理店商材として有効な理由 */}
        <section style={{ background: "#ffffff", padding: "80px 0" }}>
          <div style={{ maxWidth: "72rem", margin: "0 auto", padding: "0 32px" }}>
            <p style={{ fontFamily: "var(--font-display)", letterSpacing: "0.25em", color: "#9ca3af", fontSize: "11px", marginBottom: "14px" }}>Why SEO</p>
            <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(20px,3vw,32px)", color: "#333333", fontWeight: 700, marginBottom: "40px" }}>
              <Phrase>SEO対策が代理店商材として有効な理由</Phrase>
            </h2>
            <div style={{ maxWidth: "720px" }}>
              {[
                { n: "01", t: "ほぼすべての中小企業に提案できる", b: "ホームページを持つ企業であれば業種を問わず提案できます。「Googleで見つからない」「競合に検索で負けている」という課題は広く存在します。" },
                { n: "02", t: "長期継続契約につながる安定商材", b: "SEO対策は月額継続サービスで、コンテンツの蓄積によって顧客サイトが成長するほど解約されにくくなります。長期的な継続収益を生みやすいです。" },
                { n: "03", t: "ホームページ制作の後続提案として最適", b: "ホームページを制作した後に「作っただけでは集客できない」という顧客の課題に応えるSEO提案は、タイミングが合いやすく成約しやすいです。" },
                { n: "04", t: "採用系・地域系と特に相性が良い", b: "採用に困っている企業には採用SEO、地域ビジネスには地域名×業種キーワードのSEOという形で、顧客の具体的な悩みに直結した提案ができます。" },
              ].map((item) => (
                <div key={item.n} style={{ display: "flex", gap: "20px", padding: "22px 0", borderTop: "1px solid #dde0e4" }}>
                  <span style={{ fontFamily: "var(--font-display)", color: "var(--v2-accent)", fontSize: "11px", minWidth: "28px", paddingTop: "2px" }}>{item.n}</span>
                  <div>
                    <p style={{ fontFamily: "var(--font-serif)", fontWeight: 700, fontSize: "16px", color: "#333333", marginBottom: "8px" }}>{item.t}</p>
                    <p style={{ fontSize: "14px", color: "#374151", lineHeight: "1.9" }}>{item.b}</p>
                  </div>
                </div>
              ))}
              <div style={{ borderTop: "1px solid #dde0e4" }} />
            </div>
          </div>
        </section>

        {/* 役割分担 */}
        <section style={{ background: "#f0f1f2", padding: "80px 0" }}>
          <div style={{ maxWidth: "72rem", margin: "0 auto", padding: "0 32px" }}>
            <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(20px,3vw,32px)", color: "#333333", fontWeight: 700, marginBottom: "40px" }}>
              <Phrase>代理店様とサイプレスの役割分担</Phrase>
            </h2>
            <div className="grid md:grid-cols-2 gap-8" style={{ maxWidth: "820px" }}>
              <div>
                <p style={{ fontFamily: "var(--font-serif)", fontSize: "16px", fontWeight: 700, color: "#333333", marginBottom: "20px", padding: "12px 16px", background: "#dde0e4" }}>代理店様のご担当</p>
                {["顧客の検索集客の課題ヒアリング", "SEO対策の必要性・効果の説明", "サービス紹介・商談設定", "受注・契約手続き"].map((item) => (
                  <div key={item} style={{ display: "flex", gap: "10px", padding: "10px 0", borderTop: "1px solid #dde0e4" }}>
                    <span style={{ color: "#333333", flexShrink: 0 }}>✓</span>
                    <p style={{ fontSize: "14px", color: "#374151" }}>{item}</p>
                  </div>
                ))}
                <div style={{ borderTop: "1px solid #dde0e4" }} />
              </div>
              <div>
                <p style={{ fontFamily: "var(--font-serif)", fontSize: "16px", fontWeight: 700, color: "#ffffff", marginBottom: "20px", padding: "12px 16px", background: "#293540" }}>サイプレスが担当</p>
                {["内部SEO（meta・見出し・構造）設定", "コンテンツSEO・キーワード設計", "ブログ記事制作・投稿運用", "サイト構造・内部リンク設計", "構造化データ（Schema.org）実装", "Google Search Console分析・改善提案", "月次レポート作成"].map((item) => (
                  <div key={item} style={{ display: "flex", gap: "10px", padding: "10px 0", borderTop: "1px solid #dde0e4" }}>
                    <span style={{ color: "#9ca3af", flexShrink: 0 }}>→</span>
                    <p style={{ fontSize: "14px", color: "#374151" }}>{item}</p>
                  </div>
                ))}
                <div style={{ borderTop: "1px solid #dde0e4" }} />
              </div>
            </div>
          </div>
        </section>

        {/* 提案しやすい顧客 */}
        <section style={{ background: "#ffffff", padding: "80px 0" }}>
          <div style={{ maxWidth: "72rem", margin: "0 auto", padding: "0 32px" }}>
            <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(20px,3vw,32px)", color: "#333333", fontWeight: 700, marginBottom: "12px" }}><Phrase>提案しやすい顧客の特徴</Phrase></h2>
            <p style={{ fontSize: "14px", color: "#374151", marginBottom: "32px" }}>以下のような状況の中小企業は、SEO対策の必要性を感じており提案が受け入れられやすいです。</p>
            <div className="grid md:grid-cols-2 gap-5" style={{ maxWidth: "820px" }}>
              {[
                { title: "ホームページはあるが問い合わせが少ない", body: "サイトが古い・コンテンツが薄い・SEO設定が不十分なケースが多く、改善余地が大きい顧客です。" },
                { title: "ブログを書いていない・更新が止まっている", body: "コンテンツSEOの必要性を感じながら実行できていない企業は多く、運用代行の提案が刺さります。" },
                { title: "競合に検索で負けていると感じている", body: "自社名・サービス名で検索して競合が上位にいる企業は、SEO対策の効果を実感しやすく提案しやすいです。" },
                { title: "採用応募が少ない", body: "採用SEO（採用ページ強化・求人コンテンツ制作）を通じた採用課題の解決提案が可能です。" },
                { title: "地域名で検索しても出てこない", body: "「○○市 ○○業」という地域×業種キーワードで弱い企業には地域SEO・MEOのセット提案が有効です。" },
                { title: "Google広告費を削減したい", body: "広告費に依存している企業へ「SEOでオーガニック流入を増やして広告費を削減」という提案が有効です。" },
              ].map((item) => (
                <div key={item.title} style={{ padding: "24px", background: "#f0f1f2", border: "1px solid #dde0e4" }}>
                  <p style={{ fontFamily: "var(--font-serif)", fontSize: "15px", fontWeight: 700, color: "#333333", marginBottom: "8px" }}>{item.title}</p>
                  <p style={{ fontSize: "13px", color: "#374151", lineHeight: "1.8" }}>{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 相性の良い代理店 */}
        <section data-tone="dark" style={{ background: "#293540", padding: "80px 0" }}>
          <div style={{ maxWidth: "72rem", margin: "0 auto", padding: "0 32px" }}>
            <p style={{ fontFamily: "var(--font-display)", letterSpacing: "0.25em", color: "rgba(255,255,255,0.3)", fontSize: "11px", marginBottom: "14px" }}>Ideal Partners</p>
            <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(20px,3vw,32px)", color: "#ffffff", fontWeight: 700, marginBottom: "40px" }}>
              <Phrase>SEO対策代理店に向いている会社・個人</Phrase>
            </h2>
            <div className="grid md:grid-cols-3 gap-5">
              {[
                { label: "Web制作・Webデザイン会社", desc: "制作実績・ホームページ制作後のSEO提案としてスムーズに展開できます。制作とSEOのセット販売が可能です。" },
                { label: "広告代理店・マーケティング会社", desc: "Web広告に加えてSEO対策を提供できることで、顧客への提供価値が広がります。オーガニック×広告の統合提案が可能になります。" },
                { label: "コンサルティング会社・経営支援", desc: "顧問先・支援先の経営者に集客課題からSEO提案への導線が作りやすい環境です。" },
                { label: "IT系・SaaS系セールス", desc: "IT商材に親しみのある法人営業担当が、SEO対策という「デジタルマーケティング分野」へ自然に展開できます。" },
                { label: "士業（税理士・社労士等）", desc: "顧問先の中小企業の集客課題を日常的に把握しており、SEO提案への接点が多い業種です。" },
                { label: "フリーランス・副業営業", desc: "自分のペースでSEO代理店として活動したい個人にも参加可能な環境をご用意しています。" },
              ].map((item) => (
                <div key={item.label} style={{ padding: "24px", border: "1px solid rgba(255,255,255,0.1)" }}>
                  <p style={{ fontFamily: "var(--font-serif)", fontSize: "15px", fontWeight: 700, color: "#ffffff", marginBottom: "10px" }}>{item.label}</p>
                  <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.6)", lineHeight: "1.8" }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 販売フロー */}
        <section style={{ background: "#ffffff", padding: "80px 0" }}>
          <div style={{ maxWidth: "72rem", margin: "0 auto", padding: "0 32px" }}>
            <p style={{ fontFamily: "var(--font-display)", letterSpacing: "0.25em", color: "#9ca3af", fontSize: "11px", marginBottom: "14px" }}>Sales Flow</p>
            <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(20px,3vw,32px)", color: "#333333", fontWeight: 700, marginBottom: "40px" }}>
              <Phrase>SEO対策代理店の販売フロー</Phrase>
            </h2>
            <div style={{ maxWidth: "680px" }}>
              {[
                { step: "Step 1", title: "見込み顧客のWeb状況を確認する", body: "顧客のホームページを事前に確認し、「検索で上位に出ているか」「コンテンツが少ないか」「ブログが止まっているか」を把握します。具体的な課題を持って商談に臨むと成約率が上がります。" },
                { step: "Step 2", title: "検索集客の課題をヒアリングで引き出す", body: "「問い合わせはどこから来ていますか？」「Googleでご自身のサービスを検索するとどこに表示されますか？」といった問いかけで、課題を経営者自身に認識してもらいます。" },
                { step: "Step 3", title: "SEO対策のサービス内容・費用感を提案", body: "提案サポート資料を使ってサービス内容・施策範囲・費用感をご説明します。サイプレスの担当者とオンライン三者面談を設定することもできます。" },
                { step: "Step 4", title: "受注・契約手続き", body: "顧客の合意後、契約書面を取り交わします。以降のSEO施策・コンテンツ制作・月次レポートはサイプレスが担当します。" },
                { step: "Step 5", title: "継続・追加提案", body: "月次レポートを顧客に共有しながら継続的な関係を維持します。効果が出た段階でAIO対策・MEO対策・ホームページリニューアルの追加提案を行うチャンスになります。" },
              ].map((item, i) => (
                <div key={item.step} style={{ display: "flex", gap: "20px", padding: "20px 0", borderTop: "1px solid #dde0e4" }}>
                  <div data-tone="dark" style={{ width: "36px", height: "36px", borderRadius: "50%", background: "#293540", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: "4px" }}>
                    <span style={{ color: "#ffffff", fontSize: "12px", fontWeight: 700 }}>{i + 1}</span>
                  </div>
                  <div>
                    <p style={{ fontSize: "11px", color: "#9ca3af", marginBottom: "4px", fontFamily: "var(--font-display)" }}>{item.step}</p>
                    <p style={{ fontFamily: "var(--font-serif)", fontSize: "16px", fontWeight: 700, color: "#333333", marginBottom: "6px" }}>{item.title}</p>
                    <p style={{ fontSize: "13px", color: "#374151", lineHeight: "1.8" }}>{item.body}</p>
                  </div>
                </div>
              ))}
              <div style={{ borderTop: "1px solid #dde0e4" }} />
            </div>
          </div>
        </section>

        {/* 関連ページ */}
        <section style={{ background: "#f0f1f2", padding: "64px 0" }}>
          <div style={{ maxWidth: "72rem", margin: "0 auto", padding: "0 32px" }}>
            <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "20px", fontWeight: 700, color: "#333333", marginBottom: "24px" }}><Phrase>関連ページ</Phrase></h2>
            <div className="grid md:grid-cols-3 gap-4">
              {[
                { href: "/agent", label: "販売代理店募集トップ" },
                { href: "/agent/web-design", label: "ホームページ制作代理店募集" },
                { href: "/agent/meo", label: "MEO対策代理店募集" },
                { href: "/agent/aio", label: "AIO対策代理店募集" },
                { href: "/agent/faq", label: "代理店募集FAQ" },
                { href: "/partner/referral", label: "取次店・紹介パートナー募集" },
              ].map((item) => (
                <Link key={item.href} href={item.href} style={{ display: "block", padding: "16px 20px", background: "#ffffff", border: "1px solid #dde0e4", textDecoration: "none", fontSize: "14px", color: "#333333", fontFamily: "var(--font-serif)", fontWeight: 600 }}>
                  {item.label} →
                </Link>
              ))}
            </div>
          </div>
        </section>

        <FaqSection items={faqItems} heading="SEO対策代理店募集についてよくある質問" bgColor="#ffffff" />
        <PageContactCTA
          heading="SEO対策代理店のご相談・お申し込み"
          body="Web集客商材を扱いたい方はお気軽にお問い合わせください。SEO施策・コンテンツ制作はサイプレスが全対応です。"
        />
      </main>
      <Footer />
    </>
  );
}
