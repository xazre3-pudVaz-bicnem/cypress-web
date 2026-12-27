"use client";

/** 全角の数字・カンマ・「円」が入っていても読む。小数もそのまま読む */
export const parseNumber = (s: string) => Number(s.normalize("NFKC").replace(/[^\d.]/g, "")) || 0;
export const clamp = (n: number, max: number) => Math.min(Math.max(n, 0), max);
/** 割合は、小さい数でも違いが分かるように、1%より小さいときは小数2けたまで出す */
export const percent = (r: number) => `${(r * 100).toFixed(r < 0.01 ? 2 : 1)}%`;

export const inputClass =
  "w-full rounded-[10px] border border-[#c6cbd1] bg-white px-4 py-3 text-right text-[16px] leading-[1.5] outline-none transition-[border-color,box-shadow] duration-200 focus:border-[var(--v2-blue)] focus:shadow-[0_0_0_3px_rgba(9,111,200,0.16)]";

/** 計算の道具の、数字を1つ入れる欄（名前・補足・単位つき） */
export default function NumberField({
  id,
  label,
  note,
  unit,
  value,
  onChange,
  onBlur,
}: {
  id: string;
  label: string;
  note?: string;
  unit: string;
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-[14px] font-bold leading-[1.6]">
        {label}
        {note && <span className="block text-[12px] font-medium text-[var(--v2-ink-sub)]">{note}</span>}
      </label>
      <span className="mt-1.5 flex items-center gap-2">
        <input
          id={id}
          inputMode="decimal"
          autoComplete="off"
          placeholder="0"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onBlur={onBlur}
          className={inputClass}
        />
        <span className="min-w-[1.4em] shrink-0 whitespace-nowrap text-[14px]">{unit}</span>
      </span>
    </div>
  );
}

/** 「例の数字を入れてみる」「消す」 */
export function ExampleButtons({ onExample, onClear }: { onExample: () => void; onClear: () => void }) {
  return (
    <div className="flex flex-wrap gap-x-5 gap-y-2 text-[13px]">
      <button type="button" onClick={onExample} className="min-h-[40px] font-bold text-[var(--v2-blue)] underline underline-offset-4 hover:no-underline">
        例の数字を入れてみる
      </button>
      <button type="button" onClick={onClear} className="min-h-[40px] font-bold text-[var(--v2-ink-sub)] underline underline-offset-4 hover:no-underline">
        消す
      </button>
    </div>
  );
}
