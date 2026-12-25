"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Calendar, Camera, Heart, MapPin, MessageSquare, ShieldCheck, X } from "lucide-react";
import { DynamicIcon } from "@/components/public/IconResolver";
import { ProgramsGridClient } from "@/components/public/ProgramsGridClient";
import { SevaImpactExplorer } from "@/components/public/SevaImpactExplorer";
import { SiteShell } from "@/components/public/SiteShell";

export interface PublicSettings {
  ngoName: string;
  regionalName: string;
  tagline: string;
  registrationInfo: string;
  logoUrl: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  surfaceColor: string;
  textColor: string;
  fontStyle: string;
  heroBadge: string;
  heroTitle: string;
  heroSubtitle: string;
  heroImageUrl: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  aboutTitle: string;
  aboutDescription: string;
  founderName: string;
  founderRole: string;
  founderQuote: string;
  founderImageUrl: string;
  contactEmail: string;
  contactPhone: string;
  whatsappNumber: string;
  address: string;
  footerCopyright: string;
  facebookUrl: string;
  instagramUrl: string;
  youtubeUrl: string;
  linkedinUrl: string;
}

export interface PublicProgram {
  id: number;
  slug: string;
  title: string;
  hindiTitle: string;
  category: string;
  shortDesc: string;
  fullDesc: string;
  imageUrl: string;
  iconName: string;
}

export interface PublicStat {
  id: number;
  label: string;
  value: string;
  suffix: string;
  iconName: string;
}

export interface PublicMedia {
  id: number;
  title: string;
  category: string;
  imageUrl: string;
  altText: string;
}

export interface PublicBlog {
  id: number;
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  content: string;
  coverImage: string;
  authorName: string;
  publishedAt: string;
}

interface PublicHomeClientProps {
  settings: PublicSettings;
  programs: PublicProgram[];
  stats: PublicStat[];
  media: PublicMedia[];
  blogs: PublicBlog[];
}

export function PublicHomeClient({
  settings,
  programs,
  stats,
  media,
  blogs,
}: PublicHomeClientProps) {
  const [activeBlog, setActiveBlog] = useState<PublicBlog | null>(null);

  return (
    <SiteShell settings={settings}>
      {/* Hero Section */}
      <section
        id="top"
        className="relative min-h-[78vh] flex items-center pt-28 pb-24 px-4 overflow-hidden text-white"
        style={{ backgroundColor: settings.primaryColor }}
      >
        <img
          src={settings.heroImageUrl}
          alt={settings.ngoName}
          className="absolute inset-0 w-full h-full object-cover opacity-45"
        />
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(120deg, ${settings.primaryColor}E6 15%, #0F172ACC 100%)`,
          }}
        />
        <div className="relative max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8 space-y-6 animate-fade-up">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-sm border border-white/25 text-xs sm:text-sm font-semibold">
              <ShieldCheck className="w-4 h-4 text-amber-300" />
              {settings.heroBadge}
            </span>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight">
              {settings.heroTitle}
            </h1>
            <p className="text-base sm:text-xl text-slate-100 max-w-2xl leading-relaxed">
              {settings.heroSubtitle}
            </p>
            <div className="flex flex-wrap gap-3.5 pt-2">
              <Link
                href="/donate"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-white font-bold text-base shadow-lg hover:opacity-95 transition"
                style={{ backgroundColor: settings.secondaryColor }}
              >
                {settings.heroPrimaryCta}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/programs"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/15 backdrop-blur-sm border border-white/30 text-white font-bold text-base hover:bg-white/25 transition"
              >
                {settings.heroSecondaryCta}
              </Link>
              <Link
                href="/gallery"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white text-slate-900 font-bold text-base shadow hover:bg-slate-100 transition"
              >
                <Camera className="w-4 h-4" /> Photo Gallery
              </Link>
            </div>
          </div>

          <div className="hidden lg:flex lg:col-span-4 justify-center">
            <div className="p-5 rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 shadow-2xl text-center">
              <img
                src={settings.logoUrl}
                alt={settings.ngoName}
                className="w-44 h-44 mx-auto rounded-full object-cover shadow-xl border-4 border-amber-300/80"
              />
              <p className="mt-4 font-bold text-lg">{settings.ngoName}</p>
              <p className="text-xs text-amber-200 mt-1">{settings.registrationInfo}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Overlapping KPI Impact Strip */}
      <section className="relative z-10 max-w-6xl mx-auto px-4 -mt-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 bg-white rounded-3xl shadow-xl border border-slate-100 p-6">
          {stats.map((stat) => (
            <div key={stat.id} className="flex items-start gap-3 p-2">
              <div
                className="w-11 h-11 rounded-2xl flex items-center justify-center text-white shrink-0"
                style={{ backgroundColor: settings.primaryColor }}
              >
                <DynamicIcon name={stat.iconName} className="w-5 h-5" />
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                  {stat.value}
                  <span style={{ color: settings.secondaryColor }}>{stat.suffix}</span>
                </p>
                <p className="text-xs sm:text-sm font-medium text-slate-600">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Dedicated Feature Portal Cards (Multi-Page Navigation Hub) */}
      <section className="max-w-7xl mx-auto px-4 pt-16 pb-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link
            href="/gallery"
            className="group rounded-2xl bg-white border border-slate-200 p-5 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex items-start gap-4"
          >
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center text-white shrink-0"
              style={{ backgroundColor: settings.primaryColor }}
            >
              <Camera className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-slate-900 group-hover:underline">Photo Gallery</p>
              <p className="text-xs text-slate-500 mt-1">
                Opens dedicated page with all admin-uploaded photos ({media.length})
              </p>
            </div>
          </Link>

          <Link
            href="/messages"
            className="group rounded-2xl bg-white border border-slate-200 p-5 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex items-start gap-4"
          >
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center text-white shrink-0"
              style={{ backgroundColor: settings.accentColor }}
            >
              <MessageSquare className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-slate-900 group-hover:underline">Messages &amp; Volunteer</p>
              <p className="text-xs text-slate-500 mt-1">
                Dedicated inquiry, volunteer &amp; CSR partnership page
              </p>
            </div>
          </Link>

          <Link
            href="/programs"
            className="group rounded-2xl bg-white border border-slate-200 p-5 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex items-start gap-4"
          >
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center text-white shrink-0"
              style={{ backgroundColor: settings.secondaryColor }}
            >
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-slate-900 group-hover:underline">Programs & Impact</p>
              <p className="text-xs text-slate-500 mt-1">
                Explore J&K regional metrics & initiatives
              </p>
            </div>
          </Link>

          <Link
            href="/donate"
            className="group rounded-2xl bg-white border border-slate-200 p-5 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex items-start gap-4"
          >
            <div className="w-11 h-11 rounded-xl flex items-center justify-center text-white shrink-0 bg-rose-600">
              <Heart className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-slate-900 group-hover:underline">Donate & Pledge</p>
              <p className="text-xs text-slate-500 mt-1">
                One-time or monthly giving with instant receipt code
              </p>
            </div>
          </Link>
        </div>
      </section>

      {/* Seva-Inspired Interactive Impact Explorer */}
      <SevaImpactExplorer />

      {/* Thematic Pillars / Programs */}
      <section id="programs" className="max-w-7xl mx-auto px-4 pb-20">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <span
              className="text-xs font-bold uppercase tracking-widest"
              style={{ color: settings.secondaryColor }}
            >
              Core Pillars • Our Work
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-1">
              Three Pillars of Grassroots Transformation
            </h2>
          </div>
          <Link
            href="/programs"
            className="inline-flex items-center gap-1.5 text-sm font-bold hover:underline"
            style={{ color: settings.primaryColor }}
          >
            View All Programs <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <ProgramsGridClient
          programs={programs}
          primaryColor={settings.primaryColor}
          secondaryColor={settings.secondaryColor}
          accentColor={settings.accentColor}
        />
      </section>

      {/* About & Leadership Quote */}
      <section
        id="about"
        className="py-20 px-4 text-white"
        style={{
          background: `linear-gradient(135deg, ${settings.primaryColor} 0%, #0F172A 100%)`,
        }}
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-block px-3.5 py-1 rounded-full bg-white/15 text-xs font-bold uppercase tracking-wider text-amber-300">
              About The Organization
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight">
              {settings.aboutTitle}
            </h2>
            <p className="text-slate-200 text-base sm:text-lg leading-relaxed">
              {settings.aboutDescription}
            </p>
            <div className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 p-5">
              <p className="italic text-amber-100 text-base">“{settings.founderQuote}”</p>
              <p className="mt-3 text-sm font-bold text-white">
                — {settings.founderName}{" "}
                <span className="font-normal text-slate-300">({settings.founderRole})</span>
              </p>
            </div>
          </div>
          <div className="lg:col-span-5 flex justify-center">
            <img
              src={settings.founderImageUrl}
              alt={settings.founderName}
              className="w-full max-w-sm rounded-3xl shadow-2xl border-4 border-white/20 object-cover"
            />
          </div>
        </div>
      </section>

      {/* Latest Gallery Preview Linking to Dedicated /gallery Page */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <span
              className="text-xs font-bold uppercase tracking-widest"
              style={{ color: settings.secondaryColor }}
            >
              Field Photos
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-1">
              Recent Gallery Highlights
            </h2>
          </div>
          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-white shadow-sm hover:opacity-95"
            style={{ backgroundColor: settings.primaryColor }}
          >
            Open Full Gallery ({media.length}) <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {media.slice(0, 3).map((item) => (
            <Link
              key={item.id}
              href="/gallery"
              className="group text-left rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-sm hover:shadow-lg transition"
            >
              <div className="h-56 overflow-hidden bg-slate-100">
                <img
                  src={item.imageUrl}
                  alt={item.altText}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
              </div>
              <div className="p-4">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  {item.category}
                </span>
                <p className="font-bold text-slate-900 mt-0.5">{item.title}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Stories / Blog Updates */}
      <section id="stories" className="bg-slate-100/70 py-20 px-4 border-y border-slate-200/70">
        <div className="max-w-7xl mx-auto">
          <div className="mb-10">
            <span
              className="text-xs font-bold uppercase tracking-widest"
              style={{ color: settings.accentColor }}
            >
              Latest Updates
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-1">
              Stories & Field Reports
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogs.map((post) => (
              <article
                key={post.id}
                className="rounded-3xl bg-white border border-slate-200 shadow-sm overflow-hidden flex flex-col"
              >
                <img
                  src={post.coverImage}
                  alt={post.title}
                  className="h-48 w-full object-cover"
                />
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                    <span className="font-bold uppercase" style={{ color: settings.primaryColor }}>
                      {post.category}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {new Date(post.publishedAt).toLocaleDateString()}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">{post.title}</h3>
                  <p className="text-sm text-slate-600 mt-2 flex-1">{post.excerpt}</p>
                  <button
                    type="button"
                    onClick={() => setActiveBlog(post)}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold"
                    style={{ color: settings.secondaryColor }}
                  >
                    <BookOpen className="w-4 h-4" /> Read Full Story
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Strip */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div
          className="rounded-3xl p-8 sm:p-12 text-white flex flex-wrap items-center justify-between gap-6 shadow-xl"
          style={{
            background: `linear-gradient(120deg, ${settings.primaryColor} 0%, ${settings.secondaryColor} 100%)`,
          }}
        >
          <div className="max-w-xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold">
              Ready to Support or Volunteer in J&K?
            </h2>
            <p className="text-sm sm:text-base text-white/90">
              Contribute to a dedicated cause or send a direct message to our Trust coordination team.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/donate"
              className="px-6 py-3 rounded-xl bg-white text-slate-900 font-bold text-sm shadow hover:bg-slate-100"
            >
              Donate Now
            </Link>
            <Link
              href="/messages"
              className="px-6 py-3 rounded-xl bg-slate-950/30 border border-white/30 text-white font-bold text-sm hover:bg-slate-950/50"
            >
              Open Messaging Page
            </Link>
          </div>
        </div>
      </section>

      {/* Blog Story Modal */}
      {activeBlog && (
        <div
          onClick={() => setActiveBlog(null)}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-pop-in"
          >
            <img src={activeBlog.coverImage} alt={activeBlog.title} className="w-full h-56 object-cover" />
            <div className="p-6 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-xs font-bold uppercase text-slate-500">
                    {activeBlog.category} • By {activeBlog.authorName}
                  </span>
                  <h3 className="text-2xl font-bold text-slate-900 mt-1">{activeBlog.title}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveBlog(null)}
                  className="p-2 rounded-xl bg-slate-100 text-slate-700"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <p className="text-slate-700 leading-relaxed whitespace-pre-wrap">{activeBlog.content}</p>
            </div>
          </div>
        </div>
      )}
    </SiteShell>
  );
}
