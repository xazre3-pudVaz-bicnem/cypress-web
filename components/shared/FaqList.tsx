"use client";

import { useState } from "react";
import { Chunks } from "@/components/ui/Chunks";

interface Props {
  /** 質問は、文節に区切ったもの。回答は、最後の文節とその前（components/shared/FaqSection.tsx が、サーバー側で区切って渡す） */
  items: { parts: string[]; a: [string, string] }[];
}

/**
 * よくある質問の一覧（開閉するところだけを画面側で動かす）。
 * 回答は閉じていても HTML に残し（検索エンジン・AI が読めるように）、高さのアニメーションだけで開閉する。
 */
export default function FaqList({ items }: Props) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <ul className="border-t" style={{ borderColor: "var(--v2-line)" }}>
      {items.map((item, i) => {
        const expanded = open === i;
        return (
          <li key={i} className="border-b" style={{ borderColor: "var(--v2-line)" }}>
            <h3>
              <button
                type="button"
                aria-expanded={expanded}
                className="group flex w-full items-start gap-4 py-6 text-left"
                onClick={() => setOpen(expanded ? null : i)}
              >
                <span className="v2-display mt-0.5 text-[18px] text-[var(--v2-blue)]">Q</span>
                <span className="flex-1 text-[15px] font-bold leading-[1.7] tracking-[0.02em] transition-colors group-hover:text-[var(--v2-blue)] md:text-[17px]">
                  <Chunks parts={item.parts} />
                </span>
                <span
                  aria-hidden
                  className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full text-white transition-transform duration-500"
                  style={{ background: "var(--v2-blue)", transform: expanded ? "rotate(45deg)" : "none" }}
                >
                  <svg width="11" height="11" viewBox="0 0 12 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                    <path d="M6 1v10M1 6h10" />
                  </svg>
                </span>
              </button>
            </h3>
            {/* 閉じている回答も検索エンジンが読めるよう、HTMLには常に含めて高さだけ0にする */}
            <div
              className="grid transition-[grid-template-rows] duration-500"
              style={{ gridTemplateRows: expanded ? "1fr" : "0fr", transitionTimingFunction: "cubic-bezier(0.22,1,0.36,1)" }}
            >
              <div className="overflow-hidden">
                <p className="pb-7 pl-8 pr-11 text-[14px] font-medium leading-[2] text-[var(--v2-ink-sub)]" style={{ overflowWrap: "anywhere" }}>
                  {item.a[0]}
                  {item.a[1] && <span className="ib">{item.a[1]}</span>}
                </p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
