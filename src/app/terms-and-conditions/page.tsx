import type { Metadata } from "next";
import Link from "next/link";
import { CONFIRMED_SITE_SETTINGS } from "@/lib/defaults";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms and Conditions for using the Kalaa.png website and submitting design or training session enquiries.",
  alternates: { canonical: "/terms-and-conditions" },
};

export default function TermsAndConditionsPage() {
  const s = CONFIRMED_SITE_SETTINGS;

  return (
    <main className="min-h-screen bg-black px-5 py-16 text-white sm:px-10 sm:py-24">
      <div className="mx-auto max-w-3xl">
        <div className="mb-10 flex items-center justify-between border-b border-white/15 pb-5">
          <Link href="/" className="font-display text-lg font-semibold">
            {s.brand_name}
          </Link>
          <Link
            href="/"
            className="font-mono-meta text-xs uppercase tracking-[0.14em] text-neutral-400 underline underline-offset-4 hover:text-white"
          >
            Back to Home
          </Link>
        </div>

        <p className="font-mono-meta text-[11px] uppercase tracking-[0.18em] text-neutral-400">
          Legal Information · Updated 10 December 2026
        </p>
        <h1 className="font-display mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
          Terms &amp; Conditions
        </h1>

        <div className="mt-10 space-y-8 text-sm leading-relaxed text-neutral-300">
          <section className="space-y-3 border-t border-white/15 pt-6">
            <h2 className="font-display text-xl font-semibold text-white">
              1. Scope of Website
            </h2>
            <p>
              This website ({s.domain}) is operated by {s.legal_name} to present
              confirmed design services, offline training session programmes,
              and published studio work, and to receive project and training
              session enquiries.
            </p>
          </section>

          <section className="space-y-3 border-t border-white/15 pt-6">
            <h2 className="font-display text-xl font-semibold text-white">
              2. Enquiries &amp; Commercial Agreements
            </h2>
            <p>
              Submitting an enquiry through this website initiates a
              conversation and does not constitute a binding commercial
              contract, fixed quotation, or guaranteed schedule. Specific scope,
              timelines, and commercial terms for design projects or offline
              training sessions are agreed separately in writing.
            </p>
          </section>

          <section className="space-y-3 border-t border-white/15 pt-6">
            <h2 className="font-display text-xl font-semibold text-white">
              3. Intellectual Property
            </h2>
            <p>
              All brand assets, copy, and published visual works displayed on
              this website remain the property of {s.legal_name} or their
              respective owners as credited and may not be reproduced without
              written permission.
            </p>
          </section>

          <section className="space-y-3 border-t border-white/15 pt-6">
            <h2 className="font-display text-xl font-semibold text-white">
              4. Commercial Terms, Cancellations &amp; Liability
            </h2>
            <p>
              Payment milestones, revision rounds, cancellation or rescheduling
              terms, and intellectual property usage or handover rights are
              governed by the written quotation, invoice, or engagement
              confirmation issued for each project or campus training session.
            </p>
            <p>
              This website is provided on an &ldquo;as is&rdquo; basis.{" "}
              {s.legal_name} is not liable for indirect losses or temporary
              third-party hosting or form-delivery interruptions.
            </p>
          </section>

          <section className="space-y-3 border-t border-white/15 pt-6">
            <h2 className="font-display text-xl font-semibold text-white">
              5. Governing Law &amp; Jurisdiction
            </h2>
            <p>
              These terms are governed by the laws of India, and any disputes
              arising out of the use of this website shall be subject to the
              jurisdiction of the courts at Kannur, Kerala, India.
            </p>
          </section>

          <section className="space-y-3 border-t border-white/15 pt-6">
            <h2 className="font-display text-xl font-semibold text-white">
              6. Contact
            </h2>
            <p>
              Questions regarding these terms may be sent to{" "}
              <a
                href={`mailto:${s.email}`}
                className="text-white underline underline-offset-4"
              >
                {s.email}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
