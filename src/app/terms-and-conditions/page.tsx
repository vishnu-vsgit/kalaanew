import type { Metadata } from "next";
import {
  LegalPageShell,
  LegalSection,
} from "@/components/layout/LegalPageShell";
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
    <LegalPageShell
      brandName={s.brand_name}
      title="Terms & Conditions"
      updatedLabel="Legal Information · Updated 10 December 2026"
    >
      <LegalSection heading="1. Scope of Website">
        <p>
          This website ({s.domain}) is operated by {s.legal_name} to present
          confirmed design services, offline training session programmes, and
          published studio work, and to receive project and training session
          enquiries.
        </p>
      </LegalSection>

      <LegalSection heading="2. Enquiries & Commercial Agreements">
        <p>
          Submitting an enquiry through this website initiates a conversation
          and does not constitute a binding commercial contract, fixed
          quotation, or guaranteed schedule. Specific scope, timelines, and
          commercial terms for design projects or offline training sessions are
          agreed separately in writing.
        </p>
      </LegalSection>

      <LegalSection heading="3. Intellectual Property">
        <p>
          All brand assets, copy, and published visual works displayed on this
          website remain the property of {s.legal_name} or their respective
          owners as credited and may not be reproduced without written
          permission.
        </p>
      </LegalSection>

      <LegalSection heading="4. Commercial Terms, Cancellations & Liability">
        <p>
          Payment milestones, revision rounds, cancellation or rescheduling
          terms, and intellectual property usage or handover rights are governed
          by the written quotation, invoice, or engagement confirmation issued
          for each project or campus training session.
        </p>
        <p>
          This website is provided on an &ldquo;as is&rdquo; basis.{" "}
          {s.legal_name} is not liable for indirect losses or temporary
          third-party hosting or form-delivery interruptions.
        </p>
      </LegalSection>

      <LegalSection heading="5. Governing Law & Jurisdiction">
        <p>
          These terms are governed by the laws of India, and any disputes
          arising out of the use of this website shall be subject to the
          jurisdiction of the courts at Kannur, Kerala, India.
        </p>
      </LegalSection>

      <LegalSection heading="6. Contact">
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
      </LegalSection>
    </LegalPageShell>
  );
}
