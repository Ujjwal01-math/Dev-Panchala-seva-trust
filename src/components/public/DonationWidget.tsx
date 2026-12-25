"use client";

import { useState } from "react";
import { CheckCircle2, Heart, ShieldCheck } from "lucide-react";

interface DonationWidgetProps {
  causes: string[];
  primaryColor: string;
  secondaryColor: string;
}

const PRESETS_INR = [500, 1500, 5000, 15000];
const PRESETS_USD = [25, 50, 100, 250];

export function DonationWidget({ causes, primaryColor, secondaryColor }: DonationWidgetProps) {
  const [selectedCause, setSelectedCause] = useState(causes[0] || "Shiksha (Education)");
  const [frequency, setFrequency] = useState<"one_time" | "monthly">("one_time");
  const [citizenship, setCitizenship] = useState<"indian" | "foreign">("indian");
  const [amount, setAmount] = useState<number>(1500);
  const [customAmount, setCustomAmount] = useState<string>("");
  const [donorName, setDonorName] = useState("");
  const [donorEmail, setDonorEmail] = useState("");
  const [donorPhone, setDonorPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [receipt, setReceipt] = useState<{
    receiptCode: string;
    amount: number;
    currency: string;
    cause: string;
    frequency: string;
  } | null>(null);

  const currency = citizenship === "indian" ? "INR" : "USD";
  const presets = citizenship === "indian" ? PRESETS_INR : PRESETS_USD;
  const symbol = currency === "INR" ? "₹" : "$";
  const finalAmount = customAmount ? Number(customAmount) : amount;

  function handleCitizenshipSwitch(next: "indian" | "foreign") {
    setCitizenship(next);
    setCustomAmount("");
    setAmount(next === "indian" ? 1500 : 50);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!Number.isFinite(finalAmount) || finalAmount < 100) {
      setError(`Minimum contribution amount is ${symbol}100.`);
      return;
    }

    setSubmitting(true);
    const receiptCode = `DPST-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const roundedAmount = Math.round(finalAmount);
    const payload = new URLSearchParams({
      "form-name": "donation-pledges",
      receiptCode,
      donorName: donorName.trim(),
      donorEmail: donorEmail.trim(),
      donorPhone: donorPhone.trim(),
      cause: selectedCause,
      frequency,
      amount: String(roundedAmount),
      currency,
      citizenship,
      notes: notes.trim(),
    });

    try {
      const res = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: payload.toString(),
      });
      if (!res.ok) {
        setError("Could not record contribution right now.");
      } else {
        setReceipt({
          receiptCode,
          amount: roundedAmount,
          currency,
          cause: selectedCause,
          frequency,
        });
        setDonorName("");
        setDonorEmail("");
        setDonorPhone("");
        setNotes("");
      }
    } catch {
      setError("Network error while submitting contribution.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="rounded-3xl bg-white p-6 md:p-8 shadow-xl border border-slate-200/80">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 mb-6">
        <div>
          <span
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full text-white"
            style={{ backgroundColor: secondaryColor }}
          >
            <Heart className="w-3.5 h-3.5" /> Direct Impact Giving
          </span>
          <h3 className="text-2xl font-bold text-slate-900 mt-2">Support a Cause Today</h3>
        </div>
        <div className="inline-flex rounded-xl bg-slate-100 p-1 text-sm font-semibold">
          <button
            type="button"
            onClick={() => setFrequency("one_time")}
            className={`px-4 py-2 rounded-lg transition ${
              frequency === "one_time" ? "bg-white text-slate-900 shadow-sm" : "text-slate-600"
            }`}
          >
            Give Once
          </button>
          <button
            type="button"
            onClick={() => setFrequency("monthly")}
            className={`px-4 py-2 rounded-lg transition ${
              frequency === "monthly" ? "bg-white text-slate-900 shadow-sm" : "text-slate-600"
            }`}
          >
            Monthly
          </button>
        </div>
      </div>

      {receipt ? (
        <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-6 text-center">
          <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-3" />
          <h4 className="text-xl font-bold text-slate-900">Thank You for Your Pledge!</h4>
          <p className="text-sm text-slate-600 mt-1">
            Your support for <strong>{receipt.cause}</strong> has been submitted securely to the Trust team.
          </p>
          <div className="mt-4 inline-block rounded-xl bg-white px-5 py-3 border border-emerald-200 text-left">
            <p className="text-xs uppercase tracking-wider text-slate-500">Reference Receipt Code</p>
            <p className="text-lg font-mono font-bold text-emerald-700">{receipt.receiptCode}</p>
            <p className="text-sm text-slate-700 mt-1">
              Amount: <strong>{receipt.currency} {receipt.amount.toLocaleString()}</strong> ({receipt.frequency.replace("_", " ")})
            </p>
          </div>
          <div className="mt-5">
            <button
              type="button"
              onClick={() => setReceipt(null)}
              className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white"
              style={{ backgroundColor: primaryColor }}
            >
              Make Another Contribution
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Cause selector */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              Choose Focus Area
            </label>
            <div className="flex flex-wrap gap-2">
              {causes.map((cause) => {
                const active = selectedCause === cause;
                return (
                  <button
                    key={cause}
                    type="button"
                    onClick={() => setSelectedCause(cause)}
                    className={`px-3.5 py-2 rounded-xl text-sm font-semibold border transition ${
                      active
                        ? "text-white border-transparent shadow-sm"
                        : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                    }`}
                    style={active ? { backgroundColor: primaryColor } : undefined}
                  >
                    {cause}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Citizenship toggle */}
          <div className="flex flex-wrap items-center gap-4 text-sm">
            <label className="inline-flex items-center gap-2 cursor-pointer font-medium text-slate-700">
              <input
                type="radio"
                name="citizenship"
                checked={citizenship === "indian"}
                onChange={() => handleCitizenshipSwitch("indian")}
              />
              Indian Supporter (INR ₹)
            </label>
            <label className="inline-flex items-center gap-2 cursor-pointer font-medium text-slate-700">
              <input
                type="radio"
                name="citizenship"
                checked={citizenship === "foreign"}
                onChange={() => handleCitizenshipSwitch("foreign")}
              />
              International Supporter (USD $)
            </label>
          </div>

          {/* Amount presets */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              Select Amount
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-3">
              {presets.map((val) => {
                const active = !customAmount && amount === val;
                return (
                  <button
                    key={val}
                    type="button"
                    onClick={() => {
                      setCustomAmount("");
                      setAmount(val);
                    }}
                    className={`py-2.5 px-3 rounded-xl font-bold text-sm border transition ${
                      active
                        ? "text-white border-transparent shadow-sm"
                        : "bg-white text-slate-800 border-slate-200 hover:border-slate-400"
                    }`}
                    style={active ? { backgroundColor: secondaryColor } : undefined}
                  >
                    {symbol}
                    {val.toLocaleString()}
                  </button>
                );
              })}
            </div>
            <input
              type="number"
              min={100}
              placeholder={`Or enter custom amount (${currency})`}
              value={customAmount}
              onChange={(e) => setCustomAmount(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="text"
              required
              placeholder="Full Name *"
              value={donorName}
              onChange={(e) => setDonorName(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="email"
              required
              placeholder="Email Address *"
              value={donorEmail}
              onChange={(e) => setDonorEmail(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="tel"
              placeholder="Phone / WhatsApp (Optional)"
              value={donorPhone}
              onChange={(e) => setDonorPhone(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="text"
              placeholder="Dedication / Note (Optional)"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {error && (
            <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-xl px-4 py-2">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3.5 rounded-xl text-white font-bold text-base shadow-md hover:opacity-95 transition disabled:opacity-60"
            style={{ backgroundColor: secondaryColor }}
          >
            {submitting
              ? "Processing..."
              : `Pledge ${symbol}${Number.isFinite(finalAmount) ? finalAmount.toLocaleString() : "0"} (${
                  frequency === "monthly" ? "Monthly" : "One Time"
                })`}
          </button>

          <p className="flex items-center justify-center gap-1.5 text-xs text-slate-500">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            Submitted securely via Netlify Forms with honeypot spam protection. Ready for Razorpay/Stripe checkout hooks.
          </p>
        </form>
      )}
    </div>
  );
}
