import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";

const rateMap = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const windowMs = 15 * 60 * 1000;
  const hits = (rateMap.get(ip) ?? []).filter((t) => t > now - windowMs);
  if (hits.length >= 12) {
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
      { ok: false, error: "Too many submissions. Please wait a few minutes." },
      { status: 429 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request payload." }, { status: 400 });
  }

  const donorName = typeof body.donorName === "string" ? body.donorName.trim() : "";
  const donorEmail = typeof body.donorEmail === "string" ? body.donorEmail.trim() : "";
  const donorPhone = typeof body.donorPhone === "string" ? body.donorPhone.trim() : "";
  const cause = typeof body.cause === "string" ? body.cause.trim() : "General Support";
  const frequency = body.frequency === "monthly" ? "monthly" : "one_time";
  const currency = body.currency === "USD" ? "USD" : "INR";
  const citizenship = body.citizenship === "foreign" ? "foreign" : "indian";
  const amount = typeof body.amount === "number" ? Math.round(body.amount) : 0;
  const notes = typeof body.notes === "string" ? body.notes.trim() : "";

  if (donorName.length < 2 || !donorEmail.includes("@") || !Number.isFinite(amount) || amount < 50) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid name, email, and donation amount." },
      { status: 400 }
    );
  }

  const receiptCode = `DPST-${new Date().getFullYear()}-${crypto.randomInt(1000, 9999)}`;
  const web3FormsKey = process.env.WEB3FORMS_ACCESS_KEY;

  if (web3FormsKey) {
    try {
      await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: web3FormsKey,
          subject: `[Donation Pledge ${receiptCode}] ${currency} ${amount} (${cause})`,
          from_name: donorName,
          email: donorEmail,
          phone: donorPhone,
          message: `Receipt: ${receiptCode}\nCause: ${cause}\nFrequency: ${frequency}\nAmount: ${currency} ${amount}\nCitizenship: ${citizenship}\nNotes: ${notes}`,
        }),
      });
    } catch {
      // Do not fail user feedback if optional relay has a transient timeout
    }
  }

  return NextResponse.json(
    {
      ok: true,
      data: { receiptCode, cause, amount, currency, frequency },
    },
    { status: 201 }
  );
}
