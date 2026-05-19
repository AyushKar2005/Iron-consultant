"use client";

import type { ReactNode } from "react";
import { useMemo, useState } from "react";
import { Loader2, Send, ShieldCheck } from "lucide-react";

const businessTypes = [
  "Mining Operation",
  "Logistics Fleet",
  "Industrial Trader",
  "Corporate Buyer",
  "Real Estate Investor",
];
const formShell =
  "glass-panel transform-gpu rounded-3xl border border-slate-700/60 bg-slate-950/45 shadow-2xl shadow-black/30 backdrop-blur-xl transition-all duration-300 motion-safe:hover:-translate-y-1 hover:border-amber-500/45 hover:bg-slate-950/60";

export default function VerifiedCorporateForm() {
  const [businessType, setBusinessType] = useState("");
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  const [message, setMessage] = useState("");

  const contextualPlaceholder = useMemo(() => {
    if (businessType === "Mining Operation") {
      return "Mention grade requirement, dispatch frequency, and preferred mine belt.";
    }

    if (businessType === "Logistics Fleet") {
      return "Mention fleet size, route coverage, truck type, and movement capacity.";
    }

    if (businessType === "Real Estate Investor") {
      return "Mention preferred land size, lease/purchase intent, and location preference.";
    }

    return "Mention your business requirement and expected timeline.";
  }, [businessType]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;

    setStatus("loading");
    setMessage("");

    const formData = new FormData(form);

    const payload = {
      companyName: formData.get("companyName"),
      natureOfBusiness: formData.get("natureOfBusiness"),
      registeredOfficeAddress: formData.get("registeredOfficeAddress"),
      gstin: formData.get("gstin"),
      cinNumber: formData.get("cinNumber"),
      intent: formData.get("intent"),
      message: formData.get("message"),
    };

    try {
      const response = await fetch("/api/verify-corporate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok) {
        setStatus("error");
        setMessage(result.error || "Submission failed.");
        return;
      }

      setStatus("success");
      setMessage("Corporate inquiry submitted successfully.");

      form.reset();
      setBusinessType("");
    } catch {
      setStatus("error");
      setMessage("Network error. Please try again.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className={`${formShell} p-6 md:p-8`}>
      <div className="mb-8 flex items-center gap-3 border-b border-slate-800/80 pb-6">
        <div className="grid h-11 w-11 place-items-center rounded-xl border border-amber-500/40 bg-amber-500/10 text-amber-400 shadow-lg shadow-amber-950/20 backdrop-blur-xl">
          <ShieldCheck size={22} />
        </div>

        <div>
          <h2 className="text-xl font-black text-white">
            Verified Corporate Form
          </h2>

          <p className="text-sm text-slate-400">
            Regulatory fields are required for duplicate-safe intake.
          </p>
        </div>
      </div>

      <div className="grid gap-5">
        <Field label="Company Name">
          <input
            name="companyName"
            required
            className="input-shell rounded-xl px-4 py-3 transition-all duration-300 focus:-translate-y-0.5 focus:border-amber-500/70"
          />
        </Field>

        <Field label="Nature of Business">
          <select
            name="natureOfBusiness"
            required
            value={businessType}
            onChange={(event) => setBusinessType(event.target.value)}
            className="input-shell rounded-xl px-4 py-3 transition-all duration-300 focus:-translate-y-0.5 focus:border-amber-500/70"
          >
            <option value="">Select business type</option>

            {businessTypes.map((type) => (
              <option key={type}>{type}</option>
            ))}
          </select>
        </Field>

        <Field label="Registered Office Address">
          <textarea
            name="registeredOfficeAddress"
            required
            rows={3}
            className="input-shell rounded-xl px-4 py-3 transition-all duration-300 focus:-translate-y-0.5 focus:border-amber-500/70"
          />
        </Field>

        <div className="grid gap-5 md:grid-cols-2">
          <Field label="GSTIN">
            <input
              name="gstin"
              required
              maxLength={15}
              className="input-shell rounded-xl px-4 py-3 uppercase transition-all duration-300 focus:-translate-y-0.5 focus:border-amber-500/70"
              placeholder="15-character GSTIN"
            />
          </Field>

          <Field label="CIN Number">
            <input
              name="cinNumber"
              required
              maxLength={21}
              className="input-shell rounded-xl px-4 py-3 uppercase transition-all duration-300 focus:-translate-y-0.5 focus:border-amber-500/70"
              placeholder="21-character CIN"
            />
          </Field>
        </div>

        <Field label="Requirement">
          <select
            name="intent"
            required
            className="input-shell rounded-xl px-4 py-3 transition-all duration-300 focus:-translate-y-0.5 focus:border-amber-500/70"
          >
            <option value="">Select requirement</option>

            <option>Iron Sourcing & Trading Consultancy</option>

            <option>Fleet Logistics & Transportation Systems</option>

            <option>Industrial Real Estate & Land Acquisition</option>
          </select>
        </Field>

        <Field label="Operational Notes">
          <textarea
            name="message"
            rows={4}
            placeholder={contextualPlaceholder}
            className="input-shell rounded-xl px-4 py-3 transition-all duration-300 focus:-translate-y-0.5 focus:border-amber-500/70"
          />
        </Field>
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
       className="mt-7 inline-flex w-full transform-gpu items-center justify-center gap-2 rounded-xl bg-amber-500 px-6 py-4 font-black text-slate-950 shadow-xl shadow-amber-950/30 transition-all duration-300 motion-safe:hover:-translate-y-1 motion-safe:hover:scale-[1.01] hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
      >
        {status === "loading" ? (
          <>
            <Loader2 size={18} className="animate-spin" />
            Processing Verification
          </>
        ) : (
          <>
            <Send size={18} />
            Submit Verification
          </>
        )}
      </button>

      {message && (
        <p
          className={`mt-4 rounded-xl border px-4 py-3 text-sm font-semibold shadow-lg backdrop-blur-xl ${
            status === "success"
              ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
              : "border-red-500/40 bg-red-500/10 text-red-300"
          }`}
        >
          {message}
        </p>
      )}
    </form>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <label className="block rounded-2xl border border-slate-800/60 bg-slate-950/30 p-3 shadow-lg shadow-black/10 backdrop-blur-xl transition-all duration-300 hover:border-amber-500/30 hover:bg-slate-950/45">
      <span className="mb-2 block text-sm font-bold text-slate-300">
        {label}
      </span>

      {children}
    </label>
  );
}