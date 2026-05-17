"use client";

import { useMemo, useState } from "react";
import { Loader2, Send, ShieldCheck } from "lucide-react";

const businessTypes = [
  "Mining Operation",
  "Logistics Fleet",
  "Industrial Trader",
  "Corporate Buyer",
  "Real Estate Investor",
];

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
    <form onSubmit={handleSubmit} className="glass-panel p-6 md:p-8">
      <div className="mb-8 flex items-center gap-3 border-b border-slate-800 pb-6">
        <div className="grid h-11 w-11 place-items-center border border-amber-500/40 bg-amber-500/10 text-amber-400">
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
            className="input-shell px-4 py-3"
          />
        </Field>

        <Field label="Nature of Business">
          <select
            name="natureOfBusiness"
            required
            value={businessType}
            onChange={(event) => setBusinessType(event.target.value)}
            className="input-shell px-4 py-3"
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
            className="input-shell px-4 py-3"
          />
        </Field>

        <div className="grid gap-5 md:grid-cols-2">
          <Field label="GSTIN">
            <input
              name="gstin"
              required
              maxLength={15}
              className="input-shell px-4 py-3 uppercase"
              placeholder="15-character GSTIN"
            />
          </Field>

          <Field label="CIN Number">
            <input
              name="cinNumber"
              required
              maxLength={21}
              className="input-shell px-4 py-3 uppercase"
              placeholder="21-character CIN"
            />
          </Field>
        </div>

        <Field label="Requirement">
          <select
            name="intent"
            required
            className="input-shell px-4 py-3"
          >
            <option value="">Select requirement</option>

            <option>
              Iron Sourcing & Trading Consultancy
            </option>

            <option>
              Fleet Logistics & Transportation Systems
            </option>

            <option>
              Industrial Real Estate & Land Acquisition
            </option>
          </select>
        </Field>

        <Field label="Operational Notes">
          <textarea
            name="message"
            rows={4}
            placeholder={contextualPlaceholder}
            className="input-shell px-4 py-3"
          />
        </Field>
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className="mt-7 inline-flex w-full items-center justify-center gap-2 bg-amber-500 px-6 py-4 font-black text-slate-950 transition hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-60"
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
          className={`mt-4 border px-4 py-3 text-sm font-semibold ${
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
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-bold text-slate-300">
        {label}
      </span>

      {children}
    </label>
  );
}