"use client";

import { useState } from "react";
import { Building2, Check, Copy } from "lucide-react";
import type { BankDetailsData } from "@/lib/site-data";

interface BankDetailsBoxProps {
  bankDetails: BankDetailsData;
  primaryColor: string;
}

export function BankDetailsBox({ bankDetails, primaryColor }: BankDetailsBoxProps) {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  async function handleCopy(label: string, value: string) {
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Ignore clipboard failures on restricted contexts
    }
  }

  const rows: { key: string; label: string; value: string; mono?: boolean; copyable?: boolean }[] = [
    { key: "account_name", label: "Account Name", value: bankDetails.accountName || "To be updated by Admin" },
    {
      key: "account_number",
      label: "Account Number",
      value: bankDetails.accountNumber || "To be updated by Admin",
      mono: Boolean(bankDetails.accountNumber),
      copyable: Boolean(bankDetails.accountNumber),
    },
    {
      key: "upi_id",
      label: "UPI ID",
      value: bankDetails.upiId || "To be updated by Admin",
      mono: Boolean(bankDetails.upiId),
      copyable: Boolean(bankDetails.upiId),
    },
    { key: "bank_name", label: "Bank Name", value: bankDetails.bankName || "To be updated by Admin" },
    {
      key: "ifsc_code",
      label: "IFSC Code",
      value: bankDetails.ifscCode || "To be updated by Admin",
      mono: Boolean(bankDetails.ifscCode),
      copyable: Boolean(bankDetails.ifscCode),
    },
    { key: "branch", label: "Branch", value: bankDetails.branch || "To be updated by Admin" },
  ];

  return (
    <div className="rounded-3xl bg-white border border-slate-200 p-6 shadow-md space-y-4">
      <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center text-white shrink-0"
          style={{ backgroundColor: primaryColor }}
        >
          <Building2 className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-lg font-extrabold text-slate-900">Bank Details</h2>
          <p className="text-xs text-slate-500">Direct Bank Transfer &amp; UPI Information</p>
        </div>
      </div>

      <div className="divide-y divide-slate-100">
        {rows.map((row) => (
          <div key={row.key} className="py-2.5 flex items-center justify-between gap-3 text-sm">
            <div className="min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                {row.label}
              </p>
              <p
                className={`font-semibold truncate ${
                  row.value === "To be updated by Admin"
                    ? "text-slate-400 italic text-xs font-normal"
                    : "text-slate-900"
                } ${row.mono ? "font-mono" : ""}`}
              >
                {row.value}
              </p>
            </div>
            {row.copyable && (
              <button
                type="button"
                onClick={() => handleCopy(row.key, row.value)}
                aria-label={`Copy ${row.label}`}
                className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700 transition"
              >
                {copiedField === row.key ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" /> Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" /> Copy
                  </>
                )}
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
