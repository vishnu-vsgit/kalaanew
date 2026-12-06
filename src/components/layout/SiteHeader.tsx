"use client";

import { MagneticButton } from "@/components/animations/MagneticButton";
import type { SiteSettings } from "@/types/cms";

interface SiteHeaderProps {
  settings: SiteSettings;
  hasProjects: boolean;
}

export function SiteHeader({ settings, hasProjects }: SiteHeaderProps) {
  const navItems = [
    ...(hasProjects ? [{ label: "Work", href: "#work" }] : []),
    { label: "Services", href: "#services" },
    { label: "Workshops", href: "#workshops" },
    { label: "About", href: "#about" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/90 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 py-2.5 sm:px-8 sm:py-3 lg:px-10 lg:py-3.5">
        <a
          href="#home"
          aria-label={`${settings.brand_name} homepage`}
          className="inline-flex min-h-[44px] shrink-0 items-center focus-visible:outline-white"
        >
          {settings.official_logo_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={settings.official_logo_url}
              alt={settings.official_logo_alt || `${settings.brand_name} logo`}
              className="h-10 w-auto max-w-[175px] object-contain sm:h-12 lg:h-14 lg:max-w-[240px]"
            />
          ) : (
            <span className="font-display text-lg font-semibold tracking-[-0.03em] text-white sm:text-xl">
              {settings.brand_name}
            </span>
          )}
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 md:flex lg:gap-10"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-mono-meta text-[11px] uppercase tracking-[0.16em] text-neutral-300 transition-colors hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <MagneticButton
          href="#contact"
          className="inline-flex min-h-[40px] shrink-0 items-center whitespace-nowrap border border-white/30 px-3.5 py-2 font-mono-meta text-[10px] uppercase tracking-[0.14em] text-white transition-colors hover:bg-white hover:text-black sm:min-h-[44px] sm:px-5 sm:text-[11px] sm:tracking-[0.16em]"
        >
          Let&apos;s work together
        </MagneticButton>
      </div>

      {/* Mobile anchor bar — replaces hamburger menu with instant 1-tap navigation */}
      <nav
        aria-label="Mobile quick navigation"
        className="no-scrollbar flex items-center justify-between gap-4 overflow-x-auto border-t border-white/10 px-4 py-2 md:hidden"
      >
        {navItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="shrink-0 py-1 font-mono-meta text-[10px] uppercase tracking-[0.15em] text-neutral-300 transition-colors hover:text-white"
          >
            {item.label}
          </a>
        ))}
        <a
          href="#contact"
          className="shrink-0 py-1 font-mono-meta text-[10px] uppercase tracking-[0.15em] text-white underline underline-offset-4"
        >
          Contact
        </a>
      </nav>
    </header>
  );
}
