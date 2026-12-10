import type { Metadata } from "next";
import Link from "next/link";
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
              Submitted enquiries are transmitted over HTTPS via Web3Forms
              (web3forms.com) directly to {s.brand_name}&apos;s inbox so we can
              review and reply to your message. Enquiries are not stored in an
              online CMS database on this website.
            </p>
          </section>

          <section className="space-y-3 border-t border-white/15 pt-6">
            <h2 className="font-display text-xl font-semibold text-white">
              4. Hosting, Cookies, and Technical Logs
            </h2>
            <p>
              This website is hosted on Vercel and does not install Google
              Analytics, advertising trackers, tracking pixels, or behavioural
              visitor analytics scripts, and does not set authentication or
              tracking cookies.
            </p>
            <p>
              Standard technical infrastructure logs (such as IP address, user
              agent, and request timestamps) may be processed temporarily by
              Vercel and Web3Forms to keep the website reliable and prevent
              automated spam.
            </p>
          </section>

          <section className="space-y-3 border-t border-white/15 pt-6">
            <h2 className="font-display text-xl font-semibold text-white">
              5. Data Retention &amp; Deletion Requests
            </h2>
            <p>
              Enquiry emails and project correspondence are generally retained
              for 12 to 24 months for client follow-up, scheduling, and business
              recordkeeping, after which they are deleted or archived unless a
              longer retention period is required by applicable tax or legal
              obligations. You may request earlier deletion at any time.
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
