import type { ReactNode } from "react";
import Link from "next/link";
import { Phrase } from "@/components/ui/Phrase";
import { Tail } from "@/components/ui/Tail";

/** 検索の画面の、4つの欄。main は、このページの主役（MEO と SEO） */
const ZONES: { chip: string; main: boolean; title: string; body: string; href: string; link: string }[] = [
  { chip: "Google広告", main: false, title: "広告の欄", body: "「スポンサー」と付きます。押されるたびに費用がかかり、やめるとその日から出ません。", href: "/seo/ads-vs-seo", link: "広告とSEOの使い分け" },
  { chip: "AIO", main: false, title: "AIの答えの欄", body: "いくつかのページをもとに、AIが答えを書きます。もとになったページへのリンクも出ます。", href: "/aio", link: "AIの検索への対策" },
  { chip: "MEO", main: true, title: "地図と、お店の欄", body: "調べた人の近くにあるお店や、うかがってくれる会社が並びます。ここから、そのまま電話できます。", href: "/meo", link: "MEO対策とは" },
  { chip: "SEO", main: true, title: "ホームページの欄", body: "調べた言葉に答えているページが並びます。料金や選び方をくらべたい人が読みます。", href: "/seo", link: "SEO対策とは" },
];

function Chip({ main, children }: { main: boolean; children: ReactNode }) {
  return (
    <span
      className={`inline-flex h-[26px] shrink-0 items-center whitespace-nowrap rounded-full px-3 text-[12px] font-bold leading-none ${
        main ? "bg-[var(--v2-blue)] text-white" : "border border-[#aeb6bf] bg-white text-[var(--v2-ink-sub)]"
      }`}
    >
      {children}
    </span>
  );
}

/** 文字の代わりの線 */
const Bar = ({ w, blue = false, h = 7 }: { w: string; blue?: boolean; h?: number }) => (
  <span className="block rounded-full" style={{ width: w, height: h, background: blue ? "var(--v2-blue)" : "#d5dbe1", opacity: blue ? 0.75 : 1 }} />
);

function Block({ index, children }: { index: number; children: ReactNode }) {
  const z = ZONES[index];
  return (
    <div className={`relative rounded-[12px] p-3.5 ${z.main ? "border-2 border-[var(--v2-blue)] bg-[var(--v2-blue-pale)]" : "border border-[var(--v2-line)] bg-white"}`}>
      <span className="absolute right-2.5 top-2.5">
        <Chip main={z.main}>{z.chip}</Chip>
      </span>
      {children}
    </div>
  );
}

const Pin = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M0 0c-5-6.500-8-10-8-14a8 8 0 0 1 16 0c0 4-3 7.500-8 14z" fill="var(--v2-blue)" />
    <circle cy="-14" r="3" fill="#fff" />
  </g>
);

/**
 * 検索の画面のどこに、何が出るか（/meo/meo-vs-seo）。左に画面の絵、右に4つの欄の説明。
 * 実際の画面の写しではなく、並びを見せるための絵（お店の名前・星の数は描かない）。
 */
export default function SearchScreen() {
  return (
    <div>
      <div className="grid gap-9 md:grid-cols-[minmax(0,340px)_minmax(0,1fr)] md:items-center md:gap-14">
        <div role="img" aria-label="検索の画面の例。上から、広告、AIの答え、地図とお店、ホームページの順に並んでいる" className="mx-auto w-full max-w-[340px] rounded-[28px] border border-[var(--v2-line)] bg-white p-4 shadow-[0_18px_40px_-24px_rgba(20,40,60,0.35)]">
          <div aria-hidden>
            <div className="flex items-center gap-2 rounded-full border border-[#c6cbd1] px-4 py-2.5 text-[13px]">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="var(--v2-blue)" strokeWidth="2" strokeLinecap="round">
                <circle cx="7" cy="7" r="4.800" />
                <path d="m10.600 10.600 3.400 3.400" />
              </svg>
              葛飾区　畳　張り替え
            </div>
            <div className="mt-3 space-y-2.5">
              <Block index={0}>
                <p className="text-[11px] font-bold leading-none">スポンサー</p>
                <div className="mt-3 space-y-2">
                  <Bar w="58%" blue />
                  <Bar w="92%" />
                </div>
              </Block>
              <Block index={1}>
                <p className="text-[11px] font-bold leading-none">AIによる概要</p>
                <div className="mt-3 space-y-2">
                  <Bar w="70%" />
                  <Bar w="96%" />
                  <Bar w="82%" />
                </div>
              </Block>
              <Block index={2}>
                <p className="text-[11px] font-bold leading-none">地図とお店</p>
                <svg viewBox="0 0 280 92" className="mt-4 block w-full rounded-[8px]" style={{ background: "#e8eef3" }}>
                  <path d="M-10 66 90 40l70 18 130-34M70-10l24 50-14 62M196-10l-20 66 26 46" fill="none" stroke="#fff" strokeWidth="9" />
                  <path d="M-10 88c60-14 92 10 150-4s90-6 150-18" fill="none" stroke="#bcd8ee" strokeWidth="10" />
                  <Pin x={62} y={40} />
                  <Pin x={148} y={52} />
                  <Pin x={222} y={36} />
                </svg>
                <div className="mt-3 space-y-2.5">
                  {["64%", "52%", "58%"].map((w) => (
                    <div key={w} className="flex items-center justify-between gap-3">
                      <span className="w-full space-y-1.5">
                        <Bar w={w} blue />
                        <Bar w="80%" h={5} />
                      </span>
                      <svg width="24" height="24" viewBox="0 0 24 24" className="shrink-0">
                        <circle cx="12" cy="12" r="11.500" fill="#fff" stroke="#b9cfe2" />
                        <path d="M8.600 7.400c.5 4 3 6.700 7 7.400l1-1.900-2.300-1.300-1 .8c-1-.5-1.700-1.300-2.100-2.300l.9-1L11 6.700z" fill="var(--v2-blue)" />
                      </svg>
                    </div>
                  ))}
                </div>
              </Block>
              <Block index={3}>
                <p className="text-[11px] font-bold leading-none">ホームページ</p>
                <div className="mt-4 space-y-3.5">
                  {["76%", "62%"].map((w) => (
                    <div key={w} className="space-y-1.5">
                      <Bar w="38%" h={5} />
                      <Bar w={w} blue />
                      <Bar w="94%" h={5} />
                    </div>
                  ))}
                </div>
              </Block>
            </div>
          </div>
        </div>

        <ul className="divide-y divide-[var(--v2-line)] border-y border-[var(--v2-line)]">
          {ZONES.map((z) => (
            <li key={z.chip} className="py-5">
              <h3 className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[16px] font-bold leading-[1.6]">
                <Chip main={z.main}>{z.chip}</Chip>
                <span>
                  <Phrase>{z.title}</Phrase>
                </span>
              </h3>
              <p className="mt-2 text-[14px] leading-[1.95]">
                <Tail>{z.body}</Tail>
              </p>
              <Link href={z.href} className="mt-1 inline-flex min-h-[36px] items-center text-[13px] font-bold text-[var(--v2-blue)] underline underline-offset-4 hover:no-underline">
                {z.link}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-7 text-[12px] leading-[1.9] text-[var(--v2-ink-sub)]">
        並びを見るための絵で、実際の画面ではありません。並ぶ順番と、出る欄は、調べる言葉・場所・スマホかパソコンかで変わります。広告やAIの答えが、出ないこともあります。
      </p>
    </div>
  );
}
