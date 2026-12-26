import { Phrase } from "@/components/ui/Phrase";
import { STATION_AREAS } from "@/lib/data/katsushikaStats";

const MAX = Math.max(...STATION_AREAS.flatMap((s) => [s.food, s.retail, s.life]));

/** 数字と、同じ目盛りの横棒 */
function Count({ n, strong }: { n: number; strong?: boolean }) {
  return (
    <>
      <span className={`block tabular-nums leading-[1.4] ${strong ? "text-[17px] font-bold md:text-[20px]" : "text-[15px] font-medium md:text-[17px]"}`}>{n}</span>
      <span aria-hidden className="mt-1 block h-[6px] rounded-r-[3px]" style={{ width: `${(n / MAX) * 100}%`, background: strong ? "var(--v2-blue)" : "#9db4cb" }} />
    </>
  );
}

/** 葛飾区の駅の周りごとの、店の数（lib/data/katsushikaStats.ts） */
export default function StationTable() {
  return (
    <div className="overflow-hidden rounded-[14px] border border-[var(--v2-line)] bg-white">
      <table className="w-full table-fixed text-left">
        <caption className="sr-only">葛飾区の駅の周りごとの、飲食・小売・美容やクリーニングなどの店の数（2021年6月1日）</caption>
        <colgroup>
          <col className="w-[36%] min-[380px]:w-[34%] md:w-[31%]" />
          <col />
          <col />
          <col />
        </colgroup>
        <thead className="bg-[var(--v2-blue-pale)] align-bottom text-[12px] leading-[1.5] md:text-[13px]">
          <tr>
            {["駅の周り", "飲食", "小売", "美容など"].map((h) => (
              <th key={h} scope="col" className="whitespace-nowrap px-1.5 py-3 font-bold first:pl-4 last:pr-2 max-[379px]:text-[11px] min-[380px]:px-2.5 md:px-5 md:first:pl-5">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {STATION_AREAS.map((s) => (
            <tr key={s.name} className="border-t border-[var(--v2-line)] align-top">
              <th scope="row" className="py-3.5 pl-4 pr-2 text-[14px] font-bold leading-[1.5] md:px-5 md:text-[15px]">
                <Phrase>{s.name}</Phrase>
                {s.riders && (
                  <span className="mt-0.5 block text-[11px] font-normal leading-[1.6] text-[var(--v2-ink-sub)] md:text-[12px]">
                    {s.riders.split("・").map((r) => (
                      <span key={r} className="mr-2 inline-block whitespace-nowrap">
                        {r}
                      </span>
                    ))}
                  </span>
                )}
              </th>
              <td className="px-1.5 py-3.5 min-[380px]:px-2.5 md:px-5">
                <Count n={s.food} strong />
                {s.split && (
                  <span className="mt-1 block text-[11px] leading-[1.5] text-[var(--v2-ink-sub)]">
                    {s.split.split("・").map((x) => (
                      <span key={x} className="mr-1.5 inline-block whitespace-nowrap">
                        {x}
                      </span>
                    ))}
                  </span>
                )}
              </td>
              <td className="px-1.5 py-3.5 min-[380px]:px-2.5 md:px-5">
                <Count n={s.retail} />
              </td>
              <td className="py-3.5 pl-1.5 pr-3 min-[380px]:pl-2.5 md:px-5">
                <Count n={s.life} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
