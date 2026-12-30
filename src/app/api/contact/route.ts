import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";

const rateMap = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const windowMs = 15 * 60 * 1000;
  const hits = (rateMap.get(ip) ?? []).filter((t) => t > now - windowMs);
  if (hits.length >= 10) {
    rateMap.set(ip, hits);
    return true;
  }
  hits.push(now);
  rateMap.set(ip, hits);
  return false;
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { ok: false, error: "Too many messages sent. Please wait a few minutes." },
      { status: 429 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request payload." }, { status: 400 });
  }

  const senderName = typeof body.senderName === "string" ? body.senderName.trim() : "";
  const senderEmail = typeof body.senderEmail === "string" ? body.senderEmail.trim() : "";
  const senderPhone = typeof body.senderPhone === "string" ? body.senderPhone.trim() : "";
  const category = typeof body.category === "string" ? body.category.trim() : "contact";
  const subject = typeof body.subject === "string" ? body.subject.trim() : "";
  const message = typeof body.body === "string" ? body.body.trim() : "";

  if (senderName.length < 2 || !senderEmail.includes("@") || subject.length < 3 || message.length < 10) {
    return NextResponse.json(
      { ok: false, error: "Please fill name, valid email, subject, and message (min 10 chars)." },
      { status: 400 }
    );
  }

  const ticketCode = `MSG-${new Date().getFullYear()}-${crypto.randomInt(1000, 9999)}`;
  const web3FormsKey = process.env.WEB3FORMS_ACCESS_KEY;

  if (web3FormsKey) {
    try {
      await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: web3FormsKey,
          subject: `[${ticketCode}] (${category}) ${subject}`,
          from_name: senderName,
          email: senderEmail,
          phone: senderPhone,
          message,
        }),
      });
    } catch {
      // Do not fail user feedback if optional relay has a transient timeout
    }
  }

  return NextResponse.json({ ok: true, data: { ticketCode } }, { status: 201 });
}
