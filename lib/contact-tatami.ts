/**
 * 葛飾畳店（https://www.tatami-partners.jp・当社の運営）のお問い合わせの受け口。
 *
 * 葛飾畳店のサイトには送信の設定（Resend の鍵）が無いため、葛飾畳店の /api/contact から
 * ここ（/api/contact/tatami）へ転送し、当社の問い合わせ窓口に届ける。画面は葛飾畳店のもの。
 * 検証・本文の組み立てだけを置き、送信は route.ts で行う（試験：npx tsx scripts/test-contact-tatami.ts）。
 */
import { CONTACT_TEL } from "./contact";

export const TATAMI_SITE = { name: "葛飾畳店", url: "https://www.tatami-partners.jp" } as const;

/** 葛飾畳店の lib/contact-fields.ts と同じ並び。片方だけ直さない */
export const TATAMI_TOPICS = [
  "畳の表替え・裏返し",
  "畳の新調",
  "縁なし畳・和紙畳・樹脂畳",
  "襖・障子の張替え",
  "和室リフォーム・内装工事",
  "賃貸の原状回復",
  "法人・管理会社のご相談",
  "旅館・寺社・施設のご相談",
  "その他・まだ決まっていない",
] as const;

export const TATAMI_LIMITS = {
  name: 80,
  company: 120,
  tel: 30,
  email: 254,
  area: 120,
  message: 3000,
  photos: 3,
  /** 1枚の大きさ（画面側で長辺1600pxのJPEGに縮めてから送る） */
  photoBytes: 1_000_000,
} as const;

export type TatamiInquiry = {
  topic: string;
  name: string;
  company: string;
  tel: string;
  email: string;
  area: string;
  message: string;
  method: string;
  photos: { filename: string; content: string }[];
};

const oneLine = (value: string) => value.replace(/[\r\n\t]+/g, " ").trim();

export function parseTatami(body: unknown): { data: TatamiInquiry } | { error: string } | { spam: true } {
  if (typeof body !== "object" || body === null) return { error: "送信の形式が正しくありません。" };
  const raw = body as Record<string, unknown>;
  const str = (key: string) => (typeof raw[key] === "string" ? (raw[key] as string).trim() : "");

  // 人には見えない欄。埋まっていれば自動の送信とみなす
  if (str("confirm_note")) return { spam: true };
  const elapsed = typeof raw.elapsed === "number" ? raw.elapsed : NaN;
  if (!Number.isFinite(elapsed) || elapsed < 2500) return { error: "お手数ですが、もう一度送信ボタンを押してください。" };

  const data: TatamiInquiry = {
    topic: oneLine(str("topic")),
    name: oneLine(str("name")),
    company: oneLine(str("company")),
    tel: oneLine(str("tel")),
    email: oneLine(str("email")),
    area: oneLine(str("area")),
    message: str("message").replace(/\r\n?/g, "\n"),
    method: oneLine(str("method")).slice(0, 20),
    photos: [],
  };

  if (!(TATAMI_TOPICS as readonly string[]).includes(data.topic)) return { error: "ご相談の内容を選んでください。" };
  if (!data.name) return { error: "お名前を入力してください。" };
  if (!data.tel && !data.email) return { error: "電話番号かメールアドレスのどちらかを入力してください。" };
  if (data.tel && data.tel.replace(/[^0-9０-９]/g, "").length < 9) return { error: "電話番号を確かめてください。" };
  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email)) return { error: "メールアドレスの形を確かめてください。" };
  for (const key of ["name", "company", "tel", "email", "area", "message"] as const) {
    if (data[key].length > TATAMI_LIMITS[key]) return { error: "文字数が多すぎる欄があります。短くしてください。" };
  }

  const photos = Array.isArray(raw.photos) ? raw.photos : [];
  if (photos.length > TATAMI_LIMITS.photos) return { error: `写真は${TATAMI_LIMITS.photos}枚まで選んでください。` };
  for (const [index, photo] of photos.entries()) {
    if (typeof photo !== "string" || !/^[A-Za-z0-9+/]+=*$/.test(photo)) return { error: "写真を読み込めませんでした。選び直してください。" };
    const bytes = Buffer.from(photo, "base64");
    // JPEG の先頭（FF D8 FF）だけを受ける
    if (bytes.length > TATAMI_LIMITS.photoBytes || bytes[0] !== 0xff || bytes[1] !== 0xd8 || bytes[2] !== 0xff) {
      return { error: "写真を読み込めませんでした。別の写真を選んでください。" };
    }
    data.photos.push({ filename: `photo-${index + 1}.jpg`, content: photo });
  }
  return { data };
}

export function tatamiNotification(data: TatamiInquiry) {
  return {
    subject: `【葛飾畳店】お問い合わせ：${data.topic}（${data.name} 様）`,
    text: [
      "葛飾畳店のお問い合わせフォームから届きました。",
      "",
      `ご相談の内容：${data.topic}`,
      `お名前：${data.name}`,
      `会社名・施設名：${data.company || "（未記入）"}`,
      `電話番号：${data.tel || "（未記入）"}`,
      `メールアドレス：${data.email || "（未記入）"}`,
      `場所：${data.area || "（未記入）"}`,
      `ご希望の連絡方法：${data.method || "（未記入）"}`,
      `写真：${data.photos.length ? `${data.photos.length}枚（添付）` : "なし"}`,
      "",
      "【くわしい内容】",
      data.message || "（未記入）",
      "",
      data.email
        ? "このメールに返信すると、お客様に届きます。"
        : "メールアドレスの記入がありません。お電話でご連絡ください。",
    ].join("\n"),
  };
}

export function tatamiAutoReply(data: TatamiInquiry) {
  return {
    subject: "【葛飾畳店】お問い合わせを受け付けました",
    text: `${data.name} 様

葛飾畳店へお問い合わせいただき、ありがとうございます。
下の内容で受け付けました。内容を確認して、担当者からご連絡します。

ご相談の内容：${data.topic}
場所：${data.area || "（未記入）"}
写真：${data.photos.length ? `${data.photos.length}枚` : "なし"}

【くわしい内容】
${data.message || "（未記入）"}

お急ぎのときや、畳の写真をあとから送りたいときは、このメールに返信いただくか、お電話（${CONTACT_TEL}）でご連絡ください。

――――――――――――
葛飾畳店（運営：株式会社サイプレス）
${TATAMI_SITE.url}
――――――――――――
※このメールは自動でお送りしています。お心当たりが無い場合は、破棄してください。`,
  };
}

/** 認証済みの差出人（CONTACT_FROM_EMAIL）の、名前だけを葛飾畳店に替える */
export function tatamiSender(from: string): string {
  const address = from.match(/<([^>]+)>/)?.[1] ?? from;
  return `${TATAMI_SITE.name} <${address.trim()}>`;
}
