"use client";

const pill =
  "flex min-h-[44px] cursor-pointer items-center rounded-full border border-[#c6cbd1] bg-white px-4 text-[14px] transition-colors has-[:checked]:border-[var(--v2-blue)] has-[:checked]:bg-[var(--v2-blue-pale)] has-[:checked]:font-bold has-[:checked]:text-[var(--v2-blue-deep)] has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[var(--v2-blue)]";

interface Option<T> {
  value: T;
  label: string;
}

/** 計算の道具の、1つだけ選ぶ欄 */
export default function PillChoice<T extends string>({ legend, name, options, value, onChange }: { legend: string; name: string; options: Option<T>[]; value: T; onChange: (v: T) => void }) {
  return (
    <fieldset>
      <legend className="text-[14px] font-bold leading-[1.6]">{legend}</legend>
      <div className="mt-1.5 flex flex-wrap gap-2">
        {options.map((o) => (
          <label key={o.value} className={pill}>
            <input type="radio" name={name} value={o.value} checked={value === o.value} onChange={() => onChange(o.value)} className="sr-only" />
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** 計算の道具の、いくつでも選べる欄 */
export function PillChecks<T extends string | number>({ legend, note, options, values, onToggle }: { legend: string; note?: string; options: Option<T>[]; values: T[]; onToggle: (v: T) => void }) {
  return (
    <fieldset>
      <legend className="text-[14px] font-bold leading-[1.6]">
        {legend}
        {note && <span className="block text-[12px] font-medium text-[var(--v2-ink-sub)]">{note}</span>}
      </legend>
      <div className="mt-1.5 flex flex-wrap gap-2">
        {options.map((o) => (
          <label key={o.value} className={pill}>
            <input type="checkbox" checked={values.includes(o.value)} onChange={() => onToggle(o.value)} className="sr-only" />
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
