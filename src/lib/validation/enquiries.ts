import { z } from "zod";
import {
  CONFIRMED_DESIGN_SERVICES,
  CONFIRMED_TRAINING_PROGRAMMES,
} from "@/lib/defaults";

export const ALLOWED_DESIGN_SERVICES = CONFIRMED_DESIGN_SERVICES.map(
  (s) => s.title
);

export const ALLOWED_WORKSHOP_PROGRAMMES = CONFIRMED_TRAINING_PROGRAMMES.map(
  (p) => p.title
);

const phoneRegex = /^[+]?[\d\s()-]{7,25}$/;

export const baseEnquirySchema = z.object({
  enquiry_type: z.enum(["project", "workshop"]),
  full_name: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(120, "Full name must be 120 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(254, "Email address must be 254 characters or fewer.")
    .transform((v) => v.toLowerCase()),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number.")
    .max(25, "Phone number must be 25 characters or fewer.")
    .refine((v) => phoneRegex.test(v), {
      message: "Please enter a valid phone number (digits, +, spaces, or hyphens).",
    })
    .refine((v) => v.replace(/\D/g, "").length >= 7, {
      message: "Phone number must contain at least 7 digits.",
    }),
  selected_item: z
    .string()
    .trim()
    .min(2, "Please select an option.")
    .max(120, "Selection exceeds allowed length."),
  description: z
    .string()
    .trim()
    .min(10, "Please provide at least 10 characters describing your enquiry.")
    .max(4000, "Description must be 4,000 characters or fewer."),
  referral_source: z
    .string()
    .trim()
    .max(300, "Referral response must be 300 characters or fewer.")
    .optional()
    .or(z.literal("")),
  // Honeypot field — must stay empty for legitimate users
  website_url: z.string().max(200).optional().or(z.literal("")),
});

export function validateEnquiryPayload(input: unknown) {
  const parsed = baseEnquirySchema.safeParse(input);
  if (!parsed.success) {
    return {
      success: false as const,
      errors: parsed.error.flatten().fieldErrors,
      message:
        parsed.error.issues[0]?.message ?? "Please check the form fields.",
    };
  }

  const data = parsed.data;

  // Enforce confirmed options unless overridden by valid active DB entries passed via server check
  if (
    data.enquiry_type === "project" &&
    !ALLOWED_DESIGN_SERVICES.includes(data.selected_item)
  ) {
    return {
      success: false as const,
      errors: { selected_item: ["Please select a valid design service."] },
      message: "Please select a valid design service.",
    };
  }

  if (
    data.enquiry_type === "workshop" &&
    !ALLOWED_WORKSHOP_PROGRAMMES.includes(data.selected_item)
  ) {
    return {
      success: false as const,
      errors: {
        selected_item: ["Please select a valid workshop programme."],
      },
      message: "Please select a valid workshop programme.",
    };
  }

  return {
    success: true as const,
    data: {
      ...data,
      referral_source: data.referral_source ? data.referral_source : null,
      isHoneypotTriggered: Boolean(data.website_url && data.website_url.trim().length > 0),
    },
  };
}
