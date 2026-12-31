import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import {
  isLoginRateLimited,
  renderDecapOAuthPopupHtml,
  verifyAdminCredentials,
} from "@/lib/admin-auth";

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderLoginPageHtml(options: {
  error?: string;
  showGitHubOption: boolean;
  configured: boolean;
}) {
  const { error, showGitHubOption, configured } = options;
  const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="noindex" />
    <link rel="icon" type="image/jpeg" href="/images/trust-logo.jpg" />
    <title>Admin Login — Dev Panchala Sewa Trust</title>
    <style>
      * { box-sizing: border-box; }
      body {
        margin: 0;
        min-height: 100vh;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 16px;
        font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
        background: #f8fafc;
        color: #0f172a;
        position: relative;
      }
      body::before {
        content: "";
        position: fixed;
        inset: 0;
        background: url("/images/trust-logo.jpg") center center / min(420px, 76vw) no-repeat;
        opacity: 0.14;
        pointer-events: none;
        z-index: 0;
      }
      .card {
        position: relative;
        z-index: 1;
        width: 100%;
        max-width: 390px;
        background: rgba(255, 255, 255, 0.96);
        border: 1px solid #e2e8f0;
        border-radius: 20px;
        padding: 28px 24px;
        box-shadow: 0 20px 50px rgba(15, 23, 42, 0.12);
      }
      .logo-wrap {
        text-align: center;
        margin-bottom: 18px;
      }
      .logo-wrap img {
        width: 68px;
        height: 68px;
        border-radius: 999px;
        object-fit: cover;
        border: 2px solid #e2e8f0;
      }
      h1 {
        font-size: 20px;
        font-weight: 800;
        margin: 10px 0 4px;
      }
      .subtitle {
        font-size: 12px;
        color: #64748b;
        margin: 0;
      }
      label {
        display: block;
        font-size: 12px;
        font-weight: 700;
        color: #334155;
        margin: 14px 0 6px;
      }
      input {
        width: 100%;
        padding: 11px 13px;
        border-radius: 12px;
        border: 1px solid #cbd5e1;
        font-size: 14px;
        outline: none;
        background: #fff;
      }
      input:focus {
        border-color: #0d47a1;
        box-shadow: 0 0 0 3px rgba(13, 71, 161, 0.15);
      }
      .btn {
        width: 100%;
        margin-top: 18px;
        padding: 12px;
        border: none;
        border-radius: 12px;
        background: #0d47a1;
        color: #fff;
        font-size: 14px;
        font-weight: 700;
        cursor: pointer;
      }
      .btn:hover { background: #0a3b86; }
      .btn-gh {
        display: block;
        width: 100%;
        margin-top: 10px;
        padding: 10px;
        text-align: center;
        border-radius: 12px;
        border: 1px solid #cbd5e1;
        background: #fff;
        color: #0f172a;
        font-size: 13px;
        font-weight: 700;
        text-decoration: none;
      }
      .btn-gh:hover { background: #f1f5f9; }
      .divider {
        margin: 16px 0 4px;
        text-align: center;
        font-size: 11px;
        font-weight: 600;
        color: #94a3b8;
        text-transform: uppercase;
        letter-spacing: 0.05em;
      }
      .err {
        margin-top: 12px;
        padding: 10px 12px;
        border-radius: 10px;
        background: #fef2f2;
        border: 1px solid #fecaca;
        color: #b91c1c;
        font-size: 12px;
        font-weight: 600;
      }
      .warn {
        margin-top: 12px;
        padding: 10px 12px;
        border-radius: 10px;
        background: #fffbeb;
        border: 1px solid #fde68a;
        color: #92400e;
        font-size: 12px;
      }
    </style>
  </head>
  <body>
    <div class="card">
      <div class="logo-wrap">
        <img src="/images/trust-logo.jpg" alt="Dev Panchala Sewa Trust" />
        <h1>Admin Sign In</h1>
        <p class="subtitle">Dev Panchala Sewa Trust (J&amp;K)</p>
      </div>
      ${error ? `<div class="err">${escapeHtml(error)}</div>` : ""}
      ${
        !configured
          ? `<div class="warn"><strong>Setup pending:</strong> Add <code>ADMIN_USERS</code> and <code>GITHUB_TOKEN</code> in Vercel Environment Variables to enable User ID &amp; Password login.</div>`
          : `
      <form method="POST" action="/api/oauth">
        <label for="userId">User ID</label>
        <input id="userId" name="userId" type="text" required autocomplete="username" placeholder="Enter your Admin User ID" />
        <label for="password">Password</label>
        <input id="password" name="password" type="password" required autocomplete="current-password" placeholder="Enter your password" />
        <button class="btn" type="submit">Sign In to Admin Panel</button>
      </form>`
      }
      ${
        showGitHubOption
          ? `<div class="divider">or</div><a class="btn-gh" href="/api/oauth?mode=github">Sign in with GitHub</a>`
          : ""
      }
    </div>
  </body>
</html>`;

  return new NextResponse(html, {
    status: error ? 401 : 200,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

export async function GET(req: NextRequest) {
  const mode = req.nextUrl.searchParams.get("mode");
  const clientId = process.env.GITHUB_CLIENT_ID;
  const hasPasswordAuth = Boolean(
    process.env.GITHUB_TOKEN &&
      (process.env.ADMIN_USERS || (process.env.ADMIN_USERNAME && process.env.ADMIN_PASSWORD))
  );

  // Explicit GitHub OAuth flow only when ?mode=github is clicked OR if password auth isn't configured
  if (mode === "github" || (!hasPasswordAuth && clientId)) {
    if (!clientId) {
      return renderLoginPageHtml({
        error: "Neither ADMIN_USERS + GITHUB_TOKEN nor GITHUB_CLIENT_ID is configured.",
        showGitHubOption: false,
        configured: false,
      });
    }

    const state = crypto.randomBytes(24).toString("hex");
    const redirectUri = `${req.nextUrl.origin}/api/oauth/callback`;

    const authUrl = new URL("https://github.com/login/oauth/authorize");
    authUrl.searchParams.set("client_id", clientId);
    authUrl.searchParams.set("redirect_uri", redirectUri);
    authUrl.searchParams.set("scope", "repo,user");
    authUrl.searchParams.set("state", state);

    const res = NextResponse.redirect(authUrl.toString());
    res.cookies.set("decap_oauth_state", state, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 10,
    });
    return res;
  }

  return renderLoginPageHtml({
    showGitHubOption: Boolean(clientId),
    configured: hasPasswordAuth,
  });
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const showGitHubOption = Boolean(process.env.GITHUB_CLIENT_ID);

  if (isLoginRateLimited(ip)) {
    return renderLoginPageHtml({
      error: "Too many login attempts. Please wait 15 minutes and try again.",
      showGitHubOption,
      configured: true,
    });
  }

  const githubToken = process.env.GITHUB_TOKEN;
  if (!githubToken) {
    return renderLoginPageHtml({
      error: "GITHUB_TOKEN is missing in Vercel Environment Variables.",
      showGitHubOption,
      configured: false,
    });
  }

  let userId = "";
  let password = "";
  try {
    const formData = await req.formData();
    userId = typeof formData.get("userId") === "string" ? String(formData.get("userId")) : "";
    password = typeof formData.get("password") === "string" ? String(formData.get("password")) : "";
  } catch {
    return renderLoginPageHtml({
      error: "Invalid form submission.",
      showGitHubOption,
      configured: true,
    });
  }

  if (!verifyAdminCredentials(userId, password)) {
    return renderLoginPageHtml({
      error: "Invalid User ID or Password.",
      showGitHubOption,
      configured: true,
    });
  }

  return renderDecapOAuthPopupHtml("success", {
    token: githubToken,
    provider: "github",
  });
}
