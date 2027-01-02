"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Facebook,
  Instagram,
  Linkedin,
  Menu,
  MessageCircle,
  Sparkles,
  X,
  Youtube,
} from "lucide-react";
import type { PublicSettings } from "@/components/public/PublicHomeClient";

interface SiteShellProps {
  settings: PublicSettings;
  children: React.ReactNode;
}

interface NavDropdown {
  label: string;
  basePath: string;
  items: { href: string; label: string }[];
}

const DROPDOWN_MENUS: NavDropdown[] = [
  {
    label: "About",
    basePath: "/about",
    items: [
      { href: "/about", label: "About Us" },
      { href: "/about/our-founder", label: "Our Founder" },
      { href: "/initiatives", label: "Initiatives" },
      { href: "/about/our-team", label: "Team" },
    ],
  },
  {
    label: "Events",
    basePath: "/events",
    items: [{ href: "/events/marathon", label: "Marathon" }],
  },
  {
    label: "Outreach",
    basePath: "/outreach",
    items: [{ href: "/outreach/youth-engagement", label: "Youth Engagement" }],
  },
];

export function SiteShell({ settings, children }: SiteShellProps) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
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
      {/* Floating / Sticky Header with Dropdown Menus */}
      <header
        className={`fixed inset-x-0 z-40 transition-all duration-300 ${
          scrolled ? "top-0 px-0" : "top-3 px-4"
        }`}
      >
        <div
          className={`mx-auto transition-all duration-300 px-4 py-2.5 flex items-center justify-between gap-4 border ${
            scrolled
              ? "max-w-full rounded-none bg-white/95 backdrop-blur-md shadow-md border-slate-200"
              : "max-w-7xl rounded-2xl bg-white/95 backdrop-blur-md shadow-lg border-slate-200/70"
          }`}
        >
          <Link href="/" className="flex items-center gap-3 min-w-0">
            <img
              src={settings.logoUrl}
              alt={settings.ngoName}
              className="w-11 h-11 rounded-full object-cover border border-slate-200 shrink-0 bg-white"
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

          {/* Desktop Taskbar Navigation */}
          <nav className="hidden lg:flex items-center gap-1 text-sm font-semibold">
            <Link
              href="/"
              className={`px-3.5 py-2 rounded-xl transition ${
                pathname === "/"
                  ? "text-white shadow-sm"
                  : "text-slate-700 hover:bg-slate-100 hover:text-slate-950"
              }`}
              style={pathname === "/" ? { backgroundColor: settings.primaryColor } : undefined}
            >
              Home
            </Link>

            {DROPDOWN_MENUS.map((menu) => {
              const isMenuActive =
                pathname.startsWith(menu.basePath) ||
                menu.items.some((item) => pathname === item.href);
              const isOpen = openDropdown === menu.label;

              return (
                <div
                  key={menu.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(menu.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    onClick={() => setOpenDropdown(isOpen ? null : menu.label)}
                    className={`inline-flex items-center gap-1 px-3.5 py-2 rounded-xl transition ${
                      isMenuActive
                        ? "text-white shadow-sm"
                        : "text-slate-700 hover:bg-slate-100 hover:text-slate-950"
                    }`}
                    style={isMenuActive ? { backgroundColor: settings.primaryColor } : undefined}
                  >
                    {menu.label}
                    <ChevronDown className="w-3.5 h-3.5" />
                  </button>

                  {isOpen && (
                    <div className="absolute left-0 top-full pt-2 w-56 z-50">
                      <div className="rounded-2xl bg-white shadow-xl border border-slate-200 py-2 overflow-hidden animate-pop-in">
                        {menu.items.map((item) => {
                          const itemActive = pathname === item.href;
                          return (
                            <Link
                              key={item.href}
                              href={item.href}
                              onClick={() => setOpenDropdown(null)}
                              className={`block px-4 py-2.5 text-sm font-semibold transition ${
                                itemActive
                                  ? "bg-slate-100 text-slate-950 font-bold"
                                  : "text-slate-700 hover:bg-slate-50 hover:text-slate-950"
                              }`}
                            >
                              {item.label}
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}

            <Link
              href="/gallery"
              className={`px-3.5 py-2 rounded-xl transition ${
                pathname === "/gallery"
                  ? "text-white shadow-sm"
                  : "text-slate-700 hover:bg-slate-100 hover:text-slate-950"
              }`}
              style={pathname === "/gallery" ? { backgroundColor: settings.primaryColor } : undefined}
            >
              Gallery
            </Link>

            <Link
              href="/messages"
              className={`px-3.5 py-2 rounded-xl transition ${
                pathname === "/messages"
                  ? "text-white shadow-sm"
                  : "text-slate-700 hover:bg-slate-100 hover:text-slate-950"
              }`}
              style={pathname === "/messages" ? { backgroundColor: settings.primaryColor } : undefined}
            >
              Messages
            </Link>
          </nav>

          <div className="hidden md:flex items-center gap-2.5">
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

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden max-w-7xl mx-auto mt-2 rounded-2xl bg-white shadow-xl border border-slate-200 p-4 flex flex-col gap-1.5 text-sm font-semibold animate-pop-in max-h-[80vh] overflow-y-auto">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-xl hover:bg-slate-50"
            >
              Home
            </Link>

            {DROPDOWN_MENUS.map((menu) => (
              <div key={menu.label} className="pt-1 border-t border-slate-100">
                <p className="px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                  {menu.label}
                </p>
                <div className="flex flex-col pl-2">
                  {menu.items.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`px-3 py-2 rounded-xl ${
                        pathname === item.href
                          ? "bg-slate-100 text-slate-950 font-bold"
                          : "text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}

            <div className="pt-1 border-t border-slate-100 flex flex-col">
              <Link
                href="/gallery"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-xl hover:bg-slate-50"
              >
                Gallery
              </Link>
              <Link
                href="/messages"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-xl hover:bg-slate-50"
              >
                Messages
              </Link>
            </div>

            <div className="flex gap-2 pt-2 border-t border-slate-100">
              <Link
                href="/donate"
                onClick={() => setMobileMenuOpen(false)}
                className="flex-1 text-center py-2.5 rounded-xl text-white font-bold"
                style={{ backgroundColor: settings.secondaryColor }}
              >
                Donate Now
              </Link>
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
              <img
                src={settings.logoUrl}
                alt={settings.ngoName}
                className="w-12 h-12 rounded-full object-cover bg-white"
              />
              <div>
                <p className="font-bold text-white text-lg">{settings.ngoName}</p>
                <p className="text-xs text-amber-300">{settings.regionalName}</p>
              </div>
            </div>
            <p className="text-sm text-slate-400 max-w-md">{settings.tagline}</p>
            <p className="text-xs text-slate-500">{settings.registrationInfo}</p>

            {/* Social Media Links (editable from /admin/) */}
            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              {settings.facebookUrl && (
                <a
                  href={settings.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="w-9 h-9 rounded-xl bg-slate-800 hover:bg-blue-600 text-white flex items-center justify-center transition"
                >
                  <Facebook className="w-4 h-4" />
                </a>
              )}
              {settings.instagramUrl && (
                <a
                  href={settings.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-9 h-9 rounded-xl bg-slate-800 hover:bg-pink-600 text-white flex items-center justify-center transition"
                >
                  <Instagram className="w-4 h-4" />
                </a>
              )}
              {settings.youtubeUrl && (
                <a
                  href={settings.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="w-9 h-9 rounded-xl bg-slate-800 hover:bg-red-600 text-white flex items-center justify-center transition"
                >
                  <Youtube className="w-4 h-4" />
                </a>
              )}
              {settings.linkedinUrl && (
                <a
                  href={settings.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-9 h-9 rounded-xl bg-slate-800 hover:bg-sky-600 text-white flex items-center justify-center transition"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>

          <div>
            <h4 className="font-bold text-white text-sm mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="hover:text-white">About Us</Link></li>
              <li><Link href="/about/our-founder" className="hover:text-white">Our Founder</Link></li>
              <li><Link href="/about/our-team" className="hover:text-white">Our Team</Link></li>
              <li><Link href="/initiatives" className="hover:text-white">Initiatives</Link></li>
              <li><Link href="/events/marathon" className="hover:text-white">Marathon</Link></li>
              <li><Link href="/outreach/youth-engagement" className="hover:text-white">Youth Engagement</Link></li>
              <li><Link href="/gallery" className="hover:text-white">Photo Gallery</Link></li>
              <li><Link href="/donate" className="hover:text-white">Donate &amp; Support</Link></li>
              <li><Link href="/messages" className="hover:text-white">Messages &amp; Volunteer</Link></li>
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
          <p>Git-backed Decap CMS • GitHub OAuth &amp; Vercel Auto-Deploy • CSP Headers</p>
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
          <div
            className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider mb-1.5"
            style={{ color: settings.secondaryColor }}
          >
            <Sparkles className="w-4 h-4" /> Field Update • J&amp;K
          </div>
          <p className="font-bold text-slate-900 text-sm">
            Explore Our Latest Initiatives, Marathon &amp; Youth Drives
          </p>
          <p className="text-xs text-slate-600 mt-1">
            Check real on-ground photos in our Gallery or volunteer directly with our team.
          </p>
          <div className="mt-3.5 flex flex-wrap gap-2">
            <Link
              href="/initiatives"
              onClick={dismissPopup}
              className="px-3.5 py-2 rounded-xl text-xs font-bold text-white"
              style={{ backgroundColor: settings.primaryColor }}
            >
              Our Initiatives
            </Link>
            <Link
              href="/outreach/youth-engagement"
              onClick={dismissPopup}
              className="px-3.5 py-2 rounded-xl text-xs font-bold border border-slate-200 text-slate-700 hover:bg-slate-50"
            >
              Youth Outreach
            </Link>
          </div>
        </div>
      )}

      {/* Floating Social & WhatsApp Action Buttons */}
      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5">
        {settings.facebookUrl && (
          <a
            href={settings.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            title="Follow on Facebook"
            className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-xl hover:scale-105 transition"
          >
            <Facebook className="w-4 h-4" />
            <span className="hidden sm:inline">Facebook</span>
          </a>
        )}
        {settings.instagramUrl && (
          <a
            href={settings.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            title="Follow on Instagram"
            className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-full bg-gradient-to-r from-pink-600 via-rose-500 to-amber-500 text-white font-bold text-xs shadow-xl hover:scale-105 transition"
          >
            <Instagram className="w-4 h-4" />
            <span className="hidden sm:inline">Instagram</span>
          </a>
        )}
        <a
          href={`https://wa.me/${settings.whatsappNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp Support"
          className="inline-flex items-center gap-2 px-4 py-3 rounded-full text-white font-bold text-sm shadow-xl hover:scale-105 transition"
          style={{ backgroundColor: settings.accentColor }}
        >
          <MessageCircle className="w-5 h-5" />
          <span className="hidden sm:inline">WhatsApp Trust</span>
        </a>
      </div>
    </div>
  );
}
