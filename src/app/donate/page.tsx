import { Building2, Heart, QrCode, ShieldCheck } from "lucide-react";
import { DonationWidget } from "@/components/public/DonationWidget";
import { SiteShell } from "@/components/public/SiteShell";
import { getPublicSiteData } from "@/lib/site-data";

export default function DonatePage() {
  const { settings, programs, donatePage } = getPublicSiteData();

  const causes =
    programs.length > 0
      ? programs.map((p) => p.title)
      : ["Shiksha (Education)", "Paryavaran (Environment)", "Samajik Gatividhiyan (Social Welfare)"];

  const hasBankDetails = Boolean(
    donatePage.upiId || donatePage.qrCodeImage || donatePage.accountNumber
  );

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

      <section className="max-w-7xl mx-auto px-4 py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7">
          <DonationWidget
            causes={causes}
            primaryColor={settings.primaryColor}
            secondaryColor={settings.secondaryColor}
          />
        </div>

        <div className="lg:col-span-5 space-y-5">
          {/* Impact Tiers */}
          {donatePage.impactTiers.length > 0 && (
            <div className="rounded-3xl bg-white border border-slate-200 p-6 shadow-md space-y-4">
              <h2 className="text-xl font-bold text-slate-900">How Your Contribution Helps</h2>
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

          {/* Optional UPI / QR Code & Bank Transfer Details (editable from /admin/) */}
          {hasBankDetails && (
            <div className="rounded-3xl bg-white border border-slate-200 p-6 shadow-md space-y-4">
              <div className="flex items-center gap-2">
                <QrCode className="w-5 h-5" style={{ color: settings.primaryColor }} />
                <h2 className="text-lg font-bold text-slate-900">Direct UPI &amp; Bank Transfer</h2>
              </div>

              {donatePage.qrCodeImage && (
                <div className="text-center bg-slate-50 border border-slate-200 rounded-2xl p-4">
                  <img
                    src={donatePage.qrCodeImage}
                    alt="UPI QR Code"
                    className="w-48 h-48 mx-auto object-contain rounded-xl bg-white p-2 border border-slate-200"
                  />
                </div>
              )}

              {donatePage.upiId && (
                <p className="text-sm bg-blue-50 border border-blue-100 rounded-xl px-4 py-2.5">
                  <strong>UPI ID:</strong> <span className="font-mono">{donatePage.upiId}</span>
                </p>
              )}

              {donatePage.accountNumber && (
                <div className="text-sm space-y-1 bg-slate-50 border border-slate-200 rounded-xl p-4">
                  <p className="font-bold flex items-center gap-1.5 text-slate-800 mb-1">
                    <Building2 className="w-4 h-4" /> Bank Details
                  </p>
                  <p><strong>Account Name:</strong> {donatePage.accountName}</p>
                  {donatePage.bankName && <p><strong>Bank:</strong> {donatePage.bankName}</p>}
                  <p><strong>Account No:</strong> <span className="font-mono">{donatePage.accountNumber}</span></p>
                  {donatePage.ifscCode && <p><strong>IFSC:</strong> <span className="font-mono">{donatePage.ifscCode}</span></p>}
                </div>
              )}
            </div>
          )}

          {donatePage.note && (
            <div className="rounded-2xl bg-slate-900 text-slate-200 p-5 text-xs flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <p className="leading-relaxed">{donatePage.note}</p>
            </div>
          )}
        </div>
      </section>
    </SiteShell>
  );
}
