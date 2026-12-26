"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** 組み立てを後回しにしている区画（app/globals.css の「画面外の描画を省く」と同じ選び方） */
const SELECTOR = ".cy-deferred, main > [data-page-hero] ~ :nth-child(n + 4)";

/**
 * スマホなどで後回しにした区画を、読み込みが終わってから、手の空いたときに上から1つずつ組み立てておく。
 * 速くスクロールしても区画が白いまま見えることがなく、ページの途中へのリンクもすぐに飛べる。
 * まとめて組み立てると、そのあいだに押したボタンの反応が遅れるので、1回に1区画だけにする。
 */
export default function IdlePaint() {
  const pathname = usePathname();

  useEffect(() => {
    if (!window.matchMedia("(pointer: coarse)").matches) return;
    if (document.documentElement.classList.contains("cv-off")) return;

    let stopped = false;
    let timer = 0;
    let idle = 0;
    const hasIdle = "requestIdleCallback" in window; // Safari には無い
    const whenIdle = (fn: () => void) => {
      if (stopped) return;
      if (hasIdle) idle = window.requestIdleCallback(fn, { timeout: 2000 });
      else timer = window.setTimeout(fn, 120);
    };

    const start = () => {
      const rest = Array.from(document.querySelectorAll<HTMLElement>(SELECTOR));
      const step = () => {
        const el = rest.shift();
        if (!el) return;
        // もう通り過ぎた区画の高さを変えると、いま読んでいる所が動く。上にある区画はブラウザに任せる
        if (el.getBoundingClientRect().bottom > 0) el.style.contentVisibility = "visible";
        // 組み立ては次のコマで行われるので、それが済んでから次へ進む
        requestAnimationFrame(() => whenIdle(step));
      };
      whenIdle(step);
    };
    const onLoad = () => {
      timer = window.setTimeout(start, 800);
    };
    if (document.readyState === "complete") onLoad();
    else window.addEventListener("load", onLoad, { once: true });

    return () => {
      stopped = true;
      window.removeEventListener("load", onLoad);
      window.clearTimeout(timer);
      if (hasIdle) window.cancelIdleCallback(idle);
    };
  }, [pathname]);

  return null;
}
