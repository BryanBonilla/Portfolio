import { Resend } from "resend";
import { en } from "@/lib/i18n/en";

// Best-effort, in-memory rate limit. This resets whenever the serverless
// function cold-starts, so it is NOT a guarantee against abuse — just a
// cheap first line of defense with zero extra infrastructure. For
// something sturdier later, look at Upstash Redis + @upstash/ratelimit.
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 3;
const hits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (hits.get(ip) ?? []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS
  );
  timestamps.push(now);
  hits.set(ip, timestamps);
  return timestamps.length > RATE_LIMIT_MAX;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";

    if (isRateLimited(ip)) {
      return Response.json({ ok: false, error: "rate_limited" }, { status: 429 });
    }

    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return Response.json({ ok: false, error: "invalid_body" }, { status: 400 });
    }

    const { name, email, message, company } = body as Record<string, unknown>;

    // Honeypot — a real visitor never fills this field. If it's filled,
    // pretend success so whatever filled it doesn't learn anything.
    if (typeof company === "string" && company.trim().length > 0) {
      return Response.json({ ok: true });
    }

    if (typeof name !== "string" || name.trim().length < 2 || name.length > 100) {
      return Response.json({ ok: false, error: "invalid_name" }, { status: 400 });
    }
    if (typeof email !== "string" || !EMAIL_REGEX.test(email) || email.length > 200) {
      return Response.json({ ok: false, error: "invalid_email" }, { status: 400 });
    }
    if (typeof message !== "string" || message.trim().length < 10 || message.length > 5000) {
      return Response.json({ ok: false, error: "invalid_message" }, { status: 400 });
    }

    if (!process.env.RESEND_API_KEY) {
      console.error("RESEND_API_KEY is not set");
      return Response.json({ ok: false, error: "server_not_configured" }, { status: 500 });
    }

    const resend = new Resend(process.env.RESEND_API_KEY);

    const { error } = await resend.emails.send({
      from: "Portfolio Contact <onboarding@resend.dev>",
      to: en.profile.email,
      replyTo: email,
      subject: `New message from ${name.trim()} via the portfolio`,
      text: `From: ${name.trim()} <${email}>\n\n${message.trim()}`,
    });

    if (error) {
      console.error("Resend error:", error);
      return Response.json({ ok: false, error: "send_failed" }, { status: 502 });
    }

    return Response.json({ ok: true });
  } catch (err) {
    console.error("Contact form error:", err);
    return Response.json({ ok: false, error: "unknown" }, { status: 500 });
  }
}
