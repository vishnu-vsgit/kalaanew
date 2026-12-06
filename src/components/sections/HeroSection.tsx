import { ArrowDownRight } from "lucide-react";
import { MagneticButton } from "@/components/animations/MagneticButton";
import { PixelMatrixBg } from "@/components/animations/PixelMatrixBg";
import type { HeroContent, SiteSettings } from "@/types/cms";

interface HeroSectionProps {
  hero: HeroContent;
  settings: SiteSettings;
}

export function HeroSection({ hero, settings }: HeroSectionProps) {
  const lines =
    hero.headline_lines && hero.headline_lines.length > 0
      ? hero.headline_lines
      : ["ART IN EVERY PIXEL"];

  return (
    <section
      id="home"
      className="relative flex flex-1 flex-col justify-between overflow-hidden bg-black px-4 pb-6 pt-5 sm:px-8 sm:pb-10 sm:pt-10 lg:px-10"
    >
      <PixelMatrixBg />
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between gap-6 sm:gap-10">
        <div className="flex items-center justify-between gap-4 border-b border-white/15 pb-3.5 sm:pb-4">
          <p
            data-hero-reveal
            className="font-mono-meta text-[10px] uppercase tracking-[0.16em] text-neutral-400 sm:text-[11px] sm:tracking-[0.2em]"
          >
            {settings.brand_name} · {settings.business_structure}
          </p>
          <p
            data-hero-reveal
            className="hidden font-mono-meta text-[11px] uppercase tracking-[0.2em] text-neutral-400 sm:block"
          >
            {settings.domain}
          </p>
        </div>

        <div className="my-auto py-4 sm:py-4">
          <h1 className="font-display hero-headline font-semibold uppercase text-white">
            {lines.map((line, index) => (
              <span
                key={`${line}-${index}`}
                className="block overflow-hidden pb-[0.06em]"
              >
                <span data-hero-reveal className="block whitespace-nowrap">
                  {line}
                </span>
              </span>
            ))}
          </h1>
        </div>

        <div className="grid items-end gap-5 border-t border-white/15 pt-5 sm:gap-6 sm:pt-6 md:grid-cols-12">
          <div className="md:col-span-7">
            <p
              data-hero-reveal
              className="max-w-xl text-base font-normal leading-relaxed text-neutral-200 sm:text-xl md:text-2xl"
            >
              {hero.supporting_copy}
            </p>
          </div>

          <div
            data-hero-reveal
            className="flex items-center md:col-span-5 md:justify-end"
          >
            <MagneticButton
              href="#contact"
              className="inline-flex min-h-[48px] w-full items-center justify-between gap-3 bg-white px-6 py-3 text-sm font-semibold tracking-tight text-black transition-colors hover:bg-neutral-200 sm:min-h-[52px] sm:w-auto sm:justify-center sm:px-7 sm:py-3.5"
            >
              <span>{hero.primary_cta}</span>
              <ArrowDownRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
}
