"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, X } from "lucide-react";
import type { PublicSettings } from "@/components/public/PublicHomeClient";
import type { InitiativeItem, InitiativesPageData } from "@/lib/site-data";
import { SiteShell } from "@/components/public/SiteShell";

interface InitiativesClientProps {
  settings: PublicSettings;
  initiativesPage: InitiativesPageData;
}

const CATEGORIES = ["All", "Education", "Environment", "Social Welfare"] as const;

export function InitiativesClient({ settings, initiativesPage }: InitiativesClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [activeItem, setActiveItem] = useState<InitiativeItem | null>(null);

  const filtered =
    selectedCategory === "All"
      ? initiativesPage.items
      : initiativesPage.items.filter((item) => item.category === selectedCategory);

  return (
    <SiteShell settings={settings}>
      {/* Hero Banner */}
      <section className="relative pt-32 pb-20 px-4 text-white bg-slate-950 overflow-hidden">
        <img
          src={initiativesPage.heroImage}
          alt={initiativesPage.heroTitle}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(100deg, rgba(15,23,42,0.85) 0%, rgba(15,23,42,0.5) 100%)",
          }}
        />
        <div className="relative max-w-7xl mx-auto space-y-3 animate-fade-up">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/15 text-xs font-bold uppercase tracking-wider text-amber-300">
            <Sparkles className="w-3.5 h-3.5" /> Education • Environment • Social Welfare
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold">{initiativesPage.heroTitle}</h1>
          <p className="text-slate-200 max-w-2xl text-base">{initiativesPage.heroSubtitle}</p>
        </div>
      </section>

      {/* Category Filter Tabs */}
      <section className="max-w-7xl mx-auto px-4 py-14 space-y-10">
        <div className="flex flex-wrap gap-2.5">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider border transition ${
                  active
                    ? "text-white border-transparent shadow-sm"
                    : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                }`}
                style={active ? { backgroundColor: settings.primaryColor } : undefined}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="group rounded-3xl bg-white border border-slate-200 overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
            >
              <div className="relative h-56 overflow-hidden bg-slate-100">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <span
                  className="absolute top-3 left-3 px-3 py-1 rounded-full text-[11px] font-bold uppercase text-white shadow"
                  style={{ backgroundColor: settings.secondaryColor }}
                >
                  {item.category}
                </span>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h2 className="text-xl font-extrabold text-slate-900">{item.title}</h2>
                {item.highlight && (
                  <p
                    className="text-xs font-bold mt-1"
                    style={{ color: settings.accentColor }}
                  >
                    {item.highlight}
                  </p>
                )}
                <p className="text-sm text-slate-600 mt-3 flex-1 leading-relaxed">
                  {item.shortDesc}
                </p>
                <button
                  type="button"
                  onClick={() => setActiveItem(item)}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold hover:underline"
                  style={{ color: settings.primaryColor }}
                >
                  Read Full Initiative <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Detail Modal */}
      {activeItem && (
        <div
          onClick={() => setActiveItem(null)}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl animate-pop-in"
          >
            <img src={activeItem.image} alt={activeItem.title} className="w-full h-56 object-cover" />
            <div className="p-6 space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span
                    className="text-xs font-bold uppercase tracking-wider"
                    style={{ color: settings.secondaryColor }}
                  >
                    {activeItem.category}
                  </span>
                  <h3 className="text-2xl font-extrabold text-slate-900 mt-0.5">
                    {activeItem.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveItem(null)}
                  className="p-2 rounded-xl bg-slate-100 text-slate-700"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-wrap">
                {activeItem.fullDesc}
              </p>
              <div className="pt-3 flex justify-end">
                <Link
                  href="/messages"
                  className="px-5 py-2.5 rounded-xl text-sm font-bold text-white"
                  style={{ backgroundColor: settings.primaryColor }}
                >
                  Volunteer / Partner
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </SiteShell>
  );
}
