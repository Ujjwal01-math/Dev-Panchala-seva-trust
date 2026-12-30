import { NextRequest, NextResponse } from "next/server";

function renderOAuthPopupHtml(status: "success" | "error", content: Record<string, string>) {
  const message = `authorization:github:${status}:${JSON.stringify(content)}`;
  const html = `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <title>GitHub Authorization</title>
  </head>
  <body>
    <p>Completing GitHub login...</p>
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

export async function GET(req: NextRequest) {
  const code = req.nextUrl.searchParams.get("code");
  const state = req.nextUrl.searchParams.get("state");
  const cookieState = req.cookies.get("decap_oauth_state")?.value;

  if (!code || !state || !cookieState || state !== cookieState) {
    return renderOAuthPopupHtml("error", {
      error: "Invalid or expired OAuth state. Please try logging in again.",
    });
  }

  const clientId = process.env.GITHUB_CLIENT_ID;
  const clientSecret = process.env.GITHUB_CLIENT_SECRET;
  if (!clientId || !clientSecret) {
    return renderOAuthPopupHtml("error", {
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
      return renderOAuthPopupHtml("error", {
        error: tokenData.error_description || tokenData.error || "GitHub token exchange failed.",
      });
    }

    const res = renderOAuthPopupHtml("success", {
      token: tokenData.access_token,
      provider: "github",
    });
    res.cookies.delete("decap_oauth_state");
    return res;
  } catch {
    return renderOAuthPopupHtml("error", {
      error: "Network error communicating with GitHub OAuth.",
    });
  }
}
