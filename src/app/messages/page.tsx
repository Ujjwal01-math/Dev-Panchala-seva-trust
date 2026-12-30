import { Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import { MessagingHub } from "@/components/public/MessagingHub";
import { SiteShell } from "@/components/public/SiteShell";
import { getPublicSiteData } from "@/lib/site-data";

export default function MessagesPage() {
  const { settings } = getPublicSiteData();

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
            <MessageSquare className="w-3.5 h-3.5" /> Trust Messaging & Volunteer Desk
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold">
            Connect, Volunteer & Send Inquiries
          </h1>
          <p className="text-slate-200 max-w-2xl text-sm sm:text-base">
            Send a direct inquiry, volunteer request, or CSR partnership proposal directly to our Trust team.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7">
          <MessagingHub
            primaryColor={settings.primaryColor}
            accentColor={settings.accentColor}
            whatsappNumber={settings.whatsappNumber}
            contactEmail={settings.contactEmail}
          />
        </div>

        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-3xl bg-white border border-slate-200 p-6 shadow-md space-y-4">
            <h2 className="text-xl font-bold text-slate-900">Trust Office & Direct Channels</h2>
            <div className="space-y-3 text-sm text-slate-600">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 shrink-0 mt-0.5" style={{ color: settings.secondaryColor }} />
                <p>{settings.address}</p>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 shrink-0" style={{ color: settings.primaryColor }} />
                <p>{settings.contactEmail}</p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 shrink-0" style={{ color: settings.accentColor }} />
                <p>{settings.contactPhone}</p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl bg-slate-900 text-slate-200 p-6 space-y-2 text-sm">
            <h3 className="font-bold text-white text-base">Direct Response Channels</h3>
            <p className="text-slate-400">
              • Messages submitted here generate an instant Ticket ID and forward to the Trust inbox (when Web3Forms is configured) or via direct email.
            </p>
            <p className="text-slate-400">
              • For urgent volunteer or community support inquiries, click <strong>Chat on WhatsApp</strong> anytime.
            </p>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
