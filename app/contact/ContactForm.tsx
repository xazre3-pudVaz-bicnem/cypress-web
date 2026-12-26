"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  CONTACT_DRAFT_KEY,
  CONTACT_EMAIL,
  CONTACT_MAILTO,
  LAST_PAGE_KEY,
  MAIN_TOPICS,
  OTHER_TOPICS,
  TRAINING_TYPES,
  isInquiryType,
  topicFromPath,
  type InquiryTypeValue,
} from "@/lib/contact";

type FormState = "idle" | "sending" | "success" | "error";

/** 選んだ用件に合わせた、書き方の例 */
const EXAMPLES: Partial<Record<InquiryTypeValue, string>> = {
  homepage: "例）10年前に作ったホームページを、スマートフォンで見やすく作り直したいです。",
  meo: "例）亀有で美容室をしています。Googleマップからの来店を増やしたいです。",
  seo: "例）「地域名＋業種」で検索しても、自社のサイトが出てきません。",
  aio: "例）ChatGPTで聞いたときに、競合の名前だけが出てきます。",
  sns: "例）Instagramの投稿が続きません。運用を手伝ってほしいです。",
  general: "例）紹介だけで続けてきましたが、新しいお客様を増やしたいです。何から始めるとよいですか。",
};

const noopSubscribe = () => () => {};
const readStored = (key: string) => {
  try {
    return sessionStorage.getItem(key) ?? "";
  } catch {
    return "";
  }
};
const readLastPage = () => readStored(LAST_PAGE_KEY);
const readDraft = () => readStored(CONTACT_DRAFT_KEY);

const inputClass =
  "w-full rounded-[10px] border border-[#c6cbd1] bg-white px-4 py-3 text-[16px] leading-[1.7] text-[var(--v2-ink)] placeholder-[#7a828c] outline-none transition-[border-color,box-shadow] duration-200 focus:border-[var(--v2-blue)] focus:shadow-[0_0_0_3px_rgba(9,111,200,0.16)]";
const labelClass = "mb-2 block text-[14px] font-bold leading-[1.6] text-[var(--v2-ink)]";

function Required() {
  return <span className="ml-2 inline-block rounded-[4px] bg-[#c8342b] px-1.5 py-0.5 text-[11px] font-bold leading-none text-white">必須</span>;
}

function Optional() {
  return <span className="ml-2 text-[12px] font-medium text-[var(--v2-ink-sub)]">任意</span>;
}

/**
 * initialType は Server Component 側で ?type= を読み取って渡す。
 * useSearchParams を使うとフォーム全体がクライアント描画になり、
 * 初回表示でローディングが挟まるため、サーバーで解決する。
 */
export default function ContactForm({ initialType }: { initialType?: string }) {
  const [state, setState] = useState<FormState>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  /** 自分で選び直した用件。選ぶまでは、開いたときの用件（?type= → 直前に見ていたページ → まだ決まっていない） */
  const [picked, setPicked] = useState<InquiryTypeValue | null>(null);
  const [form, setForm] = useState({ name: "", company: "", email: "", phone: "", url: "" });
  /** 自分で書いた内容。書くまでは、点検の結果など、はじめから入れておく文章（無ければ空） */
  const [written, setWritten] = useState<string | null>(null);
  const [shareConsent, setShareConsent] = useState(false);
  // ハニーポット。CSSで隠し、人間は入力しない前提のbot判定用フィールド。
  // 名前は、ブラウザの自動入力が埋めない語にする（website だと、人の送信まで bot とみなすおそれがある）。
  const [confirmNote, setConfirmNote] = useState("");
  const resultRef = useRef<HTMLDivElement>(null);

  const lastPage = useSyncExternalStore(noopSubscribe, readLastPage, () => "");
  const draft = useSyncExternalStore(noopSubscribe, readDraft, () => "");
  const message = written ?? draft;
  const fromUrl = initialType && isInquiryType(initialType) ? initialType : undefined;
  const type: InquiryTypeValue = picked ?? fromUrl ?? topicFromPath(lastPage) ?? "general";
  const isOther = OTHER_TOPICS.some((t) => t.value === type);
  const isTrainingInquiry = TRAINING_TYPES.has(type);

  // 送信のあとは、結果の文が見える位置まで動かす（長いフォームの下で押すと、結果が画面の外に出るため）
  useEffect(() => {
    if (state === "success" || state === "error") resultRef.current?.focus();
  }, [state]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState("sending");
    setErrorMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          message,
          type,
          page: lastPage,
          // 研修関連の種別を選んだ場合のみ、提携研修会社への情報共有の同意を送る。
          shareConsent: isTrainingInquiry && shareConsent,
          confirm_note: confirmNote,
        }),
      });

      const result = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };

      if (!res.ok || !result.ok) {
        setErrorMessage(result.error ?? `送信に失敗しました。お手数ですが ${CONTACT_EMAIL} まで直接ご連絡ください。`);
        setState("error");
        return;
      }

      try {
        sessionStorage.removeItem(CONTACT_DRAFT_KEY);
      } catch {
        // 保存を止めているブラウザーでは、消すものも無い
      }
      setState("success");
    } catch {
      setErrorMessage(`通信エラーが発生しました。電波状況をご確認のうえ再度お試しいただくか、${CONTACT_EMAIL} まで直接ご連絡ください。`);
      setState("error");
    }
  };

  if (state === "success") {
    return (
      <div ref={resultRef} tabIndex={-1} role="status" className="scroll-mt-28 py-6 outline-none">
        <span aria-hidden className="grid h-12 w-12 place-items-center rounded-full bg-[var(--v2-blue)] text-white">
          <svg width="20" height="20" viewBox="0 0 22 22" fill="none">
            <path d="M4 11l5 5L18 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <h2 className="mt-5 text-[22px] font-bold leading-[1.5] text-[var(--v2-ink)]">送信が完了しました</h2>
        <p className="mt-3 text-[15px] leading-[1.9] text-[#374151]">お問い合わせいただき、ありがとうございます。このあとの流れは、次のとおりです。</p>
        <ol className="mt-5 space-y-4">
          {[
            ["受付のメールが届きます", `${form.email} に、受け付けた内容の控えをお送りしました。届かないときは、迷惑メールのフォルダーもご確認ください。`],
            ["担当者がお返事します", `2営業日以内に、${form.phone.trim() ? "お電話かメール" : "メール"}でご連絡します。サイトのURLをいただいた場合は、拝見したうえでお返事します。`],
            ["進めるかどうかを決めていただきます", "ご提案の内容と金額を見て、合わなければお断りいただいて大丈夫です。"],
          ].map(([t, b], i) => (
            <li key={t} className="flex gap-4">
              <span aria-hidden className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[var(--v2-blue-pale)] text-[13px] font-bold text-[var(--v2-blue-deep)]">
                {i + 1}
              </span>
              <span>
                <span className="block text-[15px] font-bold leading-[1.8] text-[var(--v2-ink)]">{t}</span>
                <span className="mt-0.5 block text-[14px] leading-[1.9] text-[#374151] [overflow-wrap:anywhere]">{b}</span>
              </span>
            </li>
          ))}
        </ol>
        <p className="mt-7 text-[13px] leading-[1.9] text-[var(--v2-ink-sub)]">
          お急ぎのときや、メールが届かないときは、
          <a href={CONTACT_MAILTO} className="font-bold text-[var(--v2-blue)] underline underline-offset-4">
            {CONTACT_EMAIL}
          </a>
          までご連絡ください。
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-7">
      {/* ハニーポット。スクリーンリーダーからも外し、botのみが埋める想定。 */}
      <div aria-hidden="true" style={{ position: "absolute", left: "-9999px", opacity: 0 }}>
        <label htmlFor="confirm-note">確認用（入力しないでください）</label>
        <input id="confirm-note" name="confirm_note" type="text" tabIndex={-1} autoComplete="off" value={confirmNote} onChange={(e) => setConfirmNote(e.target.value)} />
      </div>

      <fieldset>
        <legend className={labelClass}>
          相談したいこと
          <Required />
        </legend>
        <div className="grid grid-cols-1 gap-2 min-[400px]:grid-cols-2">
          {MAIN_TOPICS.map((t) => (
            <label
              key={t.value}
              className="flex min-h-[48px] cursor-pointer items-center gap-2.5 rounded-[10px] border border-[#c6cbd1] bg-white px-3.5 py-2.5 text-[14px] font-bold leading-[1.5] text-[var(--v2-ink)] transition-colors duration-200 hover:border-[var(--v2-blue)] has-[:checked]:border-[var(--v2-blue)] has-[:checked]:bg-[var(--v2-blue-pale)] has-[:checked]:text-[var(--v2-blue-deep)] has-[:focus-visible]:shadow-[0_0_0_3px_rgba(9,111,200,0.3)]"
            >
              <input type="radio" name="topic" value={t.value} checked={type === t.value} onChange={() => setPicked(t.value)} className="h-4 w-4 shrink-0 accent-[var(--v2-blue)]" />
              {t.label}
            </label>
          ))}
        </div>
        <label className="mt-3 block">
          <span className="mb-1.5 block text-[13px] font-medium text-[var(--v2-ink-sub)]">そのほかのご用件（研修・創業・販売パートナー・採用など）</span>
          <select
            value={isOther ? type : ""}
            onChange={(e) => setPicked(isInquiryType(e.target.value) ? e.target.value : "general")}
            className={`${inputClass} appearance-none bg-[url('/images/v2/chevron-down.svg')] bg-[length:16px] bg-[position:right_16px_center] bg-no-repeat pr-11 ${isOther ? "border-[var(--v2-blue)] font-bold text-[var(--v2-blue)]" : ""}`}
          >
            <option value="">選ぶ</option>
            {OTHER_TOPICS.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </label>
      </fieldset>

      <div>
        <label htmlFor="contact-message" className={labelClass}>
          ご相談の内容
          <Optional />
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={draft ? 12 : 5}
          maxLength={5000}
          placeholder={EXAMPLES[type] ?? "ひとことで大丈夫です。書かずに送っていただくこともできます。"}
          value={message}
          onChange={(e) => setWritten(e.target.value)}
          className={`${inputClass} resize-y`}
        />
        <p className="mt-1.5 text-[13px] leading-[1.8] text-[var(--v2-ink-sub)]">
          {draft ? "点検の結果を入れてあります。書き足しても、消しても大丈夫です。" : "ひとことで大丈夫です。まとまっていなくても、こちらからお聞きします。"}
        </p>
      </div>

      <div>
        <label htmlFor="contact-url" className={labelClass}>
          ホームページ・Googleマップなどの URL
          <Optional />
        </label>
        <input id="contact-url" type="text" name="url" inputMode="url" autoComplete="url" autoCapitalize="none" spellCheck={false} maxLength={500} placeholder="例）https://example.com" value={form.url} onChange={handleChange} className={inputClass} />
        <p className="mt-1.5 text-[13px] leading-[1.8] text-[var(--v2-ink-sub)]">いただいた場合は、拝見したうえでお返事します。</p>
      </div>

      <div className="grid grid-cols-1 gap-x-5 gap-y-7 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className={labelClass}>
            お名前
            <Required />
          </label>
          <input id="contact-name" type="text" name="name" required maxLength={100} autoComplete="name" placeholder="山田 太郎" value={form.name} onChange={handleChange} className={inputClass} />
        </div>
        <div>
          <label htmlFor="contact-company" className={labelClass}>
            会社・お店の名前
            <Optional />
          </label>
          <input id="contact-company" type="text" name="company" maxLength={120} autoComplete="organization" placeholder="株式会社サンプル" value={form.company} onChange={handleChange} className={inputClass} />
        </div>
        <div>
          <label htmlFor="contact-email" className={labelClass}>
            メールアドレス
            <Required />
          </label>
          <input id="contact-email" type="email" name="email" required maxLength={254} autoComplete="email" placeholder="info@example.com" value={form.email} onChange={handleChange} className={inputClass} />
        </div>
        <div>
          <label htmlFor="contact-phone" className={labelClass}>
            電話番号
            <Optional />
          </label>
          <input id="contact-phone" type="tel" name="phone" maxLength={30} autoComplete="tel" placeholder="お電話での返信をご希望のとき" value={form.phone} onChange={handleChange} className={inputClass} />
        </div>
      </div>

      {isTrainingInquiry && (
        <div className="rounded-[14px] bg-[var(--v2-bg)] p-5">
          <p className="mb-3 text-[14px] font-bold text-[var(--v2-ink)]">提携研修会社への情報共有について</p>
          <label className="flex cursor-pointer items-start gap-3">
            <input type="checkbox" checked={shareConsent} onChange={(e) => setShareConsent(e.target.checked)} className="mt-1.5 h-4 w-4 shrink-0 accent-[var(--v2-blue)]" />
            <span className="text-[13px] leading-[1.9] text-[#374151]">
              お問い合わせ内容に応じて、提携する研修会社へ会社名、ご担当者名、連絡先、お問い合わせ内容を共有する場合があります。内容を確認し、同意します。
            </span>
          </label>
          <p className="mt-3 border-t border-[var(--v2-line)] pt-3 text-[12px] leading-[1.9] text-[var(--v2-ink-sub)]">
            同意いただかない場合、提携研修会社へ情報を共有することはありません。その場合も、株式会社サイプレスからのご返信は行います。当社は研修会社への紹介窓口で、助成金の申請代行は行っておらず、採択・支給を保証するものではありません。詳細は
            <Link href="/privacy-policy" className="text-[var(--v2-blue)] underline underline-offset-4">
              プライバシーポリシー
            </Link>
            をご確認ください。
          </p>
        </div>
      )}

      {state === "error" && errorMessage && (
        <div ref={resultRef} tabIndex={-1} role="alert" className="rounded-[10px] border border-[#FECACA] bg-[#FEF2F2] p-4 text-[14px] leading-[1.9] text-[#B91C1C] outline-none">
          {errorMessage}
        </div>
      )}

      <div>
        <button
          type="submit"
          disabled={state === "sending"}
          className="flex min-h-[56px] w-full items-center justify-center gap-3 rounded-full bg-[var(--v2-blue)] px-6 py-4 text-[16px] font-bold text-white transition-[background-color,opacity] duration-300 hover:bg-[#075a9f] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {state === "sending" ? (
            <>
              <svg className="animate-spin" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
                <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="2" strokeDasharray="28" strokeDashoffset="10" />
              </svg>
              送信しています
            </>
          ) : (
            "この内容で送る（無料）"
          )}
        </button>
        <p className="mt-4 text-[13px] leading-[1.9] text-[var(--v2-ink-sub)]">
          いただいた個人情報は、お問い合わせへの対応だけに使い、ご本人の同意なく第三者に渡すことはありません（
          <Link href="/privacy-policy" className="text-[var(--v2-blue)] underline underline-offset-4">
            プライバシーポリシー
          </Link>
          ）。フォームがうまく動かないときは、
          <a href={CONTACT_MAILTO} className="text-[var(--v2-blue)] underline underline-offset-4">
            {CONTACT_EMAIL}
          </a>
          までご連絡ください。
        </p>
      </div>
    </form>
  );
}
