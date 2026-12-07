import crypto from "crypto";
import { NextResponse } from "next/server";
import { validateEnquiryPayload } from "@/lib/validation/enquiries";
import {
  buildSubmissionFingerprint,
  checkMemoryDuplicate,
  checkRateLimit,
  extractClientIp,
  hashIdentifier,
} from "@/lib/security/rate-limit";
import { sendEnquiryNotificationEmail } from "@/lib/email/smtp";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  // 1. Rate limiting per hashed IP
  const clientIp = extractClientIp(request.headers);
  const ipHash = hashIdentifier(clientIp);
  const limit = checkRateLimit(`enquiry:${ipHash}`, 6, 15 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Too many enquiry submissions from this connection. Please wait a few minutes or reach us via WhatsApp or email.",
      },
      { status: 429 }
    );
  }

  // 2. Server-side schema validation
  const validated = validateEnquiryPayload(body);
  if (!validated.success) {
    return NextResponse.json(
      {
        ok: false,
        error: validated.message,
        fieldErrors: validated.errors,
      },
      { status: 400 }
    );
  }

  const data = validated.data;

  // 3. Honeypot check
  if (data.isHoneypotTriggered) {
    return NextResponse.json(
      { ok: false, error: "Submission rejected by anti-spam check." },
      { status: 400 }
    );
  }

  // 4. Duplicate submission check (same payload within 10 minutes)
  const fingerprint = buildSubmissionFingerprint({
    enquiryType: data.enquiry_type,
    email: data.email,
    selectedItem: data.selected_item,
    description: data.description,
  });

  if (checkMemoryDuplicate(fingerprint)) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "An identical enquiry was already sent recently. Please wait before submitting again.",
      },
      { status: 409 }
    );
  }

  // 5. Deliver directly to vishnu@kalaa.systems via authenticated server-side SMTP
  const enquiryId = crypto.randomUUID();
  const createdAt = new Date().toISOString();

  const emailResult = await sendEnquiryNotificationEmail({
    enquiryId,
    enquiryType: data.enquiry_type,
    fullName: data.full_name,
    email: data.email,
    phone: data.phone,
    selectedItem: data.selected_item,
    description: data.description,
    referralSource: data.referral_source,
    createdAt,
  });

  if (!emailResult.delivered) {
    console.error("[Enquiry SMTP Error]", emailResult.errorMessage);
    return NextResponse.json(
      {
        ok: false,
        error:
          "We could not deliver your enquiry email right now. Please try again or reach us directly at vishnu@kalaa.systems or +91 8778944493.",
      },
      { status: 502 }
    );
  }

  return NextResponse.json(
    {
      ok: true,
      enquiryId,
      emailDelivered: true,
      message: "Your enquiry has been sent to Kalaa.png.",
    },
    { status: 201 }
  );
}
