import crypto from "crypto";
import { NextResponse } from "next/server";

const loginAttempts = new Map<string, number[]>();

export function isLoginRateLimited(ip: string): boolean {
  const now = Date.now();
  const windowMs = 15 * 60 * 1000;
  const recent = (loginAttempts.get(ip) ?? []).filter((t) => t > now - windowMs);
  if (recent.length >= 10) {
    loginAttempts.set(ip, recent);
    return true;
  }
  recent.push(now);
  loginAttempts.set(ip, recent);
  return false;
}

function safeEqual(a: string, b: string): boolean {
  const hashA = crypto.createHash("sha256").update(a).digest();
  const hashB = crypto.createHash("sha256").update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

/**
 * Parses allowed admin credentials from Vercel environment variables:
 * - ADMIN_USERS="admin:Pass123,trustee1:Pass456" (comma-separated userId:password pairs)
 * - Or single fallback: ADMIN_USERNAME + ADMIN_PASSWORD
 */
export function verifyAdminCredentials(userId: string, password: string): boolean {
  const cleanUser = userId.trim();
  if (!cleanUser || !password) return false;

  const pairs: Array<{ id: string; pass: string }> = [];

  const rawList = process.env.ADMIN_USERS || "";
  for (const entry of rawList.split(",")) {
    const idx = entry.indexOf(":");
    if (idx > 0) {
      const id = entry.slice(0, idx).trim();
      const pass = entry.slice(idx + 1).trim();
      if (id && pass) pairs.push({ id, pass });
    }
  }

  if (process.env.ADMIN_USERNAME && process.env.ADMIN_PASSWORD) {
    pairs.push({
      id: process.env.ADMIN_USERNAME.trim(),
      pass: process.env.ADMIN_PASSWORD,
    });
  }

  if (pairs.length === 0) return false;

  let matched = false;
  for (const pair of pairs) {
    const idMatch = safeEqual(cleanUser, pair.id);
    const passMatch = safeEqual(password, pair.pass);
    if (idMatch && passMatch) {
      matched = true;
    }
  }
  return matched;
}

export function renderDecapOAuthPopupHtml(
  status: "success" | "error",
  content: Record<string, string>
) {
  const message = `authorization:github:${status}:${JSON.stringify(content)}`;
  const html = `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <title>Authorization</title>
  </head>
  <body style="font-family: system-ui, sans-serif; display:flex; align-items:center; justify-content:center; min-height:100vh; margin:0; background:#f8fafc; color:#0f172a;">
    <p>${status === "success" ? "Signing you into Admin CMS..." : "Authentication failed."}</p>
    <script>
      (function () {
        function receiveMessage(e) {
          window.opener.postMessage(${JSON.stringify(message)}, e.origin);
          window.removeEventListener("message", receiveMessage, false);
          window.close();
        }
        window.addEventListener("message", receiveMessage, false);
        if (window.opener) {
          window.opener.postMessage("authorizing:github", "*");
        }
      })();
    </script>
  </body>
</html>`;

  return new NextResponse(html, {
    status: status === "success" ? 200 : 400,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}
