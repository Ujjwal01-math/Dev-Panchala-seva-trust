"use client";

import { useState } from "react";
import { CheckCircle2, Mail, MessageSquare, Send } from "lucide-react";

interface MessagingHubProps {
  primaryColor: string;
  accentColor: string;
  whatsappNumber: string;
  contactEmail: string;
}

export function MessagingHub({
  primaryColor,
  accentColor,
  whatsappNumber,
  contactEmail,
}: MessagingHubProps) {
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [senderPhone, setSenderPhone] = useState("");
  const [category, setCategory] = useState<
    "contact" | "volunteer" | "partnership" | "donation_query"
  >("contact");
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState("");
  const [sentTicket, setSentTicket] = useState<string | null>(null);

  async function handleSend(e: React.FormEvent) {
    e.preventDefault();
    setSendError("");
    setSending(true);

    const ticketCode = `MSG-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const payload = new URLSearchParams({
      "form-name": "trust-messages",
      ticketCode,
      senderName: senderName.trim(),
      senderEmail: senderEmail.trim(),
      senderPhone: senderPhone.trim(),
      category,
      subject: subject.trim(),
      body: body.trim(),
    });

    try {
      const res = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: payload.toString(),
      });
      if (!res.ok) {
        setSendError("Unable to submit message right now. Please try WhatsApp or email.");
      } else {
        setSentTicket(ticketCode);
        setSenderName("");
        setSenderEmail("");
        setSenderPhone("");
        setSubject("");
        setBody("");
      }
    } catch {
      setSendError("Network error while sending message.");
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="rounded-3xl bg-white p-6 md:p-8 shadow-xl border border-slate-200/80">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 mb-6">
        <div className="flex items-center gap-2.5">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center text-white"
            style={{ backgroundColor: primaryColor }}
          >
            <MessageSquare className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-900">Direct Trust Messaging</h3>
            <p className="text-xs text-slate-500">
              Delivered via Netlify Forms &amp; direct Trust channels
            </p>
          </div>
        </div>
      </div>

      {sentTicket ? (
        <div className="rounded-2xl bg-blue-50 border border-blue-200 p-6 text-center">
          <CheckCircle2 className="w-11 h-11 text-blue-700 mx-auto mb-2" />
          <h4 className="text-lg font-bold text-slate-900">Message Sent to Trust Inbox</h4>
          <p className="text-sm text-slate-600 mt-1">
            Our team has received your inquiry. Keep this reference code for follow-up:
          </p>
          <p className="mt-3 inline-block px-4 py-2 rounded-xl bg-white border border-blue-200 font-mono text-lg font-bold text-blue-800">
            {sentTicket}
          </p>
          <div className="mt-5 flex justify-center gap-3">
            <a
              href={`mailto:${contactEmail}?subject=${encodeURIComponent(`Follow-up ${sentTicket}`)}`}
              className="px-4 py-2 rounded-xl text-sm font-semibold text-white"
              style={{ backgroundColor: primaryColor }}
            >
              Email Directly
            </a>
            <button
              type="button"
              onClick={() => setSentTicket(null)}
              className="px-4 py-2 rounded-xl text-sm font-semibold bg-white border border-slate-200 text-slate-700"
            >
              Send Another
            </button>
          </div>
        </div>
      ) : (
        <form
          name="trust-messages"
          method="POST"
          data-netlify="true"
          onSubmit={handleSend}
          className="space-y-4"
        >
          <input type="hidden" name="form-name" value="trust-messages" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="text"
              name="senderName"
              required
              placeholder="Your Full Name *"
              value={senderName}
              onChange={(e) => setSenderName(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="email"
              name="senderEmail"
              required
              placeholder="Email Address *"
              value={senderEmail}
              onChange={(e) => setSenderEmail(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="tel"
              name="senderPhone"
              placeholder="Phone / WhatsApp"
              value={senderPhone}
              onChange={(e) => setSenderPhone(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <select
              name="category"
              value={category}
              onChange={(e) =>
                setCategory(
                  e.target.value as "contact" | "volunteer" | "partnership" | "donation_query"
                )
              }
              className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="contact">General Inquiry</option>
              <option value="volunteer">Volunteer Registration</option>
              <option value="partnership">CSR / Institutional Partnership</option>
              <option value="donation_query">Donation / Receipt Support</option>
            </select>
          </div>
          <input
            type="text"
            name="subject"
            required
            placeholder="Subject *"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <textarea
            name="body"
            required
            rows={4}
            placeholder="Write your message, volunteer interest, or partnership proposal... *"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {sendError && (
            <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-xl px-4 py-2">
              {sendError}
            </p>
          )}
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              disabled={sending}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white font-semibold text-sm shadow-sm hover:opacity-95 disabled:opacity-60"
              style={{ backgroundColor: primaryColor }}
            >
              <Send className="w-4 h-4" />
              {sending ? "Sending..." : "Send Secure Message"}
            </button>
            <a
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-white font-semibold text-sm shadow-sm hover:opacity-95"
              style={{ backgroundColor: accentColor }}
            >
              <Mail className="w-4 h-4" />
              Chat on WhatsApp
            </a>
          </div>
        </form>
      )}
    </div>
  );
}
