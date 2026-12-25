import { ProgramsGridClient } from "@/components/public/ProgramsGridClient";
import { SevaImpactExplorer } from "@/components/public/SevaImpactExplorer";
import { SiteShell } from "@/components/public/SiteShell";
import { getPublicSiteData } from "@/lib/site-data";

export default function ProgramsPage() {
  const { settings, programs } = getPublicSiteData();

  return (
    <SiteShell settings={settings}>
      <section
        className="pt-32 pb-14 px-4 text-white"
        style={{
          background: `linear-gradient(120deg, ${settings.primaryColor} 0%, #0F172A 100%)`,
        }}
      >
        <div className="max-w-7xl mx-auto space-y-3 animate-fade-up">
          <span className="inline-block px-3.5 py-1 rounded-full bg-white/15 text-xs font-bold uppercase tracking-wider text-amber-300">
            शिक्षा • पर्यावरण • सामाजिक गतिविधियाँ
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold">
            Programs & Regional Impact Map
          </h1>
          <p className="text-slate-200 max-w-2xl text-sm sm:text-base">
            Explore our active grassroots programs and district-level outreach across Jammu & Kashmir.
          </p>
        </div>
      </section>

      <SevaImpactExplorer />

      <section className="max-w-7xl mx-auto px-4 pb-20">
        <div className="mb-10">
          <h2 className="text-3xl font-extrabold text-slate-900">Active Trust Initiatives</h2>
          <p className="text-slate-600 mt-1">
            Managed directly in Git via Decap CMS (<code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">src/data/site-settings.json</code>).
          </p>
        </div>
        <ProgramsGridClient
          programs={programs}
          primaryColor={settings.primaryColor}
          secondaryColor={settings.secondaryColor}
          accentColor={settings.accentColor}
        />
      </section>
    </SiteShell>
  );
}
