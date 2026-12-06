import { describe, expect, it } from "vitest";
import { POST as submitEnquiry } from "@/app/api/enquiries/route";
import {
  buildSubmissionFingerprint,
  checkRateLimit,
} from "@/lib/security/rate-limit";

describe("Enquiry API Security Guards", () => {
  it("rejects honeypot-triggered submissions with 400", async () => {
    const req = new Request("http://localhost:3000/api/enquiries", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-forwarded-for": "203.0.113.10",
      },
      body: JSON.stringify({
        enquiry_type: "project",
        full_name: "Spammer",
        email: "spam@example.com",
        phone: "+91 9876543210",
        selected_item: "Logo Design",
        description: "This should be blocked because honeypot is filled.",
        website_url: "https://spam.invalid",
      }),
    });

    const res = await submitEnquiry(req);
    expect(res.status).toBe(400);
  });

  it("returns 400 with fieldErrors for invalid enquiry payloads", async () => {
    const req = new Request("http://localhost:3000/api/enquiries", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-forwarded-for": "203.0.113.11",
      },
      body: JSON.stringify({
        enquiry_type: "project",
        full_name: "",
        email: "bad",
        phone: "12",
        selected_item: "Unknown Service",
        description: "hi",
      }),
    });

    const res = await submitEnquiry(req);
    expect(res.status).toBe(400);
    const json = (await res.json()) as { ok: boolean; fieldErrors?: unknown };
    expect(json.ok).toBe(false);
    expect(json.fieldErrors).toBeDefined();
  });

  it("returns 502 honestly when SMTP is not configured and blocks immediate duplicate", async () => {
    const payload = {
      enquiry_type: "project",
      full_name: "Valid Visitor",
      email: "visitor@example.com",
      phone: "+91 9876543210",
      selected_item: "Logo Design",
      description: "Looking for a clean minimalist logo mark for our startup.",
      website_url: "",
    };

    const req1 = new Request("http://localhost:3000/api/enquiries", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-forwarded-for": "203.0.113.55",
      },
      body: JSON.stringify(payload),
    });

    const res1 = await submitEnquiry(req1);
    expect(res1.status).toBe(502);
    const json1 = (await res1.json()) as { ok: boolean };
    expect(json1.ok).toBe(false);

    const req2 = new Request("http://localhost:3000/api/enquiries", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-forwarded-for": "203.0.113.55",
      },
      body: JSON.stringify(payload),
    });

    const res2 = await submitEnquiry(req2);
    expect(res2.status).toBe(409);
  });

  it("enforces sliding-window rate limits and generates deterministic fingerprints", () => {
    const key = `test-bucket-${Date.now()}`;
    for (let i = 0; i < 3; i += 1) {
      expect(checkRateLimit(key, 3, 60_000).allowed).toBe(true);
    }
    expect(checkRateLimit(key, 3, 60_000).allowed).toBe(false);

    const fp1 = buildSubmissionFingerprint({
      enquiryType: "project",
      email: "User@Example.COM ",
      selectedItem: "Logo Design",
      description: "Need   a   logo",
    });
    const fp2 = buildSubmissionFingerprint({
      enquiryType: "project",
      email: "user@example.com",
      selectedItem: "Logo Design",
      description: "Need a logo",
    });
    expect(fp1).toBe(fp2);
  });
});
