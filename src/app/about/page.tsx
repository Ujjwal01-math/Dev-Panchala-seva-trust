import Link from "next/link";
import { ArrowRight, Eye, ShieldCheck, Target, Users } from "lucide-react";
import { SiteShell } from "@/components/public/SiteShell";
import { getPublicSiteData } from "@/lib/site-data";

export default function AboutPage() {
  const { settings, aboutPage } = getPublicSiteData();

  return (
    <SiteShell settings={settings}>
      {/* Hero Banner */}
      <section className="relative pt-32 pb-20 px-4 text-white bg-slate-950 overflow-hidden">
        <img
          src={aboutPage.heroImage}
          alt={aboutPage.heroTitle}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(100deg, rgba(15,23,42,0.85) 0%, rgba(15,23,42,0.5) 100%)",
          }}
        />
        <div className="relative max-w-7xl mx-auto space-y-4 animate-fade-up">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/15 text-xs font-bold uppercase tracking-wider text-amber-300">
            <ShieldCheck className="w-3.5 h-3.5" /> About Us
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold max-w-3xl leading-tight">
            {aboutPage.heroTitle}
          </h1>
          <p className="text-slate-200 max-w-2xl text-base sm:text-lg">
            {aboutPage.heroSubtitle}
          </p>
        </div>
      </section>

      {/* Who We Are — 2-Column Editorial Section */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-white rounded-3xl border border-slate-200 shadow-lg p-6 sm:p-10">
          <div className="lg:col-span-6 space-y-4">
            <span
              className="text-xs font-extrabold uppercase tracking-widest"
              style={{ color: settings.secondaryColor }}
            >
              Our Story
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
              {aboutPage.storyHeading}
            </h2>
            <p className="text-slate-600 text-base leading-relaxed whitespace-pre-wrap">
              {aboutPage.storyBody}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/about/our-founder"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-bold text-white"
                style={{ backgroundColor: settings.primaryColor }}
              >
                Our Founder <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/about/our-team"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-bold border border-slate-200 text-slate-800 hover:bg-slate-50"
              >
                <Users className="w-4 h-4" /> Meet Our Team
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <img
              src={aboutPage.storyImage}
              alt={aboutPage.storyHeading}
              className="w-full h-[320px] sm:h-[380px] object-cover rounded-3xl shadow-xl"
            />
          </div>
        </div>
      </section>

      {/* Vision & Mission Cards */}
      <section className="max-w-7xl mx-auto px-4 pb-16 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div
          className="rounded-3xl p-8 text-white shadow-lg space-y-3"
          style={{ backgroundColor: settings.primaryColor }}
        >
          <div className="w-12 h-12 rounded-2xl bg-white/15 flex items-center justify-center">
            <Eye className="w-6 h-6 text-amber-300" />
          </div>
          <h3 className="text-2xl font-extrabold">Our Vision</h3>
          <p className="text-slate-100 leading-relaxed">{aboutPage.vision}</p>
        </div>

        <div
          className="rounded-3xl p-8 text-white shadow-lg space-y-3"
          style={{ backgroundColor: settings.accentColor }}
        >
          <div className="w-12 h-12 rounded-2xl bg-white/15 flex items-center justify-center">
            <Target className="w-6 h-6 text-amber-200" />
          </div>
          <h3 className="text-2xl font-extrabold">Our Mission</h3>
          <p className="text-slate-100 leading-relaxed">{aboutPage.mission}</p>
        </div>
      </section>

      {/* Core Values */}
      {aboutPage.coreValues.length > 0 && (
        <section className="bg-slate-100/70 border-y border-slate-200 py-16 px-4">
          <div className="max-w-7xl mx-auto space-y-10">
            <div className="text-center max-w-2xl mx-auto">
              <span
                className="text-xs font-extrabold uppercase tracking-widest"
                style={{ color: settings.secondaryColor }}
              >
                What Guides Us
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-1">
                Our Core Values
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {aboutPage.coreValues.map((val, idx) => (
                <div
                  key={val.title}
                  className="rounded-3xl bg-white border border-slate-200 p-7 shadow-sm space-y-2"
                >
                  <span
                    className="inline-flex w-9 h-9 rounded-xl items-center justify-center text-white font-extrabold text-sm"
                    style={{ backgroundColor: settings.secondaryColor }}
                  >
                    0{idx + 1}
                  </span>
                  <h3 className="text-xl font-bold text-slate-900 pt-1">{val.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{val.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </SiteShell>
  );
}
