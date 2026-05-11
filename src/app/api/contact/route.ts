import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 3;
const ipTimestamps = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (ipTimestamps.get(ip) ?? []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX) return true;
  ipTimestamps.set(ip, [...timestamps, now]);
  return false;
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function sanitize(str: string): string {
  return str.replace(/</g, "&lt;").replace(/>/g, "&gt;").trim();
}

export async function POST(req: NextRequest) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many requests. Please wait a minute and try again." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  if (
    typeof body !== "object" ||
    body === null ||
    !("name" in body) ||
    !("email" in body) ||
    !("subject" in body) ||
    !("message" in body)
  ) {
    return NextResponse.json({ error: "Missing required fields." }, { status: 400 });
  }

  const { name, email, subject, message } = body as Record<string, unknown>;

  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof subject !== "string" ||
    typeof message !== "string"
  ) {
    return NextResponse.json({ error: "Invalid field types." }, { status: 400 });
  }

  const trimmedName = name.trim();
  const trimmedEmail = email.trim();
  const trimmedSubject = subject.trim();
  const trimmedMessage = message.trim();

  if (!trimmedName || !trimmedEmail || !trimmedSubject || !trimmedMessage) {
    return NextResponse.json({ error: "All fields are required." }, { status: 400 });
  }

  if (trimmedName.length > 100) {
    return NextResponse.json({ error: "Name is too long." }, { status: 400 });
  }
  if (trimmedSubject.length > 200) {
    return NextResponse.json({ error: "Subject is too long." }, { status: 400 });
  }
  if (trimmedMessage.length > 5000) {
    return NextResponse.json({ error: "Message is too long (max 5000 chars)." }, { status: 400 });
  }

  if (!isValidEmail(trimmedEmail)) {
    return NextResponse.json({ error: "Invalid email address." }, { status: 400 });
  }

  const { EMAIL_USER, EMAIL_PASS } = process.env;
  if (!EMAIL_USER || !EMAIL_PASS) {
    console.error("Missing EMAIL_USER or EMAIL_PASS environment variables.");
    return NextResponse.json(
      { error: "Server misconfiguration. Please try again later." },
      { status: 500 }
    );
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user: EMAIL_USER, pass: EMAIL_PASS },
  });

  const safeName = sanitize(trimmedName);
  const safeSubject = sanitize(trimmedSubject);
  const safeMessage = sanitize(trimmedMessage).replace(/\n/g, "<br/>");

  try {
    await transporter.sendMail({
      from: `"Portfolio Contact" <${EMAIL_USER}>`,
      to: EMAIL_USER,
      replyTo: trimmedEmail,
      subject: `[Portfolio] ${safeSubject}`,
      html: `
        <div style="font-family:sans-serif;max-width:600px;margin:auto;padding:24px;background:#0a0a1a;color:#e5e5e5;border-radius:12px;border:1px solid #1a1a3a">
          <h2 style="color:#00f5ff;margin-top:0">New Message from Portfolio</h2>
          <table style="width:100%;border-collapse:collapse">
            <tr><td style="padding:8px 0;color:#888;width:100px">From</td><td style="color:#fff">${safeName} &lt;${trimmedEmail}&gt;</td></tr>
            <tr><td style="padding:8px 0;color:#888">Subject</td><td style="color:#fff">${safeSubject}</td></tr>
          </table>
          <hr style="border:none;border-top:1px solid #1a1a3a;margin:16px 0"/>
          <p style="color:#ccc;line-height:1.7;white-space:pre-wrap">${safeMessage}</p>
          <hr style="border:none;border-top:1px solid #1a1a3a;margin:16px 0"/>
          <p style="color:#555;font-size:12px">Sent via ashutoshchauhan.dev portfolio contact form</p>
        </div>
      `,
    });

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (err) {
    console.error("Nodemailer error:", err);
    return NextResponse.json(
      { error: "Failed to send message. Please try again later." },
      { status: 500 }
    );
  }
}
