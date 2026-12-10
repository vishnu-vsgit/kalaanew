import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import nextConfig from "../next.config";
import { CONFIRMED_SITE_SETTINGS } from "@/lib/defaults";
import { validateEnquiryPayload } from "@/lib/validation/enquiries";

describe("Website Security & Privacy Guards", () => {
  it("flags honeypot-triggered submissions for spam blocking", () => {
    const result = validateEnquiryPayload({
      enquiry_type: "project",
      full_name: "Spammer",
      email: "spam@example.com",
      phone: "+91 9876543210",
      selected_item: "Logo Design",
      description: "This should be flagged because honeypot is filled.",
      website_url: "https://spam.invalid",
    });

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.isHoneypotTriggered).toBe(true);
    }
  });

  it("returns fieldErrors for invalid enquiry payloads", () => {
    const result = validateEnquiryPayload({
      enquiry_type: "project",
      full_name: "",
      email: "bad",
      phone: "12",
      selected_item: "Unknown Service",
      description: "hi",
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.errors).toBeDefined();
    }
  });

  it("omits residential street details and personal Gmail from public source", () => {
    expect(CONFIRMED_SITE_SETTINGS.address).not.toMatch(/Amrithasree|Memuringodi/i);

    const contactSource = fs.readFileSync(
      path.resolve(process.cwd(), "src/components/sections/ContactSection.tsx"),
      "utf8"
    );
    const privacySource = fs.readFileSync(
      path.resolve(process.cwd(), "src/app/privacy-policy/page.tsx"),
      "utf8"
    );

    expect(contactSource).not.toMatch(/kalaa\.png@gmail\.com/i);
    expect(privacySource).not.toMatch(/kalaa\.png@gmail\.com/i);
  });

  it("configures strict security headers including Web3Forms CSP", async () => {
    const rules = await nextConfig.headers?.();
    expect(rules?.length).toBeGreaterThan(0);

    const headerMap = new Map(
      (rules?.[0]?.headers ?? []).map((h) => [h.key, h.value])
    );

    expect(headerMap.get("X-Frame-Options")).toBe("DENY");
    expect(headerMap.get("X-Content-Type-Options")).toBe("nosniff");
    expect(headerMap.get("Content-Security-Policy")).toContain(
      "connect-src 'self' https://api.web3forms.com"
    );
    expect(headerMap.get("Content-Security-Policy")).not.toContain("'unsafe-eval'");
  });
});
