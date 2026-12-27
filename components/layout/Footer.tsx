import type { CSSProperties } from "react";
import Link from "next/link";
import { BUSINESSES, COMPANY, COMPANY_ADDRESS_WITH_POSTAL } from "@/lib/company";
import { CONTACT_EMAIL, CONTACT_MAILTO } from "@/lib/contact";
import Logo from "@/components/brand/Logo";
import MotionToggle from "@/components/motion/MotionToggle";
import PageTopButton from "@/components/layout/PageTopButton";
import { Phrase } from "@/components/ui/Phrase";
import { H } from "@/lib/data/meoGuides/common";

// ─── Types ──────────────────────────────────────────────────────────────────

interface FooterLink {
  href: string;
  label: string;
  /** 別サイト（軽貨物・太陽光）へのリンク。新しいタブで開く */
  external?: boolean;
}

interface FooterSection {
  heading: string;
  links: FooterLink[];
}

// ─── Data ────────────────────────────────────────────────────────────────────

const COL_COMPANY: FooterSection[] = [
  {
    heading: "会社情報",
    links: [
      { href: "/company/about-cypress", label: "サイプレスとは" },
      { href: "/company/profile", label: "会社概要" },
      { href: "/company/message", label: "代表挨拶" },
      { href: "/company/philosophy", label: "企業理念" },
      { href: "/company/history", label: "沿革" },
      { href: "/business", label: "事業内容" },
      { href: "/cases", label: "支援事例" },
      { href: "/recruit", label: "採用情報" },
    ],
  },
  {
    heading: "事業内容",
    links: [
      { href: "/services/meo", label: "MEO対策" },
      { href: "/services/seo", label: "SEO対策" },
      { href: "/services/aio", label: "AIO対策" },
      { href: "/services/web-design", label: "Web制作" },
      { href: "/services/sns", label: "SNS運用" },
      { href: "/services/ai", label: "AI活用" },
      // Webマーケティング以外の事業（専用サイトで運営）
      ...BUSINESSES.filter((b) => b.external).map((b) => ({ href: b.href, label: `${b.name} ↗`, external: true })),
    ],
  },
];

const COL_AGENT: FooterSection[] = [
  {
    heading: "販売代理店募集",
    links: [
      { href: "/agent", label: "代理店募集トップ" },
      { href: "/agent/web-design", label: "ホームページ制作の代理店" },
      { href: "/agent/meo", label: "MEO対策代理店" },
      { href: "/agent/seo", label: "SEO対策代理店" },
      { href: "/agent/aio", label: "AIO対策代理店" },
      { href: "/agent/faq", label: "代理店FAQ" },
    ],
  },
  {
    heading: "パートナー",
    links: [
      { href: "/partner/referral", label: "取次店・紹介パートナー" },
      { href: "/training/reskilling-subsidy", label: "研修導入相談" },
    ],
  },
];

const COL_SEO_MEO: FooterSection[] = [
  {
    heading: "SEO対策",
    links: [
      { href: "/seo", label: "SEOの始め方" },
      { href: "/seo/seo-audit", label: "無料のSEO診断" },
      { href: "/seo/keyword-research", label: "キーワードの選び方" },
      { href: "/seo/content-seo", label: "検索されるページの書き方" },
      { href: "/seo/internal-seo", label: "題名・見出し・リンク" },
      { href: "/seo/page-speed", label: "表示の速さ" },
      { href: "/seo/search-console", label: "Search Consoleの使い方" },
    ],
  },
  {
    heading: "MEO対策",
    links: [
      { href: "/meo", label: "MEO対策とは" },
      { href: "/meo/meo-audit", label: "無料のMEO診断" },
      { href: "/meo/google-business-profile", label: "登録とオーナー確認" },
      { href: "/meo/ranking", label: "順位が上がらないとき" },
      { href: "/meo/review-request", label: "口コミの頼み方" },
      { href: "/meo/review-management", label: "口コミの返信の例文" },
      { href: "/meo/choose-agency", label: "会社の選び方" },
    ],
  },
];

const COL_AIO_AI: FooterSection[] = [
  {
    heading: "AIの検索（AIO）",
    links: [
      { href: "/aio", label: "AI検索対策（AIO）とは" },
      { href: "/aio/google-ai-optimization-guide", label: "Googleの公式ガイドの要点" },
      { href: "/aio/chatgpt", label: "ChatGPTの検索に載る条件" },
      { href: "/aio/ai-overview", label: "AIによる概要とAIモード" },
      { href: "/aio/search-console-ai-report", label: "AIの表示回数の調べ方" },
      { href: "/seo/structured-data", label: "構造化データの種類と書き方" },
      { href: "/aio/llms-txt", label: "llms.txtは要るか" },
    ],
  },
  {
    heading: "ホームページ・AI",
    links: [
      { href: "/web-design", label: "ホームページの作り方" },
      { href: "/web-design/renewal", label: "リニューアル" },
      { href: "/web-design/corporate-site", label: "会社のホームページ" },
      { href: "/web-design/recruit-site", label: "採用サイト" },
      { href: "/web-design/maintenance", label: "保守と点検" },
      { href: "/web-design/food-tax-2027", label: "食品の消費税1%と価格の直し方" },
      { href: "/ai", label: "AI活用の始め方" },
      { href: "/services", label: "サービスの一覧" },
    ],
  },
];

const COL_INDUSTRIES: FooterSection[] = [
  {
    heading: "業種別の集客（店舗・医療）",
    links: [
      { href: "/industries", label: "業種別の集客ときまり" },
      { href: "/industries/restaurant", label: "飲食店" },
      { href: "/industries/beauty", label: "美容室・理容室" },
      { href: "/industries/nail-salon", label: "ネイル・まつげ・エステ" },
      { href: "/industries/osteopathic", label: "整骨院・鍼灸院・整体" },
      { href: "/industries/clinic", label: "クリニック・歯科医院" },
      { href: "/industries/pet-shop", label: "ペットサロン・ホテル" },
      { href: "/industries/local-store", label: "小売店・地域の店" },
    ],
  },
  {
    heading: "対応エリア",
    links: [
      { href: "/area", label: "訪問できる地域と進め方" },
      { href: "/area/katsushika", label: "葛飾区の集客の相談先" },
      { href: "/area/katsushika/web-design", label: "葛飾区のホームページ制作" },
      { href: "/area/katsushika/web-design-subsidy", label: "葛飾区のホームページ作成費補助" },
      { href: "/area/katsushika/start-business", label: "葛飾区で創業する人へ" },
      { href: "/area/tokyo", label: "東京23区のホームページ補助金" },
      { href: "/area/chiba", label: "松戸市・柏市の補助金" },
      { href: "/area/saitama", label: "三郷・越谷・川口・草加の補助金" },
    ],
  },
];

const COL_COLUMN_GUIDE: FooterSection[] = [
  {
    heading: "コラム・ブログ",
    links: [
      { href: "/column", label: "専門コラム一覧" },
      { href: "/column/category/industries", label: "業種ごとの集客" },
      { href: "/column/category/local-seo", label: "地域ごとの集客" },
      { href: "/column/category/web-marketing", label: "集客の進め方と選び方" },
      { href: "/blog", label: "ブログ" },
      { href: "/news", label: "お知らせ" },
    ],
  },
  {
    heading: "お悩みから探す",
    links: [
      { href: "/services/getting-started", label: "何から始めるか（12週間の計画）" },
      { href: "/problems/no-inquiries", label: "問い合わせが来ない" },
      { href: "/problems/google-not-showing", label: "検索に出てこない" },
      { href: "/problems/ranking", label: "順位が上がらない・下がった" },
      { href: "/meo/not-showing", label: "地図に表示されない" },
      { href: "/meo/store-marketing", label: "お店の集客の始め方" },
      { href: "/services/budget", label: "予算の決め方" },
      { href: "/services/choosing-company", label: "集客の会社の選び方" },
    ],
  },
];

const COL_KNOWLEDGE: FooterSection[] = [
  {
    heading: "道具・調べもの",
    links: [
      { href: "/checklist/website-launch", label: "公開前のチェックリスト" },
      { href: "/sns/post-planning", label: "SNSの投稿の計画表" },
      { href: "/sns/line-official", label: "LINE公式アカウントの始め方" },
      { href: "/ai/prompt-design", label: "AIへの指示の文の見本" },
      { href: "/seo/ads-vs-seo", label: "広告とSEOの使い分け" },
      { href: "/meo/meo-vs-seo", label: "MEOとSEOの違い" },
      { href: "/glossary", label: "用語集" },
      { href: "/process", label: "ご相談の流れ" },
    ],
  },
  {
    heading: "業種別の集客（住まい・教室・専門職）",
    links: [
      { href: "/industries/construction", label: "建設業・工務店" },
      { href: "/industries/renovation", label: "リフォーム会社" },
      { href: "/industries/plumbing", label: "水道・設備の会社" },
      { href: "/industries/cleaning", label: "清掃・ハウスクリーニング" },
      { href: "/industries/real-estate", label: "不動産会社" },
      { href: "/industries/school", label: "学習塾・教室" },
      { href: "/industries/professional-service", label: "士業・専門家" },
    ],
  },
];

// ─── Sub-components ──────────────────────────────────────────────────────────

function FooterLinkItem({ href, label, external }: FooterLink) {
  const cls = "text-[12px] font-medium leading-[1.6] text-white/60 transition-colors duration-300 hover:text-white";
  return (
    <li>
      {external ? (
        <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
          <Phrase>{label}</Phrase>
          <span className="sr-only">（別サイトが開きます）</span>
        </a>
      ) : (
        // 80本近いリンクを、フッターが見えたときに一度に先読みしない
        <Link href={href} prefetch={false} className={cls}>
          <Phrase>{label}</Phrase>
        </Link>
      )}
    </li>
  );
}

function FooterColumn({ sections }: { sections: FooterSection[] }) {
  return (
    <div className="min-w-0 space-y-9">
      {sections.map((sec) => (
        <div key={sec.heading}>
          <p className="text-[14px] font-bold text-white">
            <Phrase>{sec.heading}</Phrase>
          </p>
          <ul className="mt-4 space-y-2.5">
            {sec.links.map((l) => (
              <FooterLinkItem key={l.href} {...l} />
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

// ─── Main component ──────────────────────────────────────────────────────────

/**
 * サイト共通フッター（2026-10 デザイン刷新）。濃紺の地に、会社情報（NAP）と全ページへの導線を並べる。
 * 電話番号はサイト上に載せない方針のため、連絡先はフォームとメールのみ。
 */
export default function Footer() {
  return (
    <footer
      className="v2 cy-deferred relative text-white"
      style={{ background: "var(--v2-navy)", "--cy-deferred-size": "1100px" } as CSSProperties}
    >
      <div className="mx-auto max-w-[1440px] px-[var(--v2-gutter)] pb-10 pt-16 md:pt-20">
        <div className="flex items-center justify-between gap-6">
          <Link href="/" aria-label="Cypress（株式会社サイプレス）トップページ" className="text-[22px] md:text-[26px]">
            <Logo tone="white" />
          </Link>
          <PageTopButton />
        </div>
        <hr className="my-10 border-white/10 md:my-14" />

        <div className="grid gap-14 lg:grid-cols-[minmax(240px,1fr)_3.4fr] lg:gap-16">
          <div>
            <p className="text-[14px] font-bold">{COMPANY.name}</p>
            <p className="mt-3 text-[12px] font-medium leading-[1.9] text-white/60">
              MEO・SEO・AIO・ホームページ制作で、
              <br />
              <Phrase>地域の会社のWeb集客を支援するマーケティングカンパニー。</Phrase>
            </p>
            <dl className="mt-6 space-y-2 text-[12px] font-medium leading-[1.7] text-white/60">
              <div>
                <dt className="sr-only">所在地</dt>
                <dd>{COMPANY_ADDRESS_WITH_POSTAL}</dd>
              </div>
              <div>
                <dt className="sr-only">メール</dt>
                <dd>
                  <a href={CONTACT_MAILTO} className="underline-offset-4 transition-colors hover:text-white hover:underline">
                    {CONTACT_EMAIL}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="sr-only">設立</dt>
                <dd>設立：{COMPANY.founded}</dd>
              </div>
            </dl>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2.5 rounded-full px-5 py-2.5 text-[13px] font-bold text-white transition-colors duration-300 hover:bg-white hover:text-[var(--v2-blue)]"
                style={{ background: "var(--v2-blue)" }}
              >
                <svg aria-hidden width="16" height="16" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M3 4h14a1.5 1.5 0 0 1 1.5 1.5v9A1.5 1.5 0 0 1 17 16H3a1.5 1.5 0 0 1-1.5-1.5v-9A1.5 1.5 0 0 1 3 4zm.6 1.8L10 10.4l6.4-4.6z" />
                </svg>
                お問い合わせ
              </Link>
            </div>
          </div>

          <nav aria-label="サイトマップ" className="grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 xl:grid-cols-7">
            <FooterColumn sections={COL_COMPANY} />
            <FooterColumn sections={COL_AGENT} />
            <FooterColumn sections={COL_SEO_MEO} />
            <FooterColumn sections={COL_AIO_AI} />
            <FooterColumn sections={COL_INDUSTRIES} />
            <FooterColumn sections={COL_COLUMN_GUIDE} />
            <FooterColumn sections={COL_KNOWLEDGE} />
          </nav>
        </div>

        <div className="mt-16 flex flex-col gap-6 border-t border-white/10 pt-8 md:flex-row md:items-center md:justify-between">
          <MotionToggle tone="light" />
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[12px] font-medium text-white/60">
            <Link href="/privacy-policy" className="transition-colors hover:text-white">
              プライバシーポリシー
            </Link>
            <Link href="/sitemap" className="transition-colors hover:text-white">
              サイトマップ
            </Link>
            {/* Googleの代理店向けのきまりで、お客様の目に留まる場所に置くよう求められている案内。外さない（/services/meo にもある） */}
            <a href={H.thirdTips.href} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">
              <Phrase>Googleマップの管理を会社に頼む前に（Googleの案内）</Phrase>
              <span className="sr-only">（別サイトが開きます）</span>
            </a>
            <p>© 2026 {COMPANY.nameEn}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
