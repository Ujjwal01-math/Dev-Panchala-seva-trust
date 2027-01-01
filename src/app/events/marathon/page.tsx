import Link from "next/link";
import { ArrowRight, Calendar, Flag, MapPin } from "lucide-react";
import { SiteShell } from "@/components/public/SiteShell";
import { getPublicSiteData } from "@/lib/site-data";

export default function MarathonPage() {
  const { settings, marathonPage } = getPublicSiteData();

  return (
    <SiteShell settings={settings}>
      {/* Hero Banner */}
      <section className="relative pt-32 pb-20 px-4 text-white bg-slate-950 overflow-hidden">
        <img
          src={marathonPage.heroImage}
          alt={marathonPage.heroTitle}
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
            <Flag className="w-3.5 h-3.5" /> Events • Marathon
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold max-w-3xl">
            {marathonPage.heroTitle}
          </h1>
          <p className="text-slate-200 max-w-2xl text-base">{marathonPage.heroSubtitle}</p>
          <div className="flex flex-wrap gap-3 pt-2 text-xs font-bold">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/15 border border-white/20">
              <Calendar className="w-3.5 h-3.5 text-amber-300" /> {marathonPage.eventDate}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/15 border border-white/20">
              <MapPin className="w-3.5 h-3.5 text-amber-300" /> {marathonPage.location}
            </span>
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      {marathonPage.stats.length > 0 && (
        <section className="relative z-10 max-w-6xl mx-auto px-4 -mt-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 bg-white rounded-3xl shadow-xl border border-slate-100 p-6 text-center">
            {marathonPage.stats.map((st) => (
              <div key={st.label} className="p-2">
                <p
                  className="text-2xl sm:text-3xl font-extrabold"
                  style={{ color: settings.primaryColor }}
                >
                  {st.value}
                </p>
                <p className="text-xs sm:text-sm font-semibold text-slate-600 mt-1">{st.label}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Description & Highlights */}
      <section className="max-w-7xl mx-auto px-4 py-16 space-y-12">
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8 space-y-4">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            About the Marathon
          </h2>
          <p className="text-slate-600 text-base leading-relaxed whitespace-pre-wrap">
            {marathonPage.description}
          </p>
          <div className="pt-2">
            <Link
              href="/messages"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-white"
              style={{ backgroundColor: settings.secondaryColor }}
            >
              Register / Volunteer for Marathon <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {marathonPage.highlights.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {marathonPage.highlights.map((h) => (
              <div
                key={h.title}
                className="rounded-3xl bg-white border border-slate-200 p-6 shadow-sm space-y-2"
              >
                <h3 className="text-lg font-extrabold text-slate-900">{h.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{h.description}</p>
              </div>
            ))}
          </div>
        )}

        {marathonPage.gallery.length > 0 && (
          <div className="space-y-6">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Marathon Moments
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {marathonPage.gallery.map((photo) => (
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
