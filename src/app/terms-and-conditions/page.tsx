import type { Metadata } from "next";
import Link from "next/link";
import { CONFIRMED_SITE_SETTINGS } from "@/lib/defaults";

export const metadata: Metadata = {
  title: "Terms & Conditions (Draft)",
  description:
    "Review-ready Terms and Conditions draft for using the Kalaa.png website and submitting design or training session enquiries.",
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

        <div className="mb-8 border border-amber-400/50 bg-amber-950/30 p-4 text-xs leading-relaxed text-amber-100">
          <strong>Review-Ready Draft Notice:</strong> These Terms &amp;
          Conditions are a draft prepared for owner review. Commercial terms
          such as payment milestones, cancellations, refunds, intellectual
          property transfer, and governing law require explicit confirmation by
          the business owner or legal counsel before final publication.
        </div>

        <p className="font-mono-meta text-[11px] uppercase tracking-[0.18em] text-neutral-400">
          Legal Information — Draft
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
              4. Pending Commercial &amp; Legal Decisions
            </h2>
            <p className="text-amber-200">
              [Owner Action Required]: Confirm commercial payment terms,
              cancellation and refund policies (if applicable), limitation of
              liability wording, and governing jurisdiction prior to finalising
              these terms.
            </p>
          </section>

          <section className="space-y-3 border-t border-white/15 pt-6">
            <h2 className="font-display text-xl font-semibold text-white">
              5. Contact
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
