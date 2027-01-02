"use client";

import { useState } from "react";
import QRCode from "qrcode";
import { Check, CheckCircle2, Copy, Heart, QrCode, ShieldCheck, Smartphone } from "lucide-react";

interface DonationWidgetProps {
  primaryColor: string;
  secondaryColor: string;
  upiId: string;
  accountName: string;
  staticQrImage?: string;
}

const PRESETS_INR = [100, 500, 1500, 5000];
const PRESETS_USD = [25, 50, 100, 250];

export function DonationWidget({
  primaryColor,
  secondaryColor,
  upiId,
  accountName,
  staticQrImage,
}: DonationWidgetProps) {
  const [frequency, setFrequency] = useState<"one_time" | "monthly">("one_time");
  const [citizenship, setCitizenship] = useState<"indian" | "foreign">("indian");
  const [amount, setAmount] = useState<number>(500);
  const [customAmount, setCustomAmount] = useState<string>("");
  const [donorName, setDonorName] = useState("");
  const [donorEmail, setDonorEmail] = useState("");
  const [donorPhone, setDonorPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [receipt, setReceipt] = useState<{
    receiptCode: string;
    amount: number;
    currency: string;
    frequency: string;
    upiUrl: string;
    qrDataUrl: string;
  } | null>(null);

  const currency = citizenship === "indian" ? "INR" : "USD";
  const presets = citizenship === "indian" ? PRESETS_INR : PRESETS_USD;
  const symbol = currency === "INR" ? "₹" : "$";
  const finalAmount = customAmount ? Number(customAmount) : amount;

  function handleCitizenshipSwitch(next: "indian" | "foreign") {
    setCitizenship(next);
    setCustomAmount("");
    setAmount(next === "indian" ? 500 : 50);
  }

  async function copyUpi() {
    if (!upiId) return;
    try {
      await navigator.clipboard.writeText(upiId);
      setCopiedUpi(true);
      setTimeout(() => setCopiedUpi(false), 1800);
    } catch {
      // Ignore clipboard failures
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!Number.isFinite(finalAmount) || finalAmount < 1) {
      setError(`Please enter a valid amount (minimum ${symbol}1).`);
      return;
    }

    const roundedAmount = Math.round(finalAmount);
    setSubmitting(true);
    try {
      const res = await fetch("/api/donate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          donorName,
          donorEmail,
          donorPhone,
          cause: "General Support",
          frequency,
          amount: roundedAmount,
          currency,
          citizenship,
          notes,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Could not proceed with donation.");
        return;
      }

      const receiptCode: string = data.data.receiptCode;
      let upiUrl = "";
      let qrDataUrl = "";

      if (currency === "INR" && upiId.trim()) {
        const params = new URLSearchParams({
          pa: upiId.trim(),
          pn: (accountName || "Dev Panchala Sewa Trust").trim(),
          am: String(roundedAmount),
          cu: "INR",
          tn: `Donation ${receiptCode}`,
        });
        upiUrl = `upi://pay?${params.toString()}`;
        qrDataUrl = await QRCode.toDataURL(upiUrl, {
          width: 260,
          margin: 2,
          color: { dark: "#0F172A", light: "#FFFFFF" },
        });
      }

      setReceipt({
        receiptCode,
        amount: roundedAmount,
        currency,
        frequency,
        upiUrl,
        qrDataUrl,
      });
      setDonorName("");
      setDonorEmail("");
      setDonorPhone("");
      setNotes("");
    } catch {
      setError("Network error while preparing your donation QR.");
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
          <h3 className="text-2xl font-bold text-slate-900 mt-2">Donate Now</h3>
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
        <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-6 text-center space-y-4">
          <div className="space-y-1">
            <CheckCircle2 className="w-11 h-11 text-emerald-600 mx-auto" />
            <h4 className="text-xl font-extrabold text-slate-900">
              Scan QR to Pay {receipt.currency === "INR" ? "₹" : "$"}
              {receipt.amount.toLocaleString()}
            </h4>
            <p className="text-xs text-slate-600">
              Reference Code:{" "}
              <span className="font-mono font-bold text-emerald-800">{receipt.receiptCode}</span>
            </p>
          </div>

          {receipt.qrDataUrl ? (
            <div className="inline-flex flex-col items-center bg-white p-5 rounded-2xl border border-emerald-200 shadow-sm space-y-3">
              <img
                src={receipt.qrDataUrl}
                alt={`UPI QR Code for ₹${receipt.amount}`}
                className="w-56 h-56 object-contain"
              />
              <div className="text-center space-y-1">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Amount Locked in QR
                </p>
                <p className="text-2xl font-extrabold text-slate-900">
                  ₹{receipt.amount.toLocaleString()}
                </p>
                <p className="text-xs font-mono text-slate-600">{upiId}</p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                <a
                  href={receipt.upiUrl}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white shadow-sm"
                  style={{ backgroundColor: secondaryColor }}
                >
                  <Smartphone className="w-4 h-4" /> Pay with UPI App
                </a>
                <button
                  type="button"
                  onClick={copyUpi}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700"
                >
                  {copiedUpi ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" /> Copy UPI ID
                    </>
                  )}
                </button>
              </div>
              <p className="text-[11px] text-slate-500">
                Scan with PhonePe, Google Pay, Paytm, BHIM, or any UPI app.
              </p>
            </div>
          ) : staticQrImage && receipt.currency === "INR" ? (
            <div className="inline-flex flex-col items-center bg-white p-5 rounded-2xl border border-emerald-200 shadow-sm space-y-2">
              <img
                src={staticQrImage}
                alt="Trust UPI QR Code"
                className="w-52 h-52 object-contain"
              />
              <p className="text-xs text-slate-600">
                Please enter <strong>₹{receipt.amount.toLocaleString()}</strong> in your UPI app.
              </p>
            </div>
          ) : (
            <div className="rounded-xl bg-white border border-amber-200 p-4 text-xs text-amber-900 space-y-1">
              <QrCode className="w-6 h-6 text-amber-600 mx-auto" />
              <p className="font-bold">
                {receipt.currency === "USD"
                  ? "International transfer pledge received!"
                  : "UPI ID is not configured yet."}
              </p>
              <p className="text-slate-600">
                Please use the <strong>Bank Details</strong> box on this page to complete your{" "}
                <strong>
                  {receipt.currency} {receipt.amount.toLocaleString()}
                </strong>{" "}
                contribution.
              </p>
            </div>
          )}

          <div>
            <button
              type="button"
              onClick={() => setReceipt(null)}
              className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white"
              style={{ backgroundColor: primaryColor }}
            >
              Make Another Donation
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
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

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              Select or Enter Amount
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
              min={1}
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
            className="w-full py-3.5 rounded-xl text-white font-bold text-base shadow-md hover:opacity-95 transition disabled:opacity-60 inline-flex items-center justify-center gap-2"
            style={{ backgroundColor: secondaryColor }}
          >
            <QrCode className="w-5 h-5" />
            {submitting
              ? "Generating QR..."
              : `Donate ${symbol}${Number.isFinite(finalAmount) ? finalAmount.toLocaleString() : "0"} — Proceed to QR`}
          </button>

          <p className="flex items-center justify-center gap-1.5 text-xs text-slate-500">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            Instant UPI QR generated for your exact donation amount.
          </p>
        </form>
      )}
    </div>
  );
}
