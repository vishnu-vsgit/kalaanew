"use client";

import { useState } from "react";
import { Menu } from "lucide-react";
import { MagneticButton } from "@/components/animations/MagneticButton";
import { NavigationOverlay, type NavItem } from "@/components/layout/NavigationOverlay";
import type { SiteSettings } from "@/types/cms";

interface SiteHeaderProps {
  settings: SiteSettings;
  hasProjects: boolean;
}

export function SiteHeader({
  settings,
  hasProjects,
}: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems: NavItem[] = [
    { label: "Home", href: "#home", index: "01" },
    ...(hasProjects ? [{ label: "Work", href: "#work", index: "02" }] : []),
    { label: "Services", href: "#services", index: hasProjects ? "03" : "02" },
    {
      label: "Workshops",
      href: "#workshops",
      index: hasProjects ? "04" : "03",
    },
    { label: "About", href: "#about", index: hasProjects ? "05" : "04" },
    { label: "Contact", href: "#contact", index: hasProjects ? "06" : "05" },
  ];

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/90 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 py-2.5 sm:px-8 sm:py-3 lg:px-10 lg:py-3.5">
          <a
            href="#home"
            aria-label={`${settings.brand_name} homepage`}
            className="inline-flex min-h-[44px] items-center gap-3 focus-visible:outline-white"
          >
            {settings.official_logo_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={settings.official_logo_url}
                alt={settings.official_logo_alt || `${settings.brand_name} logo`}
                className="h-10 w-auto max-w-[200px] object-contain sm:h-12 lg:h-14 lg:max-w-[240px]"
              />
            ) : (
              <span className="font-display text-lg font-semibold tracking-[-0.03em] text-white sm:text-xl">
                {settings.brand_name}
              </span>
            )}
          </a>

          <nav
            aria-label="Desktop quick links"
            className="hidden items-center gap-8 lg:flex"
          >
            {navItems.slice(1, -1).map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-mono-meta text-[11px] uppercase tracking-[0.16em] text-neutral-300 transition-colors hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 sm:gap-4">
            <MagneticButton
              href="#contact"
              dataCursor="TALK"
              className="hidden min-h-[44px] items-center border border-white/30 px-4 py-2 font-mono-meta text-[11px] uppercase tracking-[0.16em] text-white transition-colors hover:bg-white hover:text-black sm:inline-flex"
            >
              Let&apos;s work together
            </MagneticButton>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              className="inline-flex min-h-[40px] items-center justify-center gap-2 border border-white/25 px-3 py-2 font-mono-meta text-[10px] uppercase tracking-[0.16em] text-white transition-colors hover:bg-white hover:text-black sm:min-h-[44px] sm:px-3.5 sm:text-[11px]"
            >
              <span>Menu</span>
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <NavigationOverlay
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        items={navItems}
        email={settings.email}
        phone={settings.phone}
        whatsapp={settings.whatsapp}
        instagramUrl={settings.instagram_url}
        address={settings.address}
      />
    </>
  );
}
