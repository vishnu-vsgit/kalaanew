import type { Metadata } from "next";
import Link from "next/link";
import { CONFIRMED_SITE_SETTINGS } from "@/lib/defaults";

export const metadata: Metadata = {
  title: "Privacy Policy (Draft)",
  description:
    "Review-ready Privacy Policy draft explaining how Kalaa.png handles enquiry submissions and email delivery.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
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
          <strong>Review-Ready Draft Notice:</strong> This Privacy Policy is a
          draft prepared from the technical operation of the website. It has not
          been reviewed by legal counsel, and unresolved operational items (such
          as formal data retention duration and final hosting jurisdiction) are
          flagged below for owner approval.
        </div>

        <p className="font-mono-meta text-[11px] uppercase tracking-[0.18em] text-neutral-400">
          Legal Information — Draft
        </p>
        <h1 className="font-display mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
          Privacy Policy
        </h1>

        <div className="mt-10 space-y-8 text-sm leading-relaxed text-neutral-300">
          <section className="space-y-3 border-t border-white/15 pt-6">
            <h2 className="font-display text-xl font-semibold text-white">
              1. Who Operates This Website
            </h2>
            <p>
              This website ({s.domain}) is operated by {s.legal_name} (Sole
              Proprietorship, Proprietor: Vishnu VS), located at {s.address}.
            </p>
          </section>

          <section className="space-y-3 border-t border-white/15 pt-6">
            <h2 className="font-display text-xl font-semibold text-white">
              2. Personal Information We Collect
            </h2>
            <p>
              When you submit a Design Project Enquiry or a Training Session
              Enquiry through this website, we collect the details you enter in
              the form:
            </p>
            <ul className="list-disc space-y-1 pl-5">
              <li>Full name</li>
              <li>Email address</li>
              <li>Phone number</li>
              <li>Selected design service or training programme</li>
              <li>Project or workshop description</li>
              <li>Optional referral source (&ldquo;How did you hear about us?&rdquo;)</li>
            </ul>
          </section>

          <section className="space-y-3 border-t border-white/15 pt-6">
            <h2 className="font-display text-xl font-semibold text-white">
              3. How Your Information Is Delivered and Handled
            </h2>
            <p>
              Submitted enquiries are transmitted over HTTPS via FormSubmit
              (formsubmit.co) to{" "}
              <a
                href="mailto:kalaa.png@gmail.com"
                className="text-white underline underline-offset-4"
              >
                kalaa.png@gmail.com
              </a>{" "}
              so {s.brand_name} can review and reply to your message. Enquiries
              are not stored in an online CMS database.
            </p>
          </section>

          <section className="space-y-3 border-t border-white/15 pt-6">
            <h2 className="font-display text-xl font-semibold text-white">
              4. Cookies, Analytics, and Technical Logs
            </h2>
            <p>
              This website does not install Google Analytics, advertising
              trackers, tracking pixels, or behavioural visitor analytics
              scripts, and does not set authentication or tracking cookies.
            </p>
            <p>
              Standard technical server and infrastructure logs (such as IP
              address and request timestamps, plus hashed IP rate-limiting
              checks for spam prevention) may be processed by the hosting and
              email providers to keep the service reliable and secure.
            </p>
          </section>

          <section className="space-y-3 border-t border-white/15 pt-6">
            <h2 className="font-display text-xl font-semibold text-white">
              5. Data Retention &amp; Pending Owner Decisions
            </h2>
            <p className="text-amber-200">
              [Owner Action Required]: Define and confirm how long enquiry
              records and email delivery logs are retained before manual deletion
              or archiving, and confirm the final hosting provider once selected.
            </p>
          </section>

          <section className="space-y-3 border-t border-white/15 pt-6">
            <h2 className="font-display text-xl font-semibold text-white">
              6. Contact for Privacy Enquiries
            </h2>
            <p>
              To request access to, correction of, or deletion of enquiry
              details you have submitted, please contact{" "}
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
          </section>
        </div>
      </div>
    </main>
  );
}
