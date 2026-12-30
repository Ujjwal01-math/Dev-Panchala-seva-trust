import type { Metadata } from "next";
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
      </body>
    </html>
  );
}
