export type CorporateInquiryPayload = {
  companyName: string;
  natureOfBusiness: string;
  registeredOfficeAddress: string;
  gstin: string;
  cinNumber: string;
  intent: string;
  message?: string;
};

export function validateCorporateInquiry(body: Partial<CorporateInquiryPayload>) {
  const requiredFields = [
    "companyName",
    "natureOfBusiness",
    "registeredOfficeAddress",
    "gstin",
    "cinNumber",
    "intent",
  ] as const;

  for (const field of requiredFields) {
    if (!body[field] || String(body[field]).trim().length === 0) {
      return `${field} is required.`;
    }
  }

  if (!/^[0-9A-Z]{15}$/.test(body.gstin || "")) {
    return "GSTIN must be a valid 15-character GST number.";
  }

  if (!/^[A-Z0-9]{21}$/.test(body.cinNumber || "")) {
    return "CIN must be a valid 21-character Corporate Identification Number.";
  }

  return null;
}