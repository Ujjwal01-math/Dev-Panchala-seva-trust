import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dev Panchala Sewa Trust (J&K) — Education, Environment & Social Welfare",
  description:
    "Grassroots non-profit platform serving Jammu & Kashmir through Shiksha (Education), Paryavaran (Environment), and Samajik Gatividhiyan (Social Activities).",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <Script
          src="https://identity.netlify.com/v1/netlify-identity-widget.js"
          strategy="beforeInteractive"
        />
      </head>
      <body className="antialiased selection:bg-orange-100 selection:text-slate-900">
        {children}
        <Script id="netlify-identity-redirect" strategy="afterInteractive">
          {`
            if (window.netlifyIdentity) {
              window.netlifyIdentity.on("init", function (user) {
                if (!user) {
                  window.netlifyIdentity.on("login", function () {
                    document.location.href = "/admin/";
                  });
                }
              });
            }
          `}
        </Script>
      </body>
    </html>
  );
}
