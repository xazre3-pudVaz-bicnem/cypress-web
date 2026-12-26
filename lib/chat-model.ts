import type Anthropic from "@anthropic-ai/sdk";
import { rejectedRequest } from "@/lib/daily-post-claude";

/**
 * AIの相談窓口（app/api/chat）と、会話の点検（lib/chat-review.ts）に使うモデル。
 * 2026-12-27 に claude-haiku-4-5 から替えた（公式の表で「2026年10月15日より前には引退しない」とされていて、いつ予告が出てもおかしくないため）。
 * claude-haiku-5-5 は、考える段階がはじめから付き、その分も max_tokens に数えられる。同じ文を約3割多いトークンで数えるので、上限を広げてある
 * （1トークンの料金は前のモデルの10分の1）。引退の予定は https://platform.claude.com/docs/en/about-claude/model-deprecations
 */
export type ChatModelSetup = Pick<Anthropic.MessageCreateParamsNonStreaming, "model" | "max_tokens" | "output_config">;

/** 上から順に使う。2つめは、1つめの指定が断られたときだけ */
export const CHAT_MODELS: ChatModelSetup[] = [
  // 決まりを守らせたいので、考える量は既定の medium（low では、決まりから外れやすく、考えた跡が返事に混じりやすいと案内されている）
  { model: "claude-haiku-5-5", max_tokens: 4000, output_config: { effort: "medium" } },
  { model: "claude-haiku-4-5", max_tokens: 1500 },
];

/** モデルの名前か要求の形が断られた（400・404）ときだけ、次のモデルを試す。混雑・時間切れ・利用の上限では替えない */
export function nextModelAllowed(error: unknown, index: number): boolean {
  if (index >= CHAT_MODELS.length - 1) return false;
  const rejected = rejectedRequest(error);
  if (!rejected || /usage limit|credit balance/i.test(rejected.message)) return false;
  console.error(`[chat] ${CHAT_MODELS[index].model} の指定が断られたため、${CHAT_MODELS[index + 1].model} で続けます（${rejected.status} ${rejected.message}）`);
  return true;
}
