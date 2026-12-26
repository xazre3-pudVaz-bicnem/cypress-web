/** お問い合わせの受け口（/api/contact）の試験。送信は差し替えるので、メールは送らない：npx tsx scripts/test-contact.ts */
import assert from "node:assert/strict";
import { NextRequest } from "next/server";
import { INQUIRY_TYPES, MAIN_TOPICS, OTHER_TOPICS, isInquiryType, topicFromPath } from "../lib/contact";

process.env.RESEND_API_KEY = "test-key";
type Mail = { to: string[]; subject: string; text: string; html: string; reply_to?: string };
let mails: Mail[] = [];
let failFirst = false;
globalThis.fetch = (async (url: string, init?: RequestInit) => {
  assert.equal(url, "https://api.resend.com/emails", "送信先が違います");
  if (failFirst) {
    failFirst = false;
    return new Response("error", { status: 500 });
  }
  mails.push(JSON.parse(String(init?.body)));
  return new Response(JSON.stringify({ id: "x" }), { status: 200 });
}) as typeof fetch;

const base = { name: "試験 太郎", email: "test@example.com", type: "homepage" };
let ip = 0;

async function main() {
  const { POST } = await import("../app/api/contact/route");
  const send = async (over: object, sameIp = false) => {
    mails = [];
    if (!sameIp) ip++;
    const res = await POST(new NextRequest("http://localhost/api/contact", { method: "POST", body: JSON.stringify({ ...base, ...over }), headers: { "x-forwarded-for": `10.0.0.${ip}` } }));
    return { status: res.status, body: (await res.json()) as { ok?: boolean; error?: string } };
  };
  const ok = async (over: object) => {
    const r = await send(over);
    assert.equal(r.status, 200, JSON.stringify(r));
    assert.equal(mails.length, 2, "会社への通知と、控えの2通");
    return { notice: mails[0], reply: mails[1] };
  };
  const ng = async (over: object, word: string) => {
    const r = await send(over);
    assert.equal(r.status, 400, `${word}: ${JSON.stringify(r)}`);
    assert.ok(r.body.error?.includes(word), `${word}: ${r.body.error}`);
    assert.equal(mails.length, 0);
  };

  // 必須は、用件・お名前・メールだけ
  const a = await ok({});
  assert.ok(a.notice.text.includes("内容は書かずに送られました") && !a.reply.text.includes("内容は書かずに"));
  assert.ok(a.notice.subject.includes("ホームページ制作について") && a.notice.reply_to === base.email && a.reply.to[0] === base.email);
  assert.ok(a.reply.text.includes("2営業日以内に、メールでご連絡"));

  const b = await ok({ phone: "０９０－１２３４－５６７８", url: "https://example.com/a?b=1&c=<x>", message: "作り直したい\n2行目", page: "/web-design/corporate-site", company: "試験商店" });
  assert.ok(b.notice.text.includes("090-1234-5678（お電話での返信をご希望）"));
  assert.ok(b.notice.text.includes("https://www.cypress-all.co.jp/web-design/corporate-site"));
  assert.ok(b.notice.html.includes("&lt;x&gt;") && !b.notice.html.includes("<x>"), "HTML に、そのままのタグを出さない");
  assert.ok(b.reply.text.includes("お電話かメールで") && b.reply.text.includes("作り直したい") && !b.reply.text.includes("直前に見ていた"));

  // サイトの中のパスでないものは、受付を止めずに捨てる
  for (const page of ["https://evil.example/", "/a b", "//evil.example/x?y", "javascript:alert(1)"]) {
    const r = await ok({ page });
    if (!page.startsWith("//")) assert.ok(!r.notice.text.includes("直前に見ていたページ"), page);
  }
  assert.equal((await ok({ name: "改行\r\nBcc: x@example.com", company: "" })).notice.subject.includes("\n"), false);

  await ng({ name: " " }, "お名前");
  await ng({ email: "" }, "メールアドレス");
  await ng({ email: "a@b" }, "メールアドレス");
  await ng({ phone: "123" }, "電話番号");
  await ng({ phone: "でんわ" }, "電話番号");
  await ng({ type: "ない用件" }, "相談したいこと");
  await ng({ message: "あ".repeat(5001) }, "5000文字");
  await ng({ url: "h".repeat(501) }, "URL");

  // 人には見えない欄が埋まっていたら、送らずに成功を返す
  const spam = await send({ confirm_note: "x" });
  assert.ok(spam.status === 200 && spam.body.ok && mails.length === 0);

  // 会社への通知が送れなかったら、失敗と伝える
  failFirst = true;
  assert.equal((await send({})).status, 502);

  // 同じ所から続けて送ると、止まる
  ip++;
  for (let i = 0; i < 5; i++) assert.equal((await send({}, true)).status, 200);
  assert.equal((await send({}, true)).status, 429);

  // 用件の一覧
  assert.equal(MAIN_TOPICS.length + OTHER_TOPICS.length, INQUIRY_TYPES.length);
  assert.ok(MAIN_TOPICS.every((t) => isInquiryType(t.value)));
  const paths: [string, string | undefined][] = [
    ["/meo/ranking", "meo"], ["/services/seo", "seo"], ["/aio/chatgpt", "aio"], ["/web-design/corporate-site", "homepage"], ["/sns/instagram", "sns"],
    ["/ai/automation", "ai"], ["/recruit", "recruit"], ["/agent/meo", "agent"], ["/partner/local-sales-agent", "partner"], ["/area/katsushika/start-business", "startup"],
    ["/area/katsushika/web-design", "homepage"], ["/meo/google-business-profile", "meo"], ["/industries/restaurant", undefined], ["/", undefined], ["/company/profile", undefined],
    ["/column/online-reservation-guide", undefined], ["/training/reskilling", "reskilling"],
  ];
  for (const [p, want] of paths) assert.equal(topicFromPath(p), want, p);

  console.log("お問い合わせの受け口の試験：すべて合格");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
