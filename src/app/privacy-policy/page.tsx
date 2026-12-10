import type { Metadata } from "next";
import {
  LegalPageShell,
  LegalSection,
} from "@/components/layout/LegalPageShell";
import { CONFIRMED_SITE_SETTINGS } from "@/lib/defaults";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy explaining how Kalaa.png collects, transmits, and retains enquiry submissions and hosting logs.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  const s = CONFIRMED_SITE_SETTINGS;

  return (
    <LegalPageShell
      brandName={s.brand_name}
      title="Privacy Policy"
      updatedLabel="Legal Information · Updated 10 December 2026"
    >
      <LegalSection heading="1. Who Operates This Website">
        <p>
          This website ({s.domain}) is operated by {s.legal_name} (Sole
          Proprietorship, Proprietor: Vishnu VS), located at {s.address}.
        </p>
      </LegalSection>

      <LegalSection heading="2. Personal Information We Collect">
        <p>
          When you submit a Design Project Enquiry or a Training Session Enquiry
          through this website, we collect the details you enter in the form:
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>Full name</li>
          <li>Email address</li>
          <li>Phone number</li>
          <li>Selected design service or training programme</li>
          <li>Project or workshop description</li>
          <li>Optional referral source (&ldquo;How did you hear about us?&rdquo;)</li>
        </ul>
      </LegalSection>

      <LegalSection heading="3. How Your Information Is Delivered and Handled">
        <p>
          Submitted enquiries are transmitted over HTTPS via Web3Forms
          (web3forms.com) directly to {s.brand_name}&apos;s inbox so we can
          review and reply to your message. Enquiries are not stored in an
          online CMS database on this website.
        </p>
      </LegalSection>

      <LegalSection heading="4. Hosting, Cookies, and Technical Logs">
        <p>
          This website is hosted on Vercel and does not install Google
          Analytics, advertising trackers, tracking pixels, or behavioural
          visitor analytics scripts, and does not set authentication or tracking
          cookies.
        </p>
        <p>
          Standard technical infrastructure logs (such as IP address, user
          agent, and request timestamps) may be processed temporarily by Vercel
          and Web3Forms to keep the website reliable and prevent automated spam.
        </p>
      </LegalSection>

      <LegalSection heading="5. Data Retention & Deletion Requests">
        <p>
          Enquiry emails and project correspondence are generally retained for 12
          to 24 months for client follow-up, scheduling, and business
          recordkeeping, after which they are deleted or archived unless a
          longer retention period is required by applicable tax or legal
          obligations. You may request earlier deletion at any time.
        </p>
      </LegalSection>

      <LegalSection heading="6. Contact for Privacy Enquiries">
        <p>
          To request access to, correction of, or deletion of enquiry details
          you have submitted, please contact{" "}
          <a
            href={`mailto:${s.email}`}
            className="text-white underline underline-offset-4"
          >
            {s.email}
          </a>{" "}
          or call{" "}
          <a
            href={`tel:${s.phone.replace(/\s+/g, "")}`}
            className="text-white underline underline-offset-4"
          >
            {s.phone}
          </a>
          .
        </p>
      </LegalSection>
    </LegalPageShell>
  );
}
