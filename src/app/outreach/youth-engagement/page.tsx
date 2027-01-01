import Link from "next/link";
import { ArrowRight, Users } from "lucide-react";
import { SiteShell } from "@/components/public/SiteShell";
import { getPublicSiteData } from "@/lib/site-data";

export default function YouthEngagementPage() {
  const { settings, youthEngagementPage } = getPublicSiteData();

  return (
    <SiteShell settings={settings}>
      {/* Hero Banner */}
      <section className="relative pt-32 pb-20 px-4 text-white bg-slate-950 overflow-hidden">
        <img
          src={youthEngagementPage.heroImage}
          alt={youthEngagementPage.heroTitle}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(100deg, rgba(15,23,42,0.86) 0%, rgba(15,23,42,0.48) 100%)",
          }}
        />
        <div className="relative max-w-7xl mx-auto space-y-4 animate-fade-up">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/15 text-xs font-bold uppercase tracking-wider text-amber-300">
            <Users className="w-3.5 h-3.5" /> Outreach • Youth Engagement
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold max-w-3xl">
            {youthEngagementPage.heroTitle}
          </h1>
          <p className="text-slate-200 max-w-2xl text-base">
            {youthEngagementPage.heroSubtitle}
          </p>
        </div>
      </section>

      {/* Stats Strip */}
      {youthEngagementPage.stats.length > 0 && (
        <section className="relative z-10 max-w-6xl mx-auto px-4 -mt-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 bg-white rounded-3xl shadow-xl border border-slate-100 p-6 text-center">
            {youthEngagementPage.stats.map((st) => (
              <div key={st.label} className="p-2">
                <p
                  className="text-2xl sm:text-3xl font-extrabold"
                  style={{ color: settings.accentColor }}
                >
                  {st.value}
                </p>
                <p className="text-xs sm:text-sm font-semibold text-slate-600 mt-1">{st.label}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Overview & Youth Programs */}
      <section className="max-w-7xl mx-auto px-4 py-16 space-y-12">
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8 space-y-4">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Empowering Youth for Grassroots Impact
          </h2>
          <p className="text-slate-600 text-base leading-relaxed whitespace-pre-wrap">
            {youthEngagementPage.description}
          </p>
          <div className="pt-2">
            <Link
              href="/messages"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-white"
              style={{ backgroundColor: settings.accentColor }}
            >
              Join as a Youth Volunteer <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {youthEngagementPage.programs.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {youthEngagementPage.programs.map((prog) => (
              <div
                key={prog.title}
                className="rounded-3xl bg-white border border-slate-200 overflow-hidden shadow-md flex flex-col"
              >
                <img
                  src={prog.image}
                  alt={prog.title}
                  className="w-full h-52 object-cover"
                />
                <div className="p-6 space-y-2 flex-1">
                  <h3 className="text-lg font-extrabold text-slate-900">{prog.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{prog.description}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {youthEngagementPage.gallery.length > 0 && (
          <div className="space-y-6">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Youth Outreach Highlights
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {youthEngagementPage.gallery.map((photo) => (
                <div
                  key={photo.title}
                  className="rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-sm"
                >
                  <img
                    src={photo.image}
                    alt={photo.title}
                    className="w-full h-56 object-cover"
                  />
                  <p className="p-4 font-bold text-slate-900">{photo.title}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </SiteShell>
  );
}
