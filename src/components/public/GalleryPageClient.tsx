"use client";

import { useState } from "react";
import { ArrowRight, Camera, ChevronLeft, ChevronRight, FolderOpen, X } from "lucide-react";
import type { PublicMedia, PublicSettings } from "@/components/public/PublicHomeClient";
import type { PublicGalleryCategory } from "@/lib/site-data";
import { SiteShell } from "@/components/public/SiteShell";

interface GalleryPageClientProps {
  settings: PublicSettings;
  categories: PublicGalleryCategory[];
}

export function GalleryPageClient({ settings, categories }: GalleryPageClientProps) {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleCategories =
    selectedCategoryId === "all"
      ? categories
      : categories.filter((c) => c.id === selectedCategoryId);

  const flatVisiblePhotos: (PublicMedia & { createdAt: string })[] = visibleCategories.flatMap(
    (c) => c.photos
  );

  const totalPhotoCount = categories.reduce((acc, c) => acc + c.photos.length, 0);
  const activeItem =
    lightboxIndex !== null && flatVisiblePhotos[lightboxIndex]
      ? flatVisiblePhotos[lightboxIndex]
      : null;

  let runningIndex = 0;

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
              Browse photos organized inside each category. In <code className="text-amber-300">/admin</code>, you can create new categories and upload photos directly inside any category.
            </p>
          </div>
          <a
            href="/admin/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/15 border border-white/25 text-xs font-bold hover:bg-white/25 transition"
          >
            Manage Categories &amp; Photos in Admin <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-12 space-y-10">
        {/* Dynamic Category Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setSelectedCategoryId("all");
                setLightboxIndex(null);
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider border transition ${
                selectedCategoryId === "all"
                  ? "text-white border-transparent shadow-sm"
                  : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
              }`}
              style={
                selectedCategoryId === "all" ? { backgroundColor: settings.primaryColor } : undefined
              }
            >
              All Categories ({totalPhotoCount})
            </button>

            {categories.map((cat) => {
              const active = selectedCategoryId === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setSelectedCategoryId(cat.id);
                    setLightboxIndex(null);
                  }}
                  className={`px-4 py-2 rounded-xl text-xs font-bold tracking-wide border transition ${
                    active
                      ? "text-white border-transparent shadow-sm"
                      : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                  }`}
                  style={active ? { backgroundColor: settings.primaryColor } : undefined}
                >
                  {cat.name} ({cat.photos.length})
                </button>
              );
            })}
          </div>
          <p className="text-xs font-bold text-slate-500">
            Showing {flatVisiblePhotos.length} {flatVisiblePhotos.length === 1 ? "photo" : "photos"}
          </p>
        </div>

        {/* Category Sections (each category shows its own photos inside it) */}
        {visibleCategories.length === 0 ? (
          <div className="rounded-3xl bg-white border border-slate-200 p-12 text-center space-y-2">
            <p className="font-bold text-slate-900">No gallery categories found.</p>
            <p className="text-sm text-slate-500">
              Open Admin → Site Settings → Photo Galleries by Category to create a category.
            </p>
          </div>
        ) : (
          <div className="space-y-12">
            {visibleCategories.map((cat) => {
              const startIndex = runningIndex;
              runningIndex += cat.photos.length;

              return (
                <div
                  key={cat.id}
                  className="rounded-3xl bg-white border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                    <div className="flex items-start gap-3">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center text-white shrink-0"
                        style={{ backgroundColor: settings.primaryColor }}
                      >
                        <FolderOpen className="w-5 h-5" />
                      </div>
                      <div>
                        <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                          {cat.name}
                        </h2>
                        {cat.description && (
                          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                            {cat.description}
                          </p>
                        )}
                      </div>
                    </div>
                    <span
                      className="px-3 py-1 rounded-full text-xs font-bold text-white"
                      style={{ backgroundColor: settings.secondaryColor }}
                    >
                      {cat.photos.length} {cat.photos.length === 1 ? "Photo" : "Photos"}
                    </span>
                  </div>

                  {cat.photos.length === 0 ? (
                    <div className="rounded-2xl bg-slate-50 border border-dashed border-slate-200 p-8 text-center text-sm text-slate-500">
                      No photos added to <strong>{cat.name}</strong> yet. Upload photos inside this category from{" "}
                      <a href="/admin/" className="font-bold underline" style={{ color: settings.primaryColor }}>
                        Admin
                      </a>
                      .
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                      {cat.photos.map((item, idx) => {
                        const globalIdx = startIndex + idx;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setLightboxIndex(globalIdx)}
                            className="group text-left rounded-2xl overflow-hidden bg-slate-50 border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                          >
                            <div className="relative h-56 overflow-hidden bg-slate-100">
                              <img
                                src={item.imageUrl}
                                alt={item.altText}
                                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                              />
                            </div>
                            <div className="p-4 bg-white">
                              <p className="font-bold text-slate-900">{item.title}</p>
                              <p className="text-xs text-slate-400 mt-1">
                                Added {new Date(item.createdAt).toLocaleDateString()}
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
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
              {flatVisiblePhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + flatVisiblePhotos.length) % flatVisiblePhotos.length
                      )
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/90 text-slate-900 shadow-lg hover:bg-white"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % flatVisiblePhotos.length)
                    }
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
