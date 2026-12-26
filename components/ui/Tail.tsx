import { phrases } from "@/components/ui/Phrase";

/** 段落の最後の文節（5字以上になるまで）と、その前とに分ける。最後のかたまりが長すぎるとき（13字以上）は、分けない */
export function splitTail(text: string): [string, string] {
  const parts = phrases(text.slice(-26));
  let tail = "";
  // いちばん前の文節は、26字で切った途中かもしれないので使わない
  for (let i = parts.length - 1; i > 0 && tail.replace(/[。、）」！？]/g, "").length < 5; i--) tail = parts[i] + tail;
  if (!tail || tail.length > 12 || tail !== tail.trim() || tail.length >= text.length) return [text, ""];
  return [text.slice(0, -tail.length), tail];
}

/**
 * 本文の段落用。最後の文節だけを1つの塊（.ib）にして、最後の行に「す。」のような1〜2字だけが残らないようにする。
 * 段落の全部を文節の塊にすると、右の端がでこぼこになるので、最後だけにする。
 * サーバー側で区切る（Phrase と同じ。"use client" の部品へは、splitTail の結果を渡す）。
 */
export function Tail({ children }: { children: string }) {
  const [head, tail] = splitTail(children);
  return tail ? (
    <>
      {head}
      <span className="ib">{tail}</span>
    </>
  ) : (
    <>{head}</>
  );
}
