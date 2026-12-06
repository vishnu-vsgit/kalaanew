import Link from "next/link";
import type { SiteSettings } from "@/types/cms";

interface FooterSectionProps {
  settings: SiteSettings;
}

export function FooterSection({ settings }: FooterSectionProps) {
  const currentYear = 2026;
  const cleanPhone = settings.phone.replace(/\s+/g, "");
  const cleanWhatsapp = settings.whatsapp.replace(/[^\d]/g, "");

  return (
    <footer className="editorial-rule bg-black px-4 pb-8 pt-12 text-white sm:px-8 sm:pb-10 sm:pt-20 lg:px-10">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-2 gap-x-5 gap-y-8 pb-10 sm:pb-12 lg:grid-cols-4 lg:gap-10">
          <div className="col-span-2 sm:col-span-1">
            <p className="font-mono-meta mb-3 text-[10px] uppercase tracking-[0.18em] text-neutral-500">
              Studio
            </p>
            <p className="text-sm font-medium text-white">
              {settings.legal_name}
            </p>
            <p className="mt-1 text-xs text-neutral-400">
              {settings.business_description}
            </p>
            <p className="mt-3 text-xs leading-relaxed text-neutral-400">
              {settings.address}
            </p>
          </div>

          <div>
            <p className="font-mono-meta mb-3 text-[10px] uppercase tracking-[0.18em] text-neutral-500">
              Contact
            </p>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href={`mailto:${settings.email}`}
                  className="text-neutral-200 transition-colors hover:text-white"
                >
                  {settings.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${cleanPhone}`}
                  className="text-neutral-200 transition-colors hover:text-white"
                >
                  {settings.phone}
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${cleanWhatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neutral-200 transition-colors hover:text-white"
                >
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={settings.instagram_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neutral-200 transition-colors hover:text-white"
                >
                  Instagram
                </a>
              </li>
            </ul>
          </div>

          <div className="col-span-2 sm:col-span-1">
            <p className="font-mono-meta mb-3 text-[10px] uppercase tracking-[0.18em] text-neutral-500">
              Business Registrations
            </p>
            <ul className="space-y-3 text-xs text-neutral-300">
              {settings.gst_registered ? (
                <li>
                  <span className="block text-white">GST Registered</span>
                  <span className="font-mono-meta text-neutral-400">
                    GSTIN: {settings.gstin}
                  </span>
                </li>
              ) : null}
              {settings.udyam_registered ? (
                <li>
                  <span className="block text-white">
                    Udyam / MSME Registered
                  </span>
                  <span className="font-mono-meta text-neutral-400">
                    Udyam Registration Number: {settings.udyam_number}
                  </span>
                </li>
              ) : null}
            </ul>
          </div>

          <div>
            <p className="font-mono-meta mb-3 text-[10px] uppercase tracking-[0.18em] text-neutral-500">
              Legal
            </p>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/privacy-policy"
                  className="text-neutral-300 underline underline-offset-4 transition-colors hover:text-white"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms-and-conditions"
                  className="text-neutral-300 underline underline-offset-4 transition-colors hover:text-white"
                >
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Oversized Footer Reveal */}
        <div
          data-footer-reveal
          className="border-t border-white/15 pb-4 pt-10"
        >
          {settings.official_logo_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={settings.official_logo_url}
              alt={settings.official_logo_alt || `${settings.brand_name} logo`}
              className="max-h-20 w-auto object-contain sm:max-h-28 lg:max-h-40"
            />
          ) : (
            <p className="font-display footer-wordmark font-semibold tracking-tight text-white">
              {settings.brand_name}
            </p>
          )}
        </div>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 font-mono-meta text-[11px] uppercase tracking-[0.14em] text-neutral-500 sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {settings.legal_name}. All rights reserved.
          </p>
          <p>{settings.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
