import { Fragment } from "react";

/**
 * 文節に区切った文字（components/ui/Phrase.tsx の phrases() の結果）を、途中で折り返さない塊（.ib＝inline-block）として並べる。
 * - BudouX を読み込まないので、"use client" の部品からも使える（区切りは、サーバー側の phrases() で作って渡す）。
 * - 空白は塊の外に出す（inline-block の中の端にある空白は表示されないため）。
 */
export function Chunks({ parts }: { parts: readonly string[] }) {
  return (
    <>
      {parts.map((part, i) => (
        <Fragment key={i}>
          {/^\s+/.exec(part)?.[0] ?? ""}
          <span className="ib">{part.trim()}</span>
          {/\s+$/.exec(part)?.[0] ?? ""}
        </Fragment>
      ))}
    </>
  );
}
