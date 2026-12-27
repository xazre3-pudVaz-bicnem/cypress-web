"use client";

import Link from "next/link";
import { useEffect } from "react";
import Logo from "@/components/brand/Logo";
import { CONTACT_EMAIL, CONTACT_MAILTO } from "@/lib/contact";

/**
 * ページの表示中に問題が起きたときの画面（2026-12-27。これが無いと、Next.js の英語だけの画面になる）。
 * 通信が途中で切れたときや、サイトの更新の直後に開いたままのページで起きることがある。読み込み直すと直ることが多い。
 * 全部のページに読み込まれるファイルなので、ヘッダー・フッターなどの大きな部品は読み込まない。
 */
export default function ErrorPage({ error }: { error: Error & { digest?: string } }) {
  useEffect(() => {
    console.error(error);
    // 長いページの途中で切り替わると、画面の位置が下に残って、この案内が見えない。先頭に戻す
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [error]);
  return (
    <main className="v2">
      <section
        className="relative flex min-h-[100svh] flex-col items-center justify-center px-[var(--v2-gutter)] py-24 text-center text-white"
        style={{ background: "var(--v2-blue)" }}
        data-tone="dark"
      >
        <Link href="/" aria-label="Cypress トップページ" className="mb-12 text-[20px]">
          <Logo tone="white" />
        </Link>
        <h1 className="text-[clamp(24px,3vw,40px)] font-bold leading-[1.5] text-white">
          <span className="inline-block">ページを</span>
          <span className="inline-block">表示できませんでした</span>
        </h1>
        <p className="mx-auto mt-6 max-w-md text-[14px] font-semibold leading-[2]">
          通信の状態や、サイトの更新の直後などで、うまく表示できなかった可能性があります。読み込み直すと、表示できることがあります。
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-white px-8 text-[14px] font-bold text-[var(--v2-blue)]"
          >
            もう一度読み込む
          </button>
          <Link href="/" className="inline-flex min-h-12 items-center justify-center rounded-full border border-white px-8 text-[14px] font-bold text-white">
            トップページへ
          </Link>
        </div>
        <p className="mt-10 text-[13px] font-semibold leading-[2]">
          くり返し表示されるときは、
          <a href={CONTACT_MAILTO} className="inline-block underline underline-offset-4">
            {CONTACT_EMAIL}
          </a>
          へお知らせください。
        </p>
      </section>
    </main>
  );
}
