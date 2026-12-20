import { NextResponse } from "next/server";
import { z } from "zod";

export const dynamic = "force-dynamic";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100),
  email: z.string().trim().email("Please enter a valid email address.").max(160),
  subject: z.string().trim().min(3, "Please add a short subject.").max(140),
  message: z
    .string()
    .trim()
    .min(10, "Message should be at least 10 characters.")
    .max(2500),
  website: z.string().optional(), // honeypot
});

const contactLimits = new Map<string, { count: number; resetAt: number }>();

function checkContactThrottle(ip: string): boolean {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  const max = 5;
  const item = contactLimits.get(ip);
  if (!item || item.resetAt <= now) {
    contactLimits.set(ip, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (item.count >= max) return false;
  item.count += 1;
  return true;
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]?.message || "Invalid input.";
    return NextResponse.json({ error: firstIssue }, { status: 400 });
  }

  // Silently accept honeypot bot submissions
  if (parsed.data.website && parsed.data.website.trim().length > 0) {
    return NextResponse.json({ ok: true, delivered: true });
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (!checkContactThrottle(ip)) {
    return NextResponse.json(
      { error: "Too many messages sent recently. Please try again later." },
      { status: 429 }
    );
  }

  const resendKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;
  const fromEmail = process.env.CONTACT_FROM_EMAIL || "onboarding@resend.dev";

  if (resendKey && toEmail) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: parsed.data.email,
          subject: `[Portfolio] ${parsed.data.subject}`,
          text: `From: ${parsed.data.name} <${parsed.data.email}>\n\n${parsed.data.message}`,
        }),
      });
      if (!res.ok) {
        return NextResponse.json(
          {
            error:
              "Email delivery service returned an error. Please email directly instead.",
          },
          { status: 502 }
        );
      }
      return NextResponse.json({
        ok: true,
        delivered: true,
        message: "Thanks! Your message has been sent successfully.",
      });
    } catch {
      return NextResponse.json(
        {
          error:
            "Unable to reach the email delivery service right now. Please try direct email.",
        },
        { status: 502 }
      );
    }
  }

  // Honest fallback when RESEND_API_KEY is not configured yet
  console.info("[portfolio-contact]", {
    name: parsed.data.name,
    email: parsed.data.email,
    subject: parsed.data.subject,
    length: parsed.data.message.length,
    at: new Date().toISOString(),
  });

  return NextResponse.json({
    ok: true,
    delivered: false,
    message:
      "Your message passed validation! Because an email provider (RESEND_API_KEY) is not configured yet on this server, please also send a copy via direct email below.",
  });
}
