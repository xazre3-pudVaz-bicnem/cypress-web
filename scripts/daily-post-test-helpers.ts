/**
 * 毎日の自動投稿の試験で使う偽物（scripts/test-daily-post-blob.ts・scripts/test-daily-post-topics.ts）。外部に何も送らない。
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import type Anthropic from "@anthropic-ai/sdk";
import matter from "gray-matter";

const PARA = "中小企業のWeb集客について、具体的な手順を順番に説明します。".repeat(20);
/** 偽の本文（本文の検査を通る長さ：1,500 文字以上・見出し 2 個以上） */
export const ARTICLE = `# 試験の記事\n\n${PARA}\n\n## 見出し一\n\n${PARA}\n\n## 見出し二\n\n${PARA}\n`;
export const DESCRIPTION = "試験の説明文です。中小企業のWeb集客で確かめたい手順と、つまずきやすい所を、順番にまとめて説明しています。";

/** 偽の本文の返事（stop_reason で「途中で切れた」「断られた」を作る） */
export type FakeReply = { text: string; stop_reason: string };

type Params = {
  max_tokens: number;
  messages: { role: string; content: string }[];
  output_config?: { format?: { schema?: { properties?: Record<string, unknown> } } };
};

/**
 * 偽の Claude。要求の形で答えを分ける：テーマ案（JSON の topics）・重なりの確認（JSON の verdicts）・説明文（JSON の description）・
 * 本文（Markdown）。
 * - fail：どの要求も例外／topicsFail：テーマ案の要求だけ例外／reviewFail：重なりの確認だけ例外
 * - articles：本文の返事の順番（空なら ARTICLE・end_turn）
 * - candidates(n)：n 回目のテーマ案の要求に返す案
 * - sameIntent：重なりの確認で same と答える slug（ほかは different）／omitVerdict：確認の返事に入れない slug
 */
export function fakeClient() {
  const state = {
    fail: false,
    topicsFail: false,
    reviewFail: false,
    calls: 0,
    articleCalls: 0,
    topicCalls: 0,
    reviewCalls: 0,
    articles: [] as FakeReply[],
    candidates: (() => []) as (n: number) => unknown[],
    sameIntent: new Set<string>(),
    omitVerdict: new Set<string>(),
    /** 本文の要求の max_tokens */
    articleMaxTokens: [] as number[],
    /** テーマ案の要求のプロンプト */
    topicPrompts: [] as string[],
    /** 重なりの確認のプロンプトと、確かめさせたテーマの slug（プロンプトの「- [slug]」の行） */
    reviewPrompts: [] as string[],
    reviewedSlugs: [] as string[][],
  };
  const client = {
    messages: {
      async create(params: Params) {
        state.calls++;
        await new Promise((r) => setTimeout(r, 5));
        if (state.fail) throw new Error("偽の API の失敗");
        const props = params.output_config?.format?.schema?.properties ?? {};
        if ("topics" in props) {
          state.topicCalls++;
          state.topicPrompts.push(params.messages[0].content);
          if (state.topicsFail) throw new Error("偽のテーマ生成の失敗");
          return {
            content: [{ type: "text", text: JSON.stringify({ topics: state.candidates(state.topicCalls) }) }],
            stop_reason: "end_turn",
            usage: { input_tokens: 1000, output_tokens: 500 },
          };
        }
        if ("verdicts" in props) {
          state.reviewCalls++;
          const prompt = params.messages[0].content;
          state.reviewPrompts.push(prompt);
          if (state.reviewFail) throw new Error("偽の重なりの確認の失敗");
          const slugs = [...prompt.matchAll(/^- \[([a-z0-9-]+)\] /gm)].map((m) => m[1]);
          state.reviewedSlugs.push(slugs);
          const verdicts = slugs
            .filter((slug) => !state.omitVerdict.has(slug))
            .map((slug) =>
              state.sameIntent.has(slug)
                ? { slug, reason: "試験：既存の記事と同じ問いに答える", sameAs: "試験の既存の記事", verdict: "same" }
                : { slug, reason: "試験：答える問いが違う", sameAs: "", verdict: "different" },
            );
          return {
            content: [{ type: "text", text: JSON.stringify({ verdicts }) }],
            stop_reason: "end_turn",
            usage: { input_tokens: 2000, output_tokens: 300 },
          };
        }
        if ("description" in props) {
          return { content: [{ type: "text", text: JSON.stringify({ description: DESCRIPTION }) }], stop_reason: "end_turn", usage: { input_tokens: 10, output_tokens: 10 } };
        }
        state.articleCalls++;
        state.articleMaxTokens.push(params.max_tokens);
        const reply = state.articles.shift() ?? { text: ARTICLE, stop_reason: "end_turn" };
        return {
          content: reply.text ? [{ type: "text", text: reply.text }] : [],
          stop_reason: reply.stop_reason,
          usage: { input_tokens: 500, output_tokens: 3000 },
        };
      },
    },
  };
  return { state, client: client as unknown as Anthropic };
}

/** 試験用の content/blog と content/blog-archive（実際の記事に頼らない） */
export function makeContentDirs(posts: { slug: string; title: string; category: string }[], archived: { slug: string; title: string; category: string }[] = []) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "cypress-daily-"));
  const dir = path.join(root, "blog");
  const archive = path.join(root, "blog-archive");
  fs.mkdirSync(dir);
  fs.mkdirSync(archive);
  const write = (d: string, i: number, p: { slug: string; title: string; category: string }) => {
    const date = `2026-01-${String((i % 28) + 1).padStart(2, "0")}`;
    fs.writeFileSync(path.join(d, `${date}-${p.slug}.md`), matter.stringify("本文\n", { title: p.title, slug: p.slug, description: "説明", date, category: p.category, tags: ["a"] }));
  };
  posts.forEach((p, i) => write(dir, i, p));
  archived.forEach((p, i) => write(archive, i, p));
  return { dir, archive, root };
}
