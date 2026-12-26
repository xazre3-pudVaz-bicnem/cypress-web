"use client";

import { useId, useMemo, useState } from "react";
import CopyButton from "@/components/ui/CopyButton";
import { ExampleButtons } from "@/components/shared/NumberField";
import { convertPrices, MAX_ROWS, type PriceBase, type Rounding } from "@/lib/foodTax";

/** 使い方を見るための例。実在のお店の価格ではない */
const EXAMPLE = "からあげ弁当 756円\nのり弁当 540円\nサンドイッチ 432\nお茶 162";

const BASES: { value: PriceBase; label: string }[] = [
  { value: "taxIncluded", label: "税込（8%）" },
  { value: "taxExcluded", label: "税抜" },
];
const ROUNDINGS: { value: Rounding; label: string }[] = [
  { value: "floor", label: "切り捨て" },
  { value: "round", label: "四捨五入" },
  { value: "ceil", label: "切り上げ" },
];

const yen = (n: number) => n.toLocaleString("ja-JP");

function Choice<T extends string>({ legend, name, options, value, onChange }: { legend: string; name: string; options: { value: T; label: string }[]; value: T; onChange: (v: T) => void }) {
  return (
    <fieldset>
      <legend className="text-[14px] font-bold leading-[1.6]">{legend}</legend>
      <div className="mt-1.5 flex flex-wrap gap-2">
        {options.map((o) => (
          <label
            key={o.value}
            className="flex min-h-[44px] cursor-pointer items-center rounded-full border border-[#c6cbd1] bg-white px-4 text-[14px] transition-colors has-[:checked]:border-[var(--v2-blue)] has-[:checked]:bg-[var(--v2-blue-pale)] has-[:checked]:font-bold has-[:checked]:text-[var(--v2-blue-deep)] has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[var(--v2-blue)]"
          >
            <input type="radio" name={name} value={o.value} checked={value === o.value} onChange={() => onChange(o.value)} className="sr-only" />
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** 食べ物・飲み物の価格をまとめて貼ると、2027年4月からの税込価格の一覧を出す（画面の中だけで計算する。送信はしない） */
export default function FoodTaxConverter() {
  const id = useId();
  const [text, setText] = useState("");
  const [base, setBase] = useState<PriceBase>("taxIncluded");
  const [rounding, setRounding] = useState<Rounding>("floor");

  const { rows, skipped, over } = useMemo(() => convertPrices(text, base, rounding), [text, base, rounding]);
  const tsv = useMemo(() => ["品名\t3月31日まで（税込）\t4月1日から（税込）\t4月からの税率", ...rows.map((r) => `${r.name}\t${r.now}\t${r.next}\t${r.same ? "10%のまま" : "1%"}`)].join("\n"), [rows]);

  return (
    <div className="grid overflow-hidden rounded-[16px] border border-[var(--v2-line)] bg-white lg:grid-cols-[1fr_1.15fr]">
      <div className="space-y-5 p-5 sm:p-7">
        <div>
          <label htmlFor={`${id}-text`} className="block text-[14px] font-bold leading-[1.6]">
            いまの価格を、1行に1つずつ貼る
            <span id={`${id}-note`} className="block text-[12px] font-medium text-[var(--v2-ink-sub)]">
              品名が付いていても読めます。Excelの表も、そのまま貼れます（{MAX_ROWS}行まで）
            </span>
          </label>
          <textarea
            id={`${id}-text`}
            aria-describedby={`${id}-note`}
            rows={7}
            autoComplete="off"
            spellCheck={false}
            placeholder={"からあげ弁当 756円\nのり弁当 540円"}
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="mt-1.5 block w-full resize-y rounded-[10px] border border-[#c6cbd1] bg-white px-4 py-3 text-[16px] leading-[1.8] outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-[#8a9099] focus:border-[var(--v2-blue)] focus:shadow-[0_0_0_3px_rgba(9,111,200,0.16)]"
          />
        </div>
        <Choice legend="貼った価格は" name={`${id}-base`} options={BASES} value={base} onChange={setBase} />
        <Choice legend="1円より下は" name={`${id}-rounding`} options={ROUNDINGS} value={rounding} onChange={setRounding} />
        <ExampleButtons
          onExample={() => {
            setText(EXAMPLE);
            setBase("taxIncluded");
          }}
          onClear={() => setText("")}
        />
      </div>

      <div className="flex min-w-0 flex-col bg-[var(--v2-blue-pale)] p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <p className="text-[14px] font-bold" aria-live="polite">
            {rows.length > 0 ? `4月からの税込価格（${yen(rows.length)}品）` : "4月からの税込価格"}
          </p>
          {rows.length > 0 && <CopyButton text={tsv} label="価格の一覧をコピーする" idle="表をコピー" />}
        </div>

        {rows.length > 0 ? (
          <div className="mt-4 max-h-[420px] overflow-auto rounded-[10px] bg-white" tabIndex={0} role="region" aria-label="計算した価格の一覧">
            <table className="w-full border-collapse text-[14px] leading-[1.6]">
              <thead>
                <tr className="text-left text-[12px] text-[var(--v2-ink-sub)]">
                  <th scope="col" className="sticky top-0 border-b border-[var(--v2-line)] bg-white px-3 py-2.5 font-medium sm:px-4">
                    品名
                  </th>
                  <th scope="col" className="sticky top-0 whitespace-nowrap border-b border-[var(--v2-line)] bg-white px-2 py-2.5 text-right font-medium sm:px-4">
                    3月31日まで
                  </th>
                  <th scope="col" className="sticky top-0 whitespace-nowrap border-b border-[var(--v2-line)] bg-white px-3 py-2.5 text-right font-medium sm:px-4">
                    4月1日から
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr key={i} className="border-b border-[var(--v2-line)] last:border-b-0">
                    <td className="px-3 py-2.5 [overflow-wrap:anywhere] sm:px-4">{r.name || "（品名なし）"}</td>
                    <td className="whitespace-nowrap px-2 py-2.5 text-right tabular-nums text-[var(--v2-ink-sub)] sm:px-4">{yen(r.now)}円</td>
                    <td className="whitespace-nowrap px-3 py-2.5 text-right font-bold tabular-nums text-[var(--v2-blue-deep)] sm:px-4">{yen(r.next)}円
                      {r.same && <span className="block text-[11px] font-medium text-[var(--v2-ink-sub)]">10%のまま</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="mt-3 text-[13px] leading-[1.9]">価格を貼ると、ここに一覧が出ます。コピーして、Excelやレジの設定表に貼れます。</p>
        )}

        {(skipped > 0 || over > 0) && (
          <p className="mt-3 text-[12px] leading-[1.9]">
            {skipped > 0 && `数字の無い${yen(skipped)}行は、外しました。`}
            {over > 0 && `${MAX_ROWS}行より後ろの${yen(over)}行は、分けて貼ってください。`}
          </p>
        )}
        <p className="mt-4 text-[12px] leading-[1.9] text-[var(--v2-ink-sub)]">
          食べ物と飲み物だけの計算です。品名に「ビール」「送料」「レジ袋」「店内」などがある行は、10%のままとみなして、価格を変えていません。見分けは品名だけなので、最後は一覧を見て確かめてください。税込から計算すると、もとの税抜の価格によって、1円ちがうことがあります。税抜の価格が分かるときは、そちらを貼ってください。貼った内容は、どこにも送られません。
        </p>
      </div>
    </div>
  );
}
