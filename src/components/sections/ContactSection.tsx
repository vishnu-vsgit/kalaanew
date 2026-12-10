"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, CheckCircle2, AlertCircle } from "lucide-react";
import { validateEnquiryPayload } from "@/lib/validation/enquiries";
import type {
  DesignService,
  EnquiryType,
  SectionCopy,
  SiteSettings,
  TrainingProgramme,
} from "@/types/cms";

const ENQUIRY_RECIPIENT = "kalaa.png@gmail.com";
const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const WEB3FORMS_ACCESS_KEY = "e6a35f07-6bfb-4ccf-a57f-5da0be009c98";

interface ContactSectionProps {
  copy: SectionCopy;
  settings: SiteSettings;
  services: DesignService[];
  programmes: TrainingProgramme[];
  activeTab: EnquiryType;
  onTabChange: (tab: EnquiryType) => void;
  preselectedService: string;
  preselectedProgramme: string;
}

interface FormState {
  full_name: string;
  email: string;
  phone: string;
  selected_item: string;
  description: string;
  referral_source: string;
  website_url: string; // honeypot
}

export function ContactSection({
  copy,
  settings,
  services,
  programmes,
  activeTab,
  onTabChange,
  preselectedService,
  preselectedProgramme,
}: ContactSectionProps) {
  const defaultOption =
    activeTab === "workshop"
      ? preselectedProgramme || programmes[0]?.title || ""
      : preselectedService || services[0]?.title || "";

  const [form, setForm] = useState<FormState>({
    full_name: "",
    email: "",
    phone: "",
    selected_item: defaultOption,
    description: "",
    referral_source: "",
    website_url: "",
  });

  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<{
    type: "success" | "partial" | "error";
    message: string;
  } | null>(null);

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      selected_item:
        activeTab === "workshop"
          ? preselectedProgramme || programmes[0]?.title || ""
          : preselectedService || services[0]?.title || "",
    }));
    setFieldErrors({});
    setSubmitResult(null);
  }, [activeTab, preselectedService, preselectedProgramme, services, programmes]);

  const options =
    activeTab === "workshop"
      ? programmes.map((p) => p.title)
      : services.map((s) => s.title);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setFieldErrors({});
    setSubmitResult(null);

    if (form.website_url.trim()) {
      setSubmitResult({
        type: "error",
        message: "Submission blocked by spam protection.",
      });
      setSubmitting(false);
      return;
    }

    const validated = validateEnquiryPayload({
      enquiry_type: activeTab,
      ...form,
    });

    if (!validated.success) {
      setFieldErrors(validated.errors);
      setSubmitResult({
        type: "error",
        message: validated.message,
      });
      setSubmitting(false);
      return;
    }

    const v = validated.data;
    const enquiryLabel =
      v.enquiry_type === "workshop"
        ? "Training Session Enquiry"
        : "Project Enquiry";
    const subject = `Kalaa.png Website — ${enquiryLabel}: ${v.selected_item}`;

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject,
          from_name: "Kalaa.png Studio",
          name: v.full_name,
          email: v.email,
          replyto: v.email,
          phone: v.phone,
          enquiry_type: enquiryLabel,
          selected_option: v.selected_item,
          message: v.description,
          referral_source: v.referral_source || "Not provided",
          botcheck: false,
        }),
      });

      const rawText = await response.text();
      let data: {
        success?: boolean | string;
        message?: string;
      } = {};

      try {
        data = JSON.parse(rawText) as typeof data;
      } catch {
        setSubmitResult({
          type: "error",
          message: `The mail service returned an unexpected response (${response.status}). Please email ${ENQUIRY_RECIPIENT} or ${settings.email} directly.`,
        });
        return;
      }

      const isSuccess =
        response.ok && (data.success === true || data.success === "true");

      if (!isSuccess) {
        setSubmitResult({
          type: "error",
          message:
            data.message ||
            `Your enquiry could not be submitted. Please try again or email ${ENQUIRY_RECIPIENT} directly.`,
        });
        return;
      }

      setSubmitResult({
        type: "success",
        message: `Thank you — your enquiry has been sent to ${ENQUIRY_RECIPIENT}. We will reply shortly.`,
      });

      setForm({
        full_name: "",
        email: "",
        phone: "",
        selected_item: options[0] ?? "",
        description: "",
        referral_source: "",
        website_url: "",
      });
    } catch {
      setSubmitResult({
        type: "error",
        message: `A network error prevented your submission. Please try again or email ${ENQUIRY_RECIPIENT} or ${settings.email}.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const cleanPhone = settings.phone.replace(/\s+/g, "");
  const cleanWhatsapp = settings.whatsapp.replace(/[^\d]/g, "");
  const whatsappMessage = (() => {
    const topic =
      form.selected_item ||
      (activeTab === "workshop"
        ? "a training session"
        : "a design project");
    const lines = [
      `Hi Kalaa.png, I'd like to enquire about ${topic}.`,
      form.full_name.trim() ? `Name: ${form.full_name.trim()}` : null,
      form.description.trim() ? `Details: ${form.description.trim()}` : null,
    ].filter(Boolean);
    return encodeURIComponent(lines.join("\n"));
  })();
  const whatsappQuickUrl = `https://wa.me/${cleanWhatsapp}?text=${whatsappMessage}`;

  return (
    <section
      id="contact"
      className="editorial-rule bg-black px-4 py-12 sm:px-8 sm:py-20 lg:px-10 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px]">
        <div
          data-scroll-reveal
          className="mb-8 grid gap-4 sm:mb-14 sm:gap-6 lg:grid-cols-12 lg:items-start lg:gap-12"
        >
          <div className="lg:col-span-5">
            <p className="font-mono-meta mb-2.5 text-[11px] uppercase tracking-[0.2em] text-neutral-400 sm:mb-3">
              {copy.eyebrow}
            </p>
            <h2 className="font-display section-heading font-semibold text-white">
              {copy.heading}
            </h2>
          </div>
          {copy.description ? (
            <p className="max-w-xl text-sm leading-relaxed text-neutral-300 sm:text-base lg:col-span-7">
              {copy.description}
            </p>
          ) : null}
        </div>

        <div className="grid items-stretch gap-6 sm:gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Direct contact channels: sits below the form on mobile, left column on desktop */}
          <div className="order-2 lg:order-1 lg:col-span-5">
            <div className="grid h-full grid-cols-1 gap-5 border border-white/15 bg-neutral-950/50 p-5 sm:grid-cols-2 sm:p-8 lg:flex lg:flex-col lg:justify-between lg:gap-6">
              <div className="border-b border-white/10 pb-5 sm:border-b-0 sm:pb-0 lg:border-b lg:pb-6">
                <p className="font-mono-meta text-[10px] uppercase tracking-[0.18em] text-neutral-400">
                  Email
                </p>
                <a
                  href={`mailto:${settings.email}`}
                  className="mt-1.5 inline-flex min-h-[40px] items-center break-all text-base font-medium text-white underline underline-offset-4 transition-opacity hover:opacity-75 sm:text-lg"
                >
                  {settings.email}
                </a>
              </div>

              <div className="border-b border-white/10 pb-5 sm:border-b-0 sm:pb-0 lg:border-b lg:pb-6">
                <p className="font-mono-meta text-[10px] uppercase tracking-[0.18em] text-neutral-400">
                  Telephone &amp; WhatsApp
                </p>
                <div className="mt-1.5 flex flex-col gap-2.5">
                  <a
                    href={`tel:${cleanPhone}`}
                    className="inline-flex min-h-[40px] items-center text-base font-medium text-white transition-opacity hover:opacity-75 sm:text-lg"
                  >
                    {settings.phone}
                  </a>
                  <a
                    href={whatsappQuickUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] w-fit items-center gap-2 border border-white/30 px-4 py-2 font-mono-meta text-[10px] uppercase tracking-[0.16em] text-white transition-colors hover:bg-white hover:text-black sm:text-[11px]"
                  >
                    <span>Message on WhatsApp</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="border-b border-white/10 pb-5 sm:border-b-0 sm:pb-0 lg:border-b lg:pb-6">
                <p className="font-mono-meta text-[10px] uppercase tracking-[0.18em] text-neutral-400">
                  Instagram
                </p>
                <a
                  href={settings.instagram_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1.5 inline-flex min-h-[40px] items-center gap-2 text-sm text-white underline underline-offset-4 transition-opacity hover:opacity-75"
                >
                  <span>@kalaaa_png</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              <div>
                <p className="font-mono-meta text-[10px] uppercase tracking-[0.18em] text-neutral-400">
                  Studio Address
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-neutral-300">
                  {settings.address}
                </p>
              </div>
            </div>
          </div>

          {/* Dual Enquiry Form: first on mobile, right column on desktop */}
          <div className="order-1 flex flex-col lg:order-2 lg:col-span-7">
            <div
              role="tablist"
              aria-label="Enquiry type"
              className="mb-3 grid grid-cols-2 gap-2 sm:mb-4 sm:gap-3"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "project"}
                onClick={() => onTabChange("project")}
                className={`min-h-[52px] border px-3 py-2.5 text-left transition-colors sm:px-5 sm:py-3 ${
                  activeTab === "project"
                    ? "border-white bg-white text-black"
                    : "border-white/25 bg-black text-white hover:border-white"
                }`}
              >
                <span className="font-mono-meta block text-[9px] uppercase tracking-[0.14em] opacity-70 sm:text-[10px] sm:tracking-[0.16em]">
                  Studio Enquiry
                </span>
                <span className="font-display text-xs font-semibold sm:text-base">
                  Design Project
                </span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "workshop"}
                onClick={() => onTabChange("workshop")}
                className={`min-h-[52px] border px-3 py-2.5 text-left transition-colors sm:px-5 sm:py-3 ${
                  activeTab === "workshop"
                    ? "border-white bg-white text-black"
                    : "border-white/25 bg-black text-white hover:border-white"
                }`}
              >
                <span className="font-mono-meta block text-[9px] uppercase tracking-[0.14em] opacity-70 sm:text-[10px] sm:tracking-[0.16em]">
                  On-Campus
                </span>
                <span className="font-display text-xs font-semibold sm:text-base">
                  Training Session
                </span>
              </button>
            </div>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="flex-1 space-y-4 border border-white/15 bg-neutral-950 p-4 sm:space-y-5 sm:p-8"
            >
              {/* Honeypot anti-spam field — hidden from humans & screen readers */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website_url">Website</label>
                <input
                  id="website_url"
                  name="website_url"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website_url}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, website_url: e.target.value }))
                  }
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
                <div>
                  <label
                    htmlFor="enquiry-full-name"
                    className="font-mono-meta mb-2 block text-[11px] uppercase tracking-[0.14em] text-neutral-300"
                  >
                    Full Name *
                  </label>
                  <input
                    id="enquiry-full-name"
                    name="full_name"
                    type="text"
                    required
                    maxLength={120}
                    value={form.full_name}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, full_name: e.target.value }))
                    }
                    className="min-h-[48px] w-full border border-white/25 bg-black px-4 py-3 text-sm text-white placeholder:text-neutral-600 focus:border-white"
                    placeholder="Your full name"
                  />
                  {fieldErrors.full_name?.[0] ? (
                    <p className="mt-1.5 text-xs text-red-400" role="alert">
                      {fieldErrors.full_name[0]}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="enquiry-email"
                    className="font-mono-meta mb-2 block text-[11px] uppercase tracking-[0.14em] text-neutral-300"
                  >
                    Email Address *
                  </label>
                  <input
                    id="enquiry-email"
                    name="email"
                    type="email"
                    required
                    maxLength={254}
                    value={form.email}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, email: e.target.value }))
                    }
                    className="min-h-[48px] w-full border border-white/25 bg-black px-4 py-3 text-sm text-white placeholder:text-neutral-600 focus:border-white"
                    placeholder="you@example.com"
                  />
                  {fieldErrors.email?.[0] ? (
                    <p className="mt-1.5 text-xs text-red-400" role="alert">
                      {fieldErrors.email[0]}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
                <div>
                  <label
                    htmlFor="enquiry-phone"
                    className="font-mono-meta mb-2 block text-[11px] uppercase tracking-[0.14em] text-neutral-300"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="enquiry-phone"
                    name="phone"
                    type="tel"
                    required
                    maxLength={25}
                    value={form.phone}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, phone: e.target.value }))
                    }
                    className="min-h-[48px] w-full border border-white/25 bg-black px-4 py-3 text-sm text-white placeholder:text-neutral-600 focus:border-white"
                    placeholder="+91 ..."
                  />
                  {fieldErrors.phone?.[0] ? (
                    <p className="mt-1.5 text-xs text-red-400" role="alert">
                      {fieldErrors.phone[0]}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="enquiry-selected-item"
                    className="font-mono-meta mb-2 block text-[11px] uppercase tracking-[0.14em] text-neutral-300"
                  >
                    {activeTab === "workshop"
                      ? "Training Programme *"
                      : "Required Service *"}
                  </label>
                  <select
                    id="enquiry-selected-item"
                    name="selected_item"
                    required
                    value={form.selected_item}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, selected_item: e.target.value }))
                    }
                    className="min-h-[48px] w-full border border-white/25 bg-black px-4 py-3 text-sm text-white focus:border-white"
                  >
                    {options.map((opt) => (
                      <option key={opt} value={opt} className="bg-black text-white">
                        {opt}
                      </option>
                    ))}
                  </select>
                  {fieldErrors.selected_item?.[0] ? (
                    <p className="mt-1.5 text-xs text-red-400" role="alert">
                      {fieldErrors.selected_item[0]}
                    </p>
                  ) : null}
                </div>
              </div>

              <div>
                <label
                  htmlFor="enquiry-description"
                  className="font-mono-meta mb-2 block text-[11px] uppercase tracking-[0.14em] text-neutral-300"
                >
                  {activeTab === "workshop"
                    ? "Training Session Details *"
                    : "Project Description *"}
                </label>
                <textarea
                  id="enquiry-description"
                  name="description"
                  required
                  rows={4}
                  maxLength={4000}
                  value={form.description}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, description: e.target.value }))
                  }
                  className="w-full border border-white/25 bg-black px-4 py-3 text-sm leading-relaxed text-white placeholder:text-neutral-600 focus:border-white"
                  placeholder={
                    activeTab === "workshop"
                      ? "College name, department or group, and which session you're interested in..."
                      : "Tell us what you need designed and any timeline you have in mind..."
                  }
                />
                {fieldErrors.description?.[0] ? (
                  <p className="mt-1.5 text-xs text-red-400" role="alert">
                    {fieldErrors.description[0]}
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="enquiry-referral"
                  className="font-mono-meta mb-2 block text-[11px] uppercase tracking-[0.14em] text-neutral-300"
                >
                  How did you hear about us?
                </label>
                <input
                  id="enquiry-referral"
                  name="referral_source"
                  type="text"
                  maxLength={300}
                  value={form.referral_source}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, referral_source: e.target.value }))
                  }
                  className="min-h-[48px] w-full border border-white/25 bg-black px-4 py-3 text-sm text-white placeholder:text-neutral-600 focus:border-white"
                  placeholder="Optional"
                />
              </div>

              {submitResult ? (
                <div
                  role="status"
                  aria-live="polite"
                  className={`flex items-start gap-3 border p-4 text-sm ${
                    submitResult.type === "error"
                      ? "border-red-500/50 bg-red-950/30 text-red-200"
                      : submitResult.type === "partial"
                        ? "border-amber-400/50 bg-amber-950/30 text-amber-100"
                        : "border-white/40 bg-black text-white"
                  }`}
                >
                  {submitResult.type === "error" ? (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  ) : (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  )}
                  <p>{submitResult.message}</p>
                </div>
              ) : null}

              <div className="flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-5 xl:flex-row xl:items-center">
                <p className="text-xs text-neutral-400">
                  Replies within 24h · Direct to {ENQUIRY_RECIPIENT}
                </p>
                <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
                  <a
                    href={whatsappQuickUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap border border-white/30 px-5 py-3 font-mono-meta text-xs uppercase tracking-[0.14em] text-white transition-colors hover:border-white hover:bg-white hover:text-black sm:w-auto"
                  >
                    <span>Quick WhatsApp</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex min-h-[48px] w-full shrink-0 items-center justify-center whitespace-nowrap bg-white px-7 py-3 font-mono-meta text-xs font-medium uppercase tracking-[0.14em] text-black transition-colors hover:bg-neutral-200 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                  >
                    {submitting
                      ? "Submitting..."
                      : activeTab === "workshop"
                        ? "Send Training Session Enquiry"
                        : "Send Project Enquiry"}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
