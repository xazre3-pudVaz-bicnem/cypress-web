import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { CONTACT_EMAIL } from "@/lib/contact";
import { parseTatami, tatamiAutoReply, tatamiNotification, tatamiSender } from "@/lib/contact-tatami";

/** 葛飾畳店（www.tatami-partners.jp）の /api/contact から転送されてくる。くわしくは lib/contact-tatami.ts */
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 30;

const TO_EMAIL = process.env.CONTACT_TO_EMAIL || CONTACT_EMAIL;
const FROM_EMAIL = tatamiSender(process.env.CONTACT_FROM_EMAIL || "onboarding@resend.dev");
const FAILURE = "送信できませんでした。お手数ですが、お電話かメールでご連絡ください。";

/**
 * 転送を挟むため、届く IP はお客様のものと限らない。全体の数で連投を抑える
 * （インスタンスごとの簡易な制限。人に見えない欄・経過時間の確認と合わせる）。
 */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 30;
let hits: number[] = [];

async function send(apiKey: string, payload: Record<string, unknown>) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(20_000),
  });
  const result = (await res.json().catch(() => null)) as { id?: string; name?: string } | null;
  if (!res.ok || !result?.id) throw new Error(`Resend ${res.status} ${result?.name ?? ""}`);
  return result.id;
}

export async function POST(request: NextRequest) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("[contact:tatami] RESEND_API_KEY is not set");
    return NextResponse.json({ error: FAILURE }, { status: 503 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "送信の形式が正しくありません。" }, { status: 400 });
  }

  const parsed = parseTatami(body);
  if ("spam" in parsed) return NextResponse.json({ ok: true });
  if ("error" in parsed) return NextResponse.json({ error: parsed.error }, { status: 400 });

  const now = Date.now();
  hits = hits.filter((t) => now - t < WINDOW_MS);
  if (hits.length >= MAX_PER_WINDOW) {
    return NextResponse.json({ error: "ただいま混み合っています。時間をおくか、お電話でご連絡ください。" }, { status: 429 });
  }
  hits.push(now);

  const { data } = parsed;
  try {
    const id = await send(apiKey, {
      from: FROM_EMAIL,
      to: [TO_EMAIL],
      ...(data.email ? { reply_to: data.email } : {}),
      ...tatamiNotification(data),
      ...(data.photos.length ? { attachments: data.photos } : {}),
    });
    // お客様の入力・宛先・鍵はログに出さない
    console.info(`[contact:tatami] accepted ${id}`);
  } catch (error) {
    console.error("[contact:tatami] failed to send", error instanceof Error ? error.message : "unknown");
    return NextResponse.json({ error: FAILURE }, { status: 502 });
  }

  // 受付の確認メールは補助。送れなくても、お問い合わせは届いている
  let replied = false;
  if (data.email) {
    try {
      await send(apiKey, { from: FROM_EMAIL, to: [data.email], reply_to: TO_EMAIL, ...tatamiAutoReply(data) });
      replied = true;
    } catch (error) {
      console.error("[contact:tatami] failed to auto-reply", error instanceof Error ? error.message : "unknown");
    }
  }
  return NextResponse.json({ ok: true, replied });
}
