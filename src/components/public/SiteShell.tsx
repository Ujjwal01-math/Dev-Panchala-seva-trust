"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Lock, Menu, MessageCircle, Sparkles, X } from "lucide-react";
import type { PublicSettings } from "@/components/public/PublicHomeClient";

interface SiteShellProps {
  settings: PublicSettings;
  children: React.ReactNode;
}

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/programs", label: "Programs & Impact" },
  { href: "/gallery", label: "Gallery" },
  { href: "/messages", label: "Messages" },
  { href: "/donate", label: "Donate" },
];

export function SiteShell({ settings, children }: SiteShellProps) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showImpactPopup, setShowImpactPopup] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setShowImpactPopup(true), 4500);
    return () => clearTimeout(timer);
  }, []);

  function dismissPopup() {
    setShowImpactPopup(false);
  }

  const fontClass =
    settings.fontStyle === "editorial"
      ? "font-editorial"
      : settings.fontStyle === "classic"
      ? "font-classic"
      : "";

  return (
    <div
      className={`min-h-screen flex flex-col ${fontClass}`}
      style={{
        backgroundColor: settings.surfaceColor,
        color: settings.textColor,
      }}
    >
      {/* Floating / Sticky Header (Ladli + Seva hybrid) */}
      <header
        className={`fixed inset-x-0 z-40 transition-all duration-300 ${
          scrolled ? "top-0 px-0" : "top-3 px-4"
        }`}
      >
        <div
          className={`mx-auto transition-all duration-300 px-4 py-2.5 flex items-center justify-between gap-4 border ${
            scrolled
              ? "max-w-full rounded-none bg-white/95 backdrop-blur-md shadow-md border-slate-200"
              : "max-w-7xl rounded-2xl bg-white/90 backdrop-blur-md shadow-lg border-slate-200/70"
          }`}
        >
          <Link href="/" className="flex items-center gap-3 min-w-0">
            <img
              src={settings.logoUrl}
              alt={settings.ngoName}
              className="w-11 h-11 rounded-full object-cover border border-slate-200 shrink-0"
            />
            <div className="min-w-0">
              <p className="font-extrabold text-sm sm:text-base truncate text-slate-900">
                {settings.ngoName}
              </p>
              <p className="text-[11px] font-medium truncate text-slate-500">
                {settings.regionalName}
              </p>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-2 text-sm font-semibold">
            {NAV_LINKS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3.5 py-2 rounded-xl transition ${
                    active
                      ? "text-white shadow-sm"
                      : "text-slate-700 hover:bg-slate-100 hover:text-slate-950"
                  }`}
                  style={active ? { backgroundColor: settings.primaryColor } : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center gap-2.5">
            <a
              href="/admin/"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border border-slate-200 text-slate-700 hover:bg-slate-50 transition"
            >
              <Lock className="w-3.5 h-3.5" />
              Admin
            </a>
            <Link
              href="/donate"
              className="px-4 py-2 rounded-xl text-sm font-bold text-white shadow-sm hover:opacity-95 transition"
              style={{ backgroundColor: settings.secondaryColor }}
            >
              Donate Now
            </Link>
          </div>

          <button
            type="button"
            aria-label="Toggle Menu"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="lg:hidden p-2 rounded-xl border border-slate-200 text-slate-700"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden max-w-7xl mx-auto mt-2 rounded-2xl bg-white shadow-xl border border-slate-200 p-4 flex flex-col gap-2 text-sm font-semibold animate-pop-in">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`px-3 py-2 rounded-xl ${
                  pathname === item.href ? "bg-slate-100 text-slate-950 font-bold" : "text-slate-700"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="flex gap-2 pt-2 border-t border-slate-100">
              <Link
                href="/donate"
                onClick={() => setMobileMenuOpen(false)}
                className="flex-1 text-center py-2.5 rounded-xl text-white font-bold"
                style={{ backgroundColor: settings.secondaryColor }}
              >
                Donate Now
              </Link>
              <a
                href="/admin/"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 font-bold"
              >
                Admin
              </a>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-300 pt-16 pb-10 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-slate-800">
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-3">
              <img src={settings.logoUrl} alt={settings.ngoName} className="w-12 h-12 rounded-full" />
              <div>
                <p className="font-bold text-white text-lg">{settings.ngoName}</p>
                <p className="text-xs text-amber-300">{settings.regionalName}</p>
              </div>
            </div>
            <p className="text-sm text-slate-400 max-w-md">{settings.tagline}</p>
            <p className="text-xs text-slate-500">{settings.registrationInfo}</p>
          </div>

          <div>
            <h4 className="font-bold text-white text-sm mb-3">Website Pages</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li><Link href="/programs" className="hover:text-white">Programs & Impact Map</Link></li>
              <li><Link href="/gallery" className="hover:text-white">Photo Gallery</Link></li>
              <li><Link href="/messages" className="hover:text-white">Messages & Volunteer</Link></li>
              <li><Link href="/donate" className="hover:text-white">Donate & Support</Link></li>
              <li><a href="/admin/" className="hover:text-white text-amber-300">Admin CMS Login</a></li>
            </ul>
          </div>

          <div className="space-y-2 text-sm">
            <h4 className="font-bold text-white text-sm mb-3">Headquarters</h4>
            <p className="text-slate-400">{settings.address}</p>
            <p>Email: {settings.contactEmail}</p>
            <p>Phone: {settings.contactPhone}</p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto pt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
          <p>{settings.footerCopyright}</p>
          <p>Git-backed Decap CMS • Netlify Identity &amp; Git Gateway • CSP Headers</p>
        </div>
      </footer>

      {/* Seva-Inspired Slide-in Impact & Updates Popup */}
      {showImpactPopup && (
        <div className="fixed bottom-5 left-5 z-40 max-w-xs sm:max-w-sm rounded-2xl bg-white border border-slate-200 shadow-2xl p-5 animate-pop-in">
          <button
            type="button"
            aria-label="Close update popup"
            onClick={dismissPopup}
            className="absolute top-3 right-3 p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
          >
            <X className="w-4 h-4" />
          </button>
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider mb-1.5" style={{ color: settings.secondaryColor }}>
            <Sparkles className="w-4 h-4" /> Field Update • J&K
          </div>
          <p className="font-bold text-slate-900 text-sm">
            See Our Latest Shiksha & Paryavaran Photos or Volunteer Today
          </p>
          <p className="text-xs text-slate-600 mt-1">
            Explore real on-ground photos uploaded by the Trust team or send us a direct message.
          </p>
          <div className="mt-3.5 flex flex-wrap gap-2">
            <Link
              href="/gallery"
              onClick={dismissPopup}
              className="px-3.5 py-2 rounded-xl text-xs font-bold text-white"
              style={{ backgroundColor: settings.primaryColor }}
            >
              Open Gallery
            </Link>
            <Link
              href="/messages"
              onClick={dismissPopup}
              className="px-3.5 py-2 rounded-xl text-xs font-bold border border-slate-200 text-slate-700 hover:bg-slate-50"
            >
              Send Message
            </Link>
          </div>
        </div>
      )}

      {/* Floating WhatsApp FAB */}
      <a
        href={`https://wa.me/${settings.whatsappNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Support"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 px-4 py-3 rounded-full text-white font-bold text-sm shadow-xl hover:scale-105 transition"
        style={{ backgroundColor: settings.accentColor }}
      >
        <MessageCircle className="w-5 h-5" />
        <span className="hidden sm:inline">WhatsApp Trust</span>
      </a>
    </div>
  );
}
