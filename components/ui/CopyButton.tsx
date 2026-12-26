"use client";

import { useEffect, useRef, useState } from "react";

/** 例文などの文章を、押すだけで写せるボタン。写せない端末では、選んで写してもらうよう伝える */
export default function CopyButton({ text, label, idle = "コピー" }: { text: string; /** 読み上げに使う、何を写すか */ label: string; /** 押す前のボタンの文字 */ idle?: string }) {
  const [state, setState] = useState<"idle" | "done" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setState("done");
    } catch {
      setState("failed");
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setState("idle"), 4000);
  }

  return (
    <>
      <button
        type="button"
        onClick={copy}
        aria-label={label}
        className="inline-flex min-h-[40px] shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-[var(--v2-blue)] bg-white px-4 text-[13px] font-bold text-[var(--v2-blue)] transition-colors hover:bg-[var(--v2-blue-pale)] hover:text-[var(--v2-blue-deep)]"
      >
        <svg aria-hidden width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          {state === "done" ? <path d="m2.5 7.5 3 3 6-7" /> : <path d="M4.5 4.5v-3h8v8h-3M1.5 4.5h8v8h-8z" />}
        </svg>
        {state === "done" ? "コピーしました" : idle}
      </button>
      <span role="status" className={state === "failed" ? "text-[12px] leading-[1.7] text-[var(--v2-ink-sub)]" : "sr-only"}>
        {state === "done" && "コピーしました"}
        {state === "failed" && "コピーできませんでした。文章を長押しして選んでください"}
      </span>
    </>
  );
}
