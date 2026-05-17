import { NextResponse } from "next/server";
import { supabaseAdmin } from "../../../src/lib/supabase";

type CorporateInquiryBody = {
  companyName?: string;
  natureOfBusiness?: string;
  registeredOfficeAddress?: string;
  gstin?: string;
  cinNumber?: string;
  intent?: string;
  message?: string;
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as CorporateInquiryBody;

    const requiredFields: (keyof CorporateInquiryBody)[] = [
      "companyName",
      "natureOfBusiness",
      "registeredOfficeAddress",
      "gstin",
      "cinNumber",
      "intent",
    ];

    for (const field of requiredFields) {
      if (!body[field] || String(body[field]).trim().length === 0) {
        return NextResponse.json(
          { error: `${field} is required.` },
          { status: 400 }
        );
      }
    }

    const gstin = String(body.gstin).trim().toUpperCase();
    const cinNumber = String(body.cinNumber).trim().toUpperCase();

    if (!/^[0-9A-Z]{15}$/.test(gstin)) {
      return NextResponse.json(
        { error: "GSTIN must be a valid 15-character GST number." },
        { status: 400 }
      );
    }

    if (!/^[A-Z0-9]{21}$/.test(cinNumber)) {
      return NextResponse.json(
        { error: "CIN must be a valid 21-character Corporate Identification Number." },
        { status: 400 }
      );
    }

    const { data, error } = await supabaseAdmin
      .from("corporate_inquiries")
      .insert({
        company_name: String(body.companyName).trim(),
        nature_of_business: String(body.natureOfBusiness).trim(),
        registered_office_address: String(body.registeredOfficeAddress).trim(),
        gstin,
        cin_number: cinNumber,
        intent: String(body.intent).trim(),
        message: body.message ? String(body.message).trim() : null,
      })
      .select()
      .single();

    if (error) {
      if (error.code === "23505") {
        return NextResponse.json(
          { error: "A company with this GSTIN or CIN has already submitted an inquiry." },
          { status: 409 }
        );
      }

      return NextResponse.json(
        { error: error.message || "Database insert failed." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Corporate inquiry submitted successfully.",
        inquiry: data,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}