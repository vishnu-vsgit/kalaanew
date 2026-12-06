import { describe, expect, it } from "vitest";
import {
  ALLOWED_DESIGN_SERVICES,
  ALLOWED_WORKSHOP_PROGRAMMES,
  validateEnquiryPayload,
} from "@/lib/validation/enquiries";
import { getConfirmedFallbackPayload } from "@/lib/defaults";

describe("Enquiry Form Validation", () => {
  it("accepts a valid project enquiry across all confirmed services", () => {
    for (const service of ALLOWED_DESIGN_SERVICES) {
      const result = validateEnquiryPayload({
        enquiry_type: "project",
        full_name: "Ananya Nair",
        email: "ananya@example.com",
        phone: "+91 9876543210",
        selected_item: service,
        description: "We need a cohesive brand identity for our upcoming launch.",
        referral_source: "Instagram",
        website_url: "",
      });
      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data.isHoneypotTriggered).toBe(false);
      }
    }
  });

  it("accepts a valid college workshop enquiry across all four confirmed programmes", () => {
    for (const programme of ALLOWED_WORKSHOP_PROGRAMMES) {
      const result = validateEnquiryPayload({
        enquiry_type: "workshop",
        full_name: "Dr. Rajesh Menon",
        email: "rajesh@college.edu.in",
        phone: "+91 9847012345",
        selected_item: programme,
        description:
          "Enquiring about an offline workshop session for undergraduate design students.",
        referral_source: "",
        website_url: "",
      });
      expect(result.success).toBe(true);
    }
  });

  it("rejects missing fields, invalid email, invalid phone, and unconfirmed services", () => {
    const bad = validateEnquiryPayload({
      enquiry_type: "project",
      full_name: "A",
      email: "not-an-email",
      phone: "123",
      selected_item: "Web Development",
      description: "short",
    });
    expect(bad.success).toBe(false);
  });

  it("rejects excessively long descriptions over 4000 characters", () => {
    const result = validateEnquiryPayload({
      enquiry_type: "project",
      full_name: "Test User",
      email: "test@example.com",
      phone: "+91 9876543210",
      selected_item: "Logo Design",
      description: "x".repeat(4005),
    });
    expect(result.success).toBe(false);
  });

  it("flags honeypot submissions", () => {
    const result = validateEnquiryPayload({
      enquiry_type: "project",
      full_name: "Bot Name",
      email: "bot@example.com",
      phone: "+91 9876543210",
      selected_item: "Logo Design",
      description: "Automated submission attempting to fill hidden field.",
      website_url: "https://spam.example",
    });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.isHoneypotTriggered).toBe(true);
    }
  });
});

describe("Confirmed Business Data Validation", () => {
  it("contains only confirmed business data and supplied recent works in fallback payload", () => {
    const payload = getConfirmedFallbackPayload();
    expect(payload.services).toHaveLength(6);
    expect(payload.programmes).toHaveLength(4);
    expect(payload.projects).toHaveLength(4);
    expect(payload.testimonials).toHaveLength(0);
    expect(payload.teamMembers).toHaveLength(1);
    expect(payload.teamMembers[0]?.full_name).toBe("Vaisakh R");
    expect(payload.founder?.full_name).toBe("Vishnu VS");
    expect(payload.settings.gstin).toBe("32RXOPS5788D1ZH");
    expect(payload.settings.udyam_number).toBe("UDYAM-TN-03-0343336");
  });
});
