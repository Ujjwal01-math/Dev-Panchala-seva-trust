import { NextRequest } from "next/server";
import { renderDecapOAuthPopupHtml } from "@/lib/admin-auth";

export async function GET(req: NextRequest) {
  const code = req.nextUrl.searchParams.get("code");
  const state = req.nextUrl.searchParams.get("state");
  const cookieState = req.cookies.get("decap_oauth_state")?.value;

  if (!code || !state || !cookieState || state !== cookieState) {
    return renderDecapOAuthPopupHtml("error", {
      error: "Invalid or expired OAuth state. Please try logging in again.",
    });
  }

  const clientId = process.env.GITHUB_CLIENT_ID;
  const clientSecret = process.env.GITHUB_CLIENT_SECRET;
  if (!clientId || !clientSecret) {
    return renderDecapOAuthPopupHtml("error", {
      error: "GITHUB_CLIENT_ID or GITHUB_CLIENT_SECRET is missing on Vercel.",
    });
  }

  try {
    const tokenRes = await fetch("https://github.com/login/oauth/access_token", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        client_id: clientId,
        client_secret: clientSecret,
        code,
      }),
    });

    const tokenData = (await tokenRes.json()) as {
      access_token?: string;
      error?: string;
      error_description?: string;
    };

    if (!tokenRes.ok || !tokenData.access_token) {
      return renderDecapOAuthPopupHtml("error", {
        error: tokenData.error_description || tokenData.error || "GitHub token exchange failed.",
      });
    }

    const res = renderDecapOAuthPopupHtml("success", {
      token: tokenData.access_token,
      provider: "github",
    });
    res.cookies.delete("decap_oauth_state");
    return res;
  } catch {
    return renderDecapOAuthPopupHtml("error", {
      error: "Network error communicating with GitHub OAuth.",
    });
  }
}
