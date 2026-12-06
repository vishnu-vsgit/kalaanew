import type { SectionCopy, SiteSettings } from "@/types/cms";

interface AboutSectionProps {
  copy: SectionCopy;
  settings: SiteSettings;
}

export function AboutSection({ copy, settings }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="editorial-rule bg-black px-4 py-12 sm:px-8 sm:py-20 lg:px-10 lg:py-24"
    >
      <div className="mx-auto grid max-w-[1440px] gap-6 sm:gap-10 lg:grid-cols-12 lg:gap-12">
        <div data-scroll-reveal className="lg:col-span-5">
          <p className="font-mono-meta mb-2.5 text-[11px] uppercase tracking-[0.2em] text-neutral-400 sm:mb-3">
            {copy.eyebrow}
          </p>
          <h2 className="font-display section-heading font-semibold text-white">
            {copy.heading}
          </h2>
        </div>

        <div
          data-scroll-reveal
          className="flex flex-col justify-between gap-6 sm:gap-8 lg:col-span-7"
        >
          <p className="text-sm leading-relaxed text-neutral-200 sm:text-lg sm:leading-relaxed">
            {copy.body}
          </p>

          <dl className="grid grid-cols-2 gap-5 border-t border-white/15 pt-5 sm:grid-cols-3 sm:gap-6 sm:pt-6">
            <div>
              <dt className="font-mono-meta text-[10px] uppercase tracking-[0.18em] text-neutral-500">
                Structure
              </dt>
              <dd className="mt-1.5 text-sm font-medium text-white">
                {settings.business_structure}
              </dd>
            </div>
            <div>
              <dt className="font-mono-meta text-[10px] uppercase tracking-[0.18em] text-neutral-500">
                Established
              </dt>
              <dd className="mt-1.5 text-sm font-medium text-white">
                20 July 2026
              </dd>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <dt className="font-mono-meta text-[10px] uppercase tracking-[0.18em] text-neutral-500">
                Audiences
              </dt>
              <dd className="mt-1.5 text-sm font-medium text-white">
                Businesses, Colleges, Students, Individuals &amp; Agencies
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
