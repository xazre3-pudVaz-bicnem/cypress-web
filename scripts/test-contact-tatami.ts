/** 葛飾畳店のお問い合わせの受け口の試験（メールは送らない）：npx tsx scripts/test-contact-tatami.ts */
import assert from "node:assert/strict";
import { parseTatami, tatamiAutoReply, tatamiNotification, tatamiSender, TATAMI_LIMITS, TATAMI_TOPICS } from "../lib/contact-tatami";

const base = { topic: TATAMI_TOPICS[0], name: "試験 太郎", tel: "03-0000-0000", elapsed: 9000 };
const ok = (over: object) => { const r = parseTatami({ ...base, ...over }); assert.ok("data" in r, JSON.stringify(r)); return r.data; };
const ng = (over: object, word: string) => { const r = parseTatami({ ...base, ...over }); assert.ok("error" in r && r.error.includes(word), `${word}: ${JSON.stringify(r)}`); };
const jpeg = Buffer.concat([Buffer.from([0xff, 0xd8, 0xff, 0xe0]), Buffer.alloc(200, 1)]).toString("base64");

ok({});
ok({ tel: "", email: "a@example.com" });
assert.equal(ok({ photos: [jpeg, jpeg] }).photos.length, 2);
assert.equal(ok({ name: "改行\r\nBcc: x@example.com" }).name, "改行 Bcc: x@example.com");
ng({ topic: "ない題" }, "選んで");
ng({ name: " " }, "お名前");
ng({ tel: "" }, "どちらか");
ng({ tel: "123" }, "電話番号");
ng({ email: "a@b" }, "メールアドレス");
ng({ elapsed: 100 }, "もう一度");
ng({ elapsed: undefined }, "もう一度");
ng({ message: "あ".repeat(TATAMI_LIMITS.message + 1) }, "文字数");
ng({ photos: [jpeg, jpeg, jpeg, jpeg] }, "3枚");
ng({ photos: [Buffer.from("<svg></svg>").toString("base64")] }, "写真");
ng({ photos: ["data:image/jpeg;base64,xx"] }, "写真");
assert.ok("spam" in parseTatami({ ...base, confirm_note: "x" }));
assert.equal(tatamiSender("株式会社サイプレス <form@example.com>"), "葛飾畳店 <form@example.com>");
assert.equal(tatamiSender("form@example.com"), "葛飾畳店 <form@example.com>");
const d = ok({ message: "6畳です", area: "葛飾区亀有" });
assert.ok(tatamiNotification(d).text.includes("お電話でご連絡ください") && tatamiAutoReply(d).text.includes("6畳です"));
console.log("葛飾畳店の受け口の試験：すべて合格");
