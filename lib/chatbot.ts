/**
 * サイト常設のAI相談チャットの設定のうち、画面（components/chatbot）とAPI（app/api/chat）の両方で使うもの。
 * 全ページで読み込まれるので、文章やデータを読み込まない。AIへの指示文と答えの材料は lib/chatPrompt.ts（サーバーだけ）。
 */

export type ChatRole = "user" | "assistant";
export type ChatMessage = { role: ChatRole; content: string };

/** 1通あたりの上限。APIの検証とウィジェットの入力欄で同じ値を使う。 */
export const CHAT_MAX_USER_CHARS = 1000;
export const CHAT_MAX_ASSISTANT_CHARS = 6000;
/** APIへ送る履歴の上限。超えた分は古い順に落とす。 */
export const CHAT_MAX_HISTORY = 20;

export const CHAT_GREETING =
  "こんにちは。株式会社サイプレスのAIアシスタントです。Web集客のお悩みを、そのままの言葉でお聞かせください。";

/** 入力の手間を省く最初の選択肢。押すとそのままユーザー発言として送信する。 */
export const CHAT_QUICK_CHOICES = [
  "Googleマップで見つけてもらいたい",
  "ホームページを作りたい・作り直したい",
  "AI検索（AIO）対策について知りたい",
  "料金・見積りを知りたい",
] as const;
