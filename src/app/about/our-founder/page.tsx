import Link from "next/link";
import { ArrowRight, CheckCircle2, Quote, Users } from "lucide-react";
import { SiteShell } from "@/components/public/SiteShell";
import { getPublicSiteData } from "@/lib/site-data";

export default function OurFounderPage() {
  const { settings, founderPage } = getPublicSiteData();

  return (
    <SiteShell settings={settings}>
      {/* Hero Banner */}
      <section
        className="pt-32 pb-16 px-4 text-white"
        style={{
          background: `linear-gradient(120deg, ${settings.primaryColor} 0%, #0F172A 100%)`,
        }}
      >
        <div className="max-w-7xl mx-auto space-y-3 animate-fade-up">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/15 text-xs font-bold uppercase tracking-wider text-amber-300">
            <Users className="w-3.5 h-3.5" /> Leadership
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold">{founderPage.heroTitle}</h1>
          <p className="text-slate-200 max-w-2xl text-base">{founderPage.heroSubtitle}</p>
        </div>
      </section>

      {/* Founder Big Portrait & Bio */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start bg-white rounded-3xl border border-slate-200 shadow-xl p-6 sm:p-10">
          <div className="lg:col-span-5 space-y-4">
            <div className="overflow-hidden rounded-3xl border-4 border-slate-100 shadow-lg bg-slate-100">
              <img
                src={settings.founderImageUrl}
                alt={settings.founderName}
                className="w-full h-[380px] sm:h-[460px] object-cover"
              />
            </div>
            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 text-center">
              <p className="text-xl font-extrabold text-slate-900">{settings.founderName}</p>
              <p className="text-sm font-semibold mt-0.5" style={{ color: settings.secondaryColor }}>
                {settings.founderRole}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div>
              <span
                className="text-xs font-extrabold uppercase tracking-widest"
                style={{ color: settings.secondaryColor }}
              >
                Founder&apos;s Profile
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-1">
                {founderPage.bioHeading}
              </h2>
            </div>

            <div
              className="rounded-2xl p-6 text-white shadow-md space-y-2"
              style={{ backgroundColor: settings.primaryColor }}
            >
              <Quote className="w-8 h-8 text-amber-300 opacity-90" />
              <p className="italic text-base sm:text-lg leading-relaxed">
                “{founderPage.visionNote}”
              </p>
            </div>

            <p className="text-slate-600 text-base leading-relaxed whitespace-pre-wrap">
              {founderPage.bioBody}
            </p>

            {founderPage.achievements.length > 0 && (
              <div className="space-y-3 pt-2">
                <h3 className="text-lg font-extrabold text-slate-900">Key Milestones</h3>
                <ul className="space-y-2.5">
                  {founderPage.achievements.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-700 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3"
                    >
                      <CheckCircle2
                        className="w-5 h-5 shrink-0 mt-0.5"
                        style={{ color: settings.accentColor }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/about/our-team"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-white"
                style={{ backgroundColor: settings.secondaryColor }}
              >
                Meet Our Team <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/initiatives"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold border border-slate-200 text-slate-800 hover:bg-slate-50"
              >
                Explore Initiatives
              </Link>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
