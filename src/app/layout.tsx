import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dev Panchala Sewa Trust (J&K) — Education, Environment & Social Welfare",
  description:
    "Grassroots non-profit platform serving Jammu & Kashmir through Shiksha (Education), Paryavaran (Environment), and Samajik Gatividhiyan (Social Activities).",
  icons: {
    icon: "/images/trust-logo.jpg",
    shortcut: "/images/trust-logo.jpg",
    apple: "/images/trust-logo.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased selection:bg-orange-100 selection:text-slate-900">
        {children}
        <Script
          src="https://identity.netlify.com/v1/netlify-identity-widget.js"
          strategy="afterInteractive"
        />
        <Script id="netlify-identity-redirect" strategy="afterInteractive">
          {`
            function initNetlifyIdentity() {
              if (!window.netlifyIdentity) return;
              window.netlifyIdentity.on("init", function (user) {
                if (!user) {
                  window.netlifyIdentity.on("login", function () {
                    document.location.href = "/admin/";
                  });
                }
              });
              var hash = window.location.hash || "";
              if (
                hash.indexOf("invite_token=") !== -1 ||
                hash.indexOf("recovery_token=") !== -1 ||
                hash.indexOf("confirmation_token=") !== -1
              ) {
                window.location.href = "/admin/" + hash;
              }
            }
            if (document.readyState === "complete") {
              initNetlifyIdentity();
            } else {
              window.addEventListener("load", initNetlifyIdentity);
            }
          `}
        </Script>
      </body>
    </html>
  );
}
