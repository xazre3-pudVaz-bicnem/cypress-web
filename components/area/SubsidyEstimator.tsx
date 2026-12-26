"use client";

import { useId, useState } from "react";
import { HP_SUBSIDY, subsidyFor } from "@/lib/data/katsushikaPrograms";

const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;
/** 全角の数字・カンマ・「円」が入っていても読む */
const parse = (s: string) => Number(s.normalize("NFKC").replace(/[^\d]/g, "")) || 0;

const inputClass =
  "w-full rounded-[10px] border border-[#c6cbd1] bg-white px-4 py-3 text-right text-[16px] leading-[1.5] outline-none transition-[border-color,box-shadow] duration-200 focus:border-[var(--v2-blue)] focus:shadow-[0_0_0_3px_rgba(9,111,200,0.16)]";

/** ホームページ作成費補助の目安の計算（区の手引きの割合と上限で計算する。送信はしない） */
export default function SubsidyEstimator() {
  const id = useId();
  const [site, setSite] = useState("");
  const [multi, setMulti] = useState(false);
  const [shop, setShop] = useState("");
  const [video, setVideo] = useState("");

  const { caps } = HP_SUBSIDY;
  const siteCost = parse(site);
  const parts = [
    { label: multi ? "ホームページ（外国語にも対応）" : "ホームページ（日本語のみ）", cost: siteCost, cap: multi ? caps.multilingual : caps.japanese },
    { label: "ECサイトの新規構築", cost: parse(shop), cap: caps.shop },
    { label: "PR動画の作成・掲載", cost: parse(video), cap: caps.video },
  ].map((p) => ({ ...p, subsidy: siteCost > 0 ? subsidyFor(p.cost, p.cap) : 0 }));
  const total = parts.reduce((s, p) => s + p.subsidy, 0);
  const cost = parts.reduce((s, p) => s + p.cost, 0);

  const field = (key: string, label: string, value: string, set: (v: string) => void, note?: string) => (
    <div>
      <label htmlFor={`${id}-${key}`} className="block text-[14px] font-bold leading-[1.6]">
        {label}
        {note && <span className="ml-2 text-[12px] font-medium text-[var(--v2-ink-sub)]">{note}</span>}
      </label>
      <span className="mt-1.5 flex items-center gap-2">
        <input
          id={`${id}-${key}`}
          inputMode="numeric"
          autoComplete="off"
          placeholder="0"
          value={value}
          onChange={(e) => set(e.target.value)}
          onBlur={() => set(parse(value) ? parse(value).toLocaleString("ja-JP") : "")}
          className={inputClass}
        />
        <span className="shrink-0 text-[14px]">円</span>
      </span>
    </div>
  );

  return (
    <div className="grid overflow-hidden rounded-[16px] border border-[var(--v2-line)] bg-white md:grid-cols-[1.1fr_1fr]">
      <div className="space-y-5 p-5 sm:p-7">
        <p className="text-[13px] leading-[1.9] text-[var(--v2-ink-sub)]">金額は、消費税を抜いた制作の委託費で入れてください。</p>
        {field("site", "ホームページを作る費用", site, setSite)}
        <label className="flex cursor-pointer items-start gap-3 text-[14px] leading-[1.7]">
          <input type="checkbox" checked={multi} onChange={(e) => setMulti(e.target.checked)} className="mt-1 h-4 w-4 accent-[var(--v2-blue)]" />
          日本語のほかに、外国語でもページを作る
        </label>
        {field("shop", "ECサイトを新しく作る費用", shop, setShop, "同時に作るときだけ")}
        {field("video", "PR動画を作って載せる費用", video, setVideo, "同時に作るときだけ")}
      </div>
      <div className="flex flex-col justify-center bg-[var(--v2-blue-pale)] p-5 sm:p-7" aria-live="polite">
        <p className="text-[13px] font-bold">補助の目安</p>
        <p className="mt-1 text-[clamp(30px,4.4vw,46px)] font-bold leading-[1.2] text-[var(--v2-blue-deep)]">{yen(total)}</p>
        {siteCost > 0 ? (
          <dl className="mt-4 space-y-2 border-t border-[var(--v2-line)] pt-4 text-[13px] leading-[1.8]">
            {parts
              .filter((p) => p.cost > 0)
              .map((p) => (
                <div key={p.label} className="flex flex-wrap justify-between gap-x-4">
                  <dt>{p.label}</dt>
                  <dd className="font-bold">
                    {yen(p.subsidy)}
                    {p.subsidy === p.cap && <span className="ml-1.5 text-[12px] font-medium">（上限）</span>}
                  </dd>
                </div>
              ))}
            <div className="flex flex-wrap justify-between gap-x-4 border-t border-[var(--v2-line)] pt-2">
              <dt>補助のあとの負担（税抜）</dt>
              <dd className="font-bold">{yen(cost - total)}</dd>
            </div>
          </dl>
        ) : (
          <p className="mt-3 text-[13px] leading-[1.9]">ホームページを作る費用を入れると、ここに目安が出ます。</p>
        )}
        <p className="mt-4 text-[12px] leading-[1.9] text-[var(--v2-ink-sub)]">
          対象の費用の2分の1（千円未満は切り捨て）で計算しています。対象になる費用と金額は、区の審査で決まります。
        </p>
      </div>
    </div>
  );
}
