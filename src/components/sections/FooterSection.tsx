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
    <footer className="editorial-rule bg-black px-4 pb-8 pt-12 text-white sm:px-8 sm:pb-10 sm:pt-16 lg:px-10">
      <div className="mx-auto max-w-[1440px]">
        <div
          data-footer-reveal
          className="grid gap-8 pb-10 lg:grid-cols-12 lg:items-start lg:gap-12"
        >
          {/* Left 5 columns — matches About, Team, and Contact left axis */}
          <div className="space-y-4 lg:col-span-5">
            {settings.official_logo_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={settings.official_logo_url}
                alt={settings.official_logo_alt || `${settings.brand_name} logo`}
                className="max-h-14 w-auto object-contain sm:max-h-20"
              />
            ) : (
              <p className="font-display footer-wordmark font-semibold tracking-tight text-white">
                {settings.brand_name}
              </p>
            )}
            <p className="max-w-sm text-xs leading-relaxed text-neutral-400">
              {settings.address}
            </p>
          </div>

          {/* Right 7 columns — cleanly left-aligned on the exact col-span-7 guide */}
          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-7">
            <div className="space-y-2.5 text-sm">
              <p className="font-mono-meta text-[10px] uppercase tracking-[0.18em] text-neutral-500">
                Connect
              </p>
              <div className="flex flex-col gap-1.5 text-neutral-200">
                <a
                  href={`mailto:${settings.email}`}
                  className="w-fit transition-colors hover:text-white"
                >
                  {settings.email}
                </a>
                <a
                  href={`tel:${cleanPhone}`}
                  className="w-fit transition-colors hover:text-white"
                >
                  {settings.phone}
                </a>
                <div className="flex items-center gap-4 pt-1 text-xs text-neutral-300">
                  <a
                    href={`https://wa.me/${cleanWhatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 transition-colors hover:text-white"
                  >
                    WhatsApp
                  </a>
                  <a
                    href={settings.instagram_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 transition-colors hover:text-white"
                  >
                    Instagram
                  </a>
                </div>
              </div>
            </div>

            <div className="space-y-2.5">
              <p className="font-mono-meta text-[10px] uppercase tracking-[0.18em] text-neutral-500">
                Registrations
              </p>
              <div className="space-y-1.5 font-mono-meta text-xs text-neutral-300">
                {settings.gst_registered ? (
                  <p className="whitespace-nowrap">
                    <span className="text-neutral-500">GST :</span>{" "}
                    {settings.gstin}
                  </p>
                ) : null}
                {settings.udyam_registered ? (
                  <p className="whitespace-nowrap">
                    <span className="text-neutral-500">UDYAM ID :</span>{" "}
                    {settings.udyam_number}
                  </p>
                ) : null}
              </div>
              <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-neutral-300">
                <Link
                  href="/privacy-policy"
                  className="underline underline-offset-4 transition-colors hover:text-white"
                >
                  Privacy Policy
                </Link>
                <Link
                  href="/terms-and-conditions"
                  className="underline underline-offset-4 transition-colors hover:text-white"
                >
                  Terms &amp; Conditions
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar aligned on the exact same 12-col grid */}
        <div className="grid gap-3 border-t border-white/15 pt-5 font-mono-meta text-[11px] uppercase tracking-[0.12em] text-neutral-500 lg:grid-cols-12 lg:items-center lg:gap-12">
          <p className="lg:col-span-5">
            &copy; {currentYear} {settings.legal_name}.
          </p>
          <p className="hidden text-neutral-500 sm:block lg:col-span-7">
            {settings.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
