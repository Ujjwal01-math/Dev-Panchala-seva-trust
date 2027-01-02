import { Heart, ShieldCheck } from "lucide-react";
import { BankDetailsBox } from "@/components/public/BankDetailsBox";
import { DonationWidget } from "@/components/public/DonationWidget";
import { SiteShell } from "@/components/public/SiteShell";
import { getPublicSiteData } from "@/lib/site-data";

export default function DonatePage() {
  const { settings, bankDetails, donatePage } = getPublicSiteData();

  return (
    <SiteShell settings={settings}>
      {/* Hero Banner */}
      <section className="relative pt-32 pb-20 px-4 text-white bg-slate-950 overflow-hidden">
        <img
          src={donatePage.heroImage}
          alt={donatePage.heroTitle}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(100deg, rgba(15,23,42,0.86) 0%, rgba(15,23,42,0.52) 100%)",
          }}
        />
        <div className="relative max-w-7xl mx-auto space-y-3 animate-fade-up">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/15 text-xs font-bold uppercase tracking-wider text-amber-300">
            <Heart className="w-3.5 h-3.5" /> Donate &amp; Support
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold max-w-3xl">
            {donatePage.heroTitle}
          </h1>
          <p className="text-slate-200 max-w-2xl text-base">{donatePage.heroSubtitle}</p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-14 space-y-10">
        {/* Appeal / Purpose Photo Card (Admin uploads why funds are needed) */}
        {(donatePage.appealImage || donatePage.appealDescription) && (
          <div className="rounded-3xl bg-white border border-slate-200 shadow-md overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center">
            {donatePage.appealImage && (
              <div className="lg:col-span-6 bg-slate-100 h-64 sm:h-80 lg:h-full">
                <img
                  src={donatePage.appealImage}
                  alt={donatePage.appealTitle || "Donation appeal"}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <div
              className={`${
                donatePage.appealImage ? "lg:col-span-6" : "lg:col-span-12"
              } p-6 sm:p-8 space-y-3`}
            >
              <span
                className="inline-block px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider text-white"
                style={{ backgroundColor: settings.secondaryColor }}
              >
                Why We Are Raising Funds
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                {donatePage.appealTitle}
              </h2>
              {donatePage.appealDescription && (
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed whitespace-pre-wrap">
                  {donatePage.appealDescription}
                </p>
              )}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Donation Form + Dynamic Amount-Locked UPI QR */}
          <div className="lg:col-span-7">
            <DonationWidget
              primaryColor={settings.primaryColor}
              secondaryColor={settings.secondaryColor}
              upiId={bankDetails.upiId}
              accountName={bankDetails.accountName}
              staticQrImage={bankDetails.qrCodeImage}
            />
          </div>

          {/* Right Column: Always-visible Bank Details Box + Impact Tiers */}
          <div className="lg:col-span-5 space-y-5">
            <BankDetailsBox
              bankDetails={bankDetails}
              primaryColor={settings.primaryColor}
            />

            {donatePage.impactTiers.length > 0 && (
              <div className="rounded-3xl bg-white border border-slate-200 p-6 shadow-md space-y-4">
                <h2 className="text-lg font-extrabold text-slate-900">
                  How Your Contribution Helps
                </h2>
                <div className="space-y-3 text-sm">
                  {donatePage.impactTiers.map((tier) => (
                    <div
                      key={tier.title}
                      className="p-4 rounded-2xl bg-slate-50 border border-slate-200"
                    >
                      <p className="font-extrabold text-slate-900">
                        <span style={{ color: settings.secondaryColor }}>{tier.amount}</span> —{" "}
                        {tier.title}
                      </p>
                      <p className="text-slate-600 text-xs mt-1">{tier.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {donatePage.note && (
              <div className="rounded-2xl bg-slate-900 text-slate-200 p-5 text-xs flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <p className="leading-relaxed">{donatePage.note}</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
