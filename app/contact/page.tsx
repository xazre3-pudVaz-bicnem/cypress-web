import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import {
  CONTACT_EMAIL,
  CONTACT_HOURS,
  CONTACT_MAILTO,
  CONTACT_REPLY_TIME,
} from "@/lib/contact";
import ContactForm from "./ContactForm";

import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import { Phrase } from "@/components/ui/Phrase";
export const metadata: Metadata = {
  title: "お問い合わせ・無料相談｜株式会社サイプレス",
  description:
    "ホームページ制作・Googleマップ（MEO）・SEO・AIO・SNSのご相談は、こちらのフォームからどうぞ。用件を選んで、お名前とメールアドレスだけで送れます。相談とお見積りは無料、2営業日以内にお返事します。",
  keywords: ["お問い合わせ", "MEO相談", "SEO相談", "AI活用相談", "株式会社サイプレス"],
  alternates: { canonical: "https://www.cypress-all.co.jp/contact" },
};

const INFO: { label: string; value: string; href?: string }[] = [
  { label: "メールアドレス", value: CONTACT_EMAIL, href: CONTACT_MAILTO },
  { label: "所在地", value: "東京都葛飾区亀有3-16-14-201" },
  { label: "対応時間", value: CONTACT_HOURS },
  { label: "返信目安", value: CONTACT_REPLY_TIME },
];

const STEPS = [
  { title: "フォームを送る", body: "受け付けた内容の控えが、メールで届きます。" },
  { title: "担当者がお返事する", body: "2営業日以内に、メールでお返事します。お電話をご希望のときは、番号をご記入ください。" },
  { title: "ご提案とお見積り", body: "いまの状況をお聞きして、必要なことだけをご提案します。合わなければ、お断りいただいて大丈夫です。" },
];

const FAQS = [
  {
    q: "何を書けばよいか分かりません。",
    a: "用件で「まだ決まっていない」を選び、内容は空のままで送っていただいて大丈夫です。業種・地域・いま困っていることは、こちらからお聞きします。",
  },
  {
    q: "ホームページをまだ持っていません。",
    a: "お持ちでない段階のご相談もお受けしています。URLの欄は空のままで送ってください。",
  },
  {
    q: "相談は有料ですか？",
    a: "いいえ、初回のご相談は無料です。費用が発生するのはサービスをご契約いただいた場合のみです。",
  },
  {
    q: "相談後、必ず契約しなければなりませんか？",
    a: "いいえ、ご提案後にご納得いただけなければ、遠慮なくお断りください。押し売りや強引な営業は一切行いません。",
  },
  {
    q: "返信はどのくらいかかりますか？",
    a: "通常2営業日以内にご連絡いたします。お急ぎの場合はその旨をお問い合わせ内容にご記載ください。",
  },
];

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  // 研修ページのCTAから /contact?type=xxx で遷移した場合に問い合わせ種別を自動選択する。
  const sp = await searchParams;
  const raw = sp.type;
  const typeParam = typeof raw === "string" ? raw : undefined;

  return (
    <>
      <Header />
      <main style={{ background: "#FFFFFF", minHeight: "100vh" }}>
        {/* Hero */}
        <section data-page-hero className="pt-32 pb-16" style={{ background: "#FFFFFF" }}>
          <div className="max-w-6xl mx-auto px-6">
            <BreadcrumbJsonLd items={[{ name: "ホーム", href: "/" }, { name: "お問い合わせ" }]} />
            <nav className="flex items-center gap-2 text-[12px] text-[#6B7280] mb-8">
              <Link href="/" className="hover:text-[#333333] transition-colors">
                ホーム
              </Link>
              <span style={{ color: "#9CA3AF" }}>/</span>
              <span style={{ color: "#333333" }}>お問い合わせ</span>
            </nav>
            <p>Contact</p>
            <h1
              className="font-black text-[#333333] leading-tight tracking-tight mb-5"
              style={{ fontSize: "clamp(28px, 4vw, 52px)" }}
            >
              <Phrase>お問い合わせ</Phrase>
            </h1>
            <p className="text-[#374151] text-base leading-relaxed max-w-xl">
              用件を選んで、お名前とメールアドレスだけで送れます。相談とお見積りは無料です。2営業日以内にお返事します。
            </p>
          </div>
        </section>

        {/* Main Content */}
        <section className="pt-8 pb-24 md:pt-14 max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-[1fr_320px] gap-10">
            {/* Form */}
            <ScrollReveal>
              <div
                id="form"
                className="scroll-mt-24 rounded-[20px] border border-[var(--v2-line)] bg-white p-5 sm:p-8 md:p-10"
              >
                <h2 className="mb-7 text-[20px] font-bold text-[#333333] md:text-[22px]"><Phrase>お問い合わせフォーム</Phrase></h2>
                <ContactForm initialType={typeParam} />
              </div>
            </ScrollReveal>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Handshake image — trust visual */}
              <div className="relative hidden overflow-hidden rounded-[16px] lg:block" style={{ height: "240px" }}>
                <Image
                  src="/images/v2/b-support.jpg"
                  alt="ヘッドセットと吹き出しの立体イラスト（サポートのイメージ）"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 320px"
                />
              </div>

              {/* Contact Info */}
              <ScrollReveal delay={0.1}>
                <div
                  className="rounded-[16px] p-6"
                  style={{
                    background: "#f0f1f2",
                  }}
                >
                  <h3
                    className="font-bold text-[#333333] text-sm mb-5 pb-4"
                    style={{ borderBottom: "1px solid #dde0e4" }}
                  >
                    <Phrase>連絡先情報</Phrase>
                  </h3>
                  <div className="space-y-4">
                    {INFO.map((item) => (
                      <div key={item.label}>
                        <p className="text-[#9CA3AF] text-[10px] tracking-wider uppercase mb-1">
                          {item.label}
                        </p>
                        {item.href ? (
                          <a
                            href={item.href}
                            className="text-sm underline underline-offset-4 transition-colors hover:text-[#333333]"
                            style={{ color: "#333333", fontWeight: 500 }}
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className="text-[#374151] text-sm">{item.value}</p>
                        )}
                      </div>
                    ))}
                  </div>
                  <a
                    href={CONTACT_MAILTO}
                    className="mt-5 flex items-center justify-center gap-2 w-full py-3 text-[13px] font-medium transition-all hover:bg-[#293540] hover:text-white"
                    style={{ border: "1px solid #333333", color: "#333333" }}
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
                    </svg>
                    メールで問い合わせる
                  </a>
                </div>
              </ScrollReveal>

              {/* お返事までの流れ */}
              <ScrollReveal delay={0.15}>
                <div className="rounded-[16px] bg-[var(--v2-bg)] p-6">
                  <h3 className="mb-4 border-b border-[var(--v2-line)] pb-4 text-[14px] font-bold text-[#333333]"><Phrase>お返事までの流れ</Phrase></h3>
                  <ol className="space-y-4">
                    {STEPS.map((s, i) => (
                      <li key={s.title} className="flex gap-3">
                        <span aria-hidden className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[var(--v2-blue)] text-[12px] font-bold text-white">
                          {i + 1}
                        </span>
                        <span>
                          <span className="block text-[14px] font-bold leading-[1.7] text-[#333333]">{s.title}</span>
                          <span className="mt-0.5 block text-[13px] leading-[1.8] text-[#374151]">{s.body}</span>
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section
          className="py-20"
          style={{ background: "#f0f1f2", borderTop: "1px solid #dde0e4" }}
        >
          <div className="max-w-6xl mx-auto px-6">
            <h2
              className="font-bold text-[#333333] text-lg mb-10 pb-6"
              style={{ borderBottom: "1px solid #dde0e4" }}
            >
              <Phrase>よくある質問</Phrase>
            </h2>
            <div className="space-y-0">
              {FAQS.map((faq, i) => (
                <div
                  key={faq.q}
                  className="py-6"
                  style={{
                    borderBottom: i < FAQS.length - 1 ? "1px solid #dde0e4" : "none",
                  }}
                >
                  <p className="font-medium text-[#333333] text-sm mb-3">
                    Q. {faq.q}
                  </p>
                  <p className="text-[#374151] text-sm leading-relaxed">
                    A. {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
