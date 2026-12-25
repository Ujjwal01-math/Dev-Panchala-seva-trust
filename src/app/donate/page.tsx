import { ShieldCheck } from "lucide-react";
import { DonationWidget } from "@/components/public/DonationWidget";
import { SiteShell } from "@/components/public/SiteShell";
import { getPublicSiteData } from "@/lib/site-data";

export default function DonatePage() {
  const { settings, programs } = getPublicSiteData();

  const causes =
    programs.length > 0
      ? programs.map((p) => p.title)
      : ["Shiksha (Education)", "Paryavaran (Environment)", "Samajik Gatividhiyan (Social Welfare)"];

  return (
    <SiteShell settings={settings}>
      <section
        className="pt-32 pb-14 px-4 text-white"
        style={{
          background: `linear-gradient(120deg, ${settings.primaryColor} 0%, #0F172A 100%)`,
        }}
      >
        <div className="max-w-7xl mx-auto space-y-3 animate-fade-up">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/15 text-xs font-bold uppercase tracking-wider text-amber-300">
            <ShieldCheck className="w-3.5 h-3.5" /> Transparent Grassroots Giving
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold">
            Donate & Empower Communities
          </h1>
          <p className="text-slate-200 max-w-2xl text-sm sm:text-base">
            Every contribution generates an instant reference receipt code and submits securely to the Trust inbox.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7">
          <DonationWidget
            causes={causes}
            primaryColor={settings.primaryColor}
            secondaryColor={settings.secondaryColor}
          />
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-3xl bg-white border border-slate-200 p-6 shadow-md space-y-4">
            <h2 className="text-xl font-bold text-slate-900">How Your Contribution Helps</h2>
            <div className="space-y-3 text-sm">
              <div className="p-3.5 rounded-2xl bg-blue-50 border border-blue-100">
                <p className="font-bold text-blue-900">₹500 — School Kit for 1 Student</p>
                <p className="text-slate-600 text-xs mt-0.5">Notebooks, textbooks, pens & school bag for an entire term.</p>
              </div>
              <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-100">
                <p className="font-bold text-emerald-900">₹1,500 — 15 Native Himalayan Saplings</p>
                <p className="text-slate-600 text-xs mt-0.5">Includes bamboo tree guards and 2 years of volunteer watering care.</p>
              </div>
              <div className="p-3.5 rounded-2xl bg-orange-50 border border-orange-100">
                <p className="font-bold text-orange-900">₹5,000 — Community Health & Winter Relief</p>
                <p className="text-slate-600 text-xs mt-0.5">Supports medical checkups and warm blankets for 10 families.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
