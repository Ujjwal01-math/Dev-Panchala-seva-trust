"use client";

import { useState } from "react";
import { ArrowRight, Camera, ChevronLeft, ChevronRight, X } from "lucide-react";
import type { PublicMedia, PublicSettings } from "@/components/public/PublicHomeClient";
import { SiteShell } from "@/components/public/SiteShell";

interface GalleryPageClientProps {
  settings: PublicSettings;
  media: (PublicMedia & { createdAt: string })[];
}

const CATEGORIES = [
  { id: "all", label: "All Photos" },
  { id: "education", label: "Education (शिक्षा)" },
  { id: "environment", label: "Environment (पर्यावरण)" },
  { id: "social", label: "Social Welfare" },
  { id: "events", label: "Events" },
  { id: "hero", label: "Hero Banners" },
  { id: "general", label: "General" },
];

export function GalleryPageClient({ settings, media }: GalleryPageClientProps) {
  const [filter, setFilter] = useState("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered =
    filter === "all" ? media : media.filter((item) => item.category === filter);

  const activeItem =
    lightboxIndex !== null && filtered[lightboxIndex] ? filtered[lightboxIndex] : null;

  return (
    <SiteShell settings={settings}>
      <section
        className="pt-32 pb-14 px-4 text-white"
        style={{
          background: `linear-gradient(120deg, ${settings.primaryColor} 0%, #0F172A 100%)`,
        }}
      >
        <div className="max-w-7xl mx-auto flex flex-wrap items-end justify-between gap-6 animate-fade-up">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/15 text-xs font-bold uppercase tracking-wider text-amber-300">
              <Camera className="w-3.5 h-3.5" /> Live Photo Archive
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold">
              On-Ground Impact Photo Gallery
            </h1>
            <p className="text-slate-200 text-sm sm:text-base">
              Every photo uploaded via Decap CMS (<code className="text-amber-300">/admin</code>) is committed to GitHub and published here automatically.
            </p>
          </div>
          <a
            href="/admin/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/15 border border-white/25 text-xs font-bold hover:bg-white/25 transition"
          >
            Upload Photos in Admin <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-12 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = filter === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setFilter(cat.id);
                    setLightboxIndex(null);
                  }}
                  className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider border transition ${
                    active
                      ? "text-white border-transparent shadow-sm"
                      : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                  }`}
                  style={active ? { backgroundColor: settings.primaryColor } : undefined}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
          <p className="text-xs font-bold text-slate-500">
            Showing {filtered.length} {filtered.length === 1 ? "photo" : "photos"}
          </p>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-3xl bg-white border border-slate-200 p-12 text-center space-y-2">
            <p className="font-bold text-slate-900">No photos in this category yet.</p>
            <p className="text-sm text-slate-500">
              Sign in to the Admin Panel → Photos & Gallery to upload new images.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group text-left rounded-3xl overflow-hidden bg-white border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className="relative h-60 overflow-hidden bg-slate-100">
                  <img
                    src={item.imageUrl}
                    alt={item.altText}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <span
                    className="absolute top-3 left-3 px-3 py-1 rounded-full text-[11px] font-bold uppercase text-white shadow"
                    style={{ backgroundColor: settings.primaryColor }}
                  >
                    {item.category}
                  </span>
                </div>
                <div className="p-5">
                  <p className="font-bold text-slate-900">{item.title}</p>
                  <p className="text-xs text-slate-400 mt-1">
                    Added {new Date(item.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Lightbox Modal with Prev/Next navigation */}
      {activeItem && lightboxIndex !== null && (
        <div
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl animate-pop-in"
          >
            <div className="relative bg-slate-950">
              <img
                src={activeItem.imageUrl}
                alt={activeItem.altText}
                className="w-full max-h-[72vh] object-contain mx-auto"
              />
              {filtered.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex - 1 + filtered.length) % filtered.length)
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/90 text-slate-900 shadow-lg hover:bg-white"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={() => setLightboxIndex((lightboxIndex + 1) % filtered.length)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/90 text-slate-900 shadow-lg hover:bg-white"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>
            <div className="p-5 flex items-center justify-between gap-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  {activeItem.category}
                </span>
                <p className="font-bold text-lg text-slate-900">{activeItem.title}</p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                className="p-2 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </SiteShell>
  );
}
