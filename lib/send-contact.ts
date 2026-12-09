import { siteConfig } from "@/data/site";
import type { ContactInput } from "@/lib/contact-schema";

/**
 * Client-side delivery for a static site. Spam protection, layered and
 * invisible to real visitors:
 *  1. Honeypot field — bots that fill it get a fake success.
 *  2. Time trap — submissions within 3s of the form appearing are rejected.
 *  3. Per-browser rate limit — 3 messages per 10 minutes.
 *  4. Link density — more than 3 links is rejected.
 *  5. FormSubmit's own server-side spam filtering.
 */
const MIN_FILL_MS = 3000;
const RATE_KEY = "contact-sent";
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 3;

export type SendResult = { ok: true; message: string } | { ok: false; message: string };

function recentSends(): number[] {
  try {
    const raw = JSON.parse(localStorage.getItem(RATE_KEY) ?? "[]") as number[];
    return raw.filter((t) => Date.now() - t < RATE_WINDOW_MS);
  } catch {
    return [];
  }
}

export async function sendContact(
  input: ContactInput,
  opts: { honeypot: string; startedAt: number | null },
): Promise<SendResult> {
  if (opts.honeypot) return { ok: true, message: "Thanks — your message is on its way." };

  if (!opts.startedAt || Date.now() - opts.startedAt < MIN_FILL_MS) {
    return { ok: false, message: "That was quick! Please take a moment and try again." };
  }

  const sent = recentSends();
  if (sent.length >= RATE_MAX) {
    return { ok: false, message: "Too many messages in a short time. Please try again later." };
  }

  if ((input.message.match(/https?:\/\//g)?.length ?? 0) > 3) {
    return { ok: false, message: "Please include fewer links in your message." };
  }

  const endpoint = siteConfig.contactFormEndpoint;
  if (!endpoint) {
    return { ok: false, message: "The contact form isn't connected yet. Please reach out through one of the links instead." };
  }

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        name: input.name,
        email: input.email,
        message: input.message,
        _replyto: input.email,
        _subject: `New message from ${input.name} — ${new URL(siteConfig.url).hostname}`,
        _template: "table",
        _captcha: "false",
      }),
    });
    const data = (await res.json().catch(() => ({}))) as { success?: string | boolean; message?: string };
    if (!res.ok || String(data.success) !== "true") throw new Error(data.message || `Status ${res.status}`);
  } catch (error) {
    console.error("[contact] Failed to send", error);
    return {
      ok: false,
      message: siteConfig.email
        ? `Something went wrong sending your message. Please try again, or email ${siteConfig.email} directly.`
        : "Something went wrong sending your message. Please try again in a moment.",
    };
  }

  try {
    localStorage.setItem(RATE_KEY, JSON.stringify([...sent, Date.now()]));
  } catch {}

  return { ok: true, message: "Thanks — your message is on its way. I'll get back to you soon." };
}
