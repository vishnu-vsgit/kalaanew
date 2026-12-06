"use client";

import { useState } from "react";
import { ArrowUpRight, Plus, Minus } from "lucide-react";
import type { DesignService, SectionCopy } from "@/types/cms";

interface ServicesSectionProps {
  copy: SectionCopy;
  services: DesignService[];
  onEnquireService: (serviceTitle: string) => void;
}

export function ServicesSection({
  copy,
  services,
  onEnquireService,
}: ServicesSectionProps) {
  const [expandedId, setExpandedId] = useState<string | null>(
    services[0]?.id ?? null
  );

  if (!services || services.length === 0) return null;

  return (
    <section
      id="services"
      className="editorial-rule bg-black px-4 py-12 sm:px-8 sm:py-20 lg:px-10 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px]">
        <div
          data-scroll-reveal
          className="mb-8 grid gap-4 sm:mb-14 sm:gap-6 lg:grid-cols-12 lg:items-end"
        >
          <div className="lg:col-span-5">
            <p className="font-mono-meta mb-2.5 text-[11px] uppercase tracking-[0.2em] text-neutral-400 sm:mb-3">
              {copy.eyebrow}
            </p>
            <h2 className="font-display section-heading font-semibold text-white">
              {copy.heading}
            </h2>
          </div>
          {copy.description ? (
            <p className="text-sm leading-relaxed text-neutral-300 sm:text-base lg:col-span-7">
              {copy.description}
            </p>
          ) : null}
        </div>

        <div data-stagger-group className="border-t border-white/15">
          {services.map((service) => {
            const isOpen = expandedId === service.id;
            return (
              <div
                key={service.id}
                data-stagger-item
                className="group border-b border-white/15 transition-colors hover:bg-neutral-950/70"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`service-panel-${service.id}`}
                  onClick={() =>
                    setExpandedId((prev) =>
                      prev === service.id ? null : service.id
                    )
                  }
                  className="flex w-full items-start justify-between gap-3 py-4 text-left sm:items-center sm:gap-4 sm:py-7"
                >
                  <div className="flex flex-1 items-start gap-3 sm:items-baseline sm:gap-8">
                    <span className="font-mono-meta mt-1.5 w-7 shrink-0 text-[11px] tracking-[0.16em] text-neutral-400 transition-colors group-hover:text-white sm:mt-0 sm:w-10 sm:text-xs sm:tracking-[0.18em]">
                      {service.service_number}
                    </span>
                    <div className="flex-1">
                      <h3 className="font-display text-xl font-semibold tracking-tight text-white transition-transform duration-300 sm:text-3xl sm:group-hover:translate-x-2 lg:text-4xl">
                        {service.title}
                      </h3>
                      <p className="mt-1 max-w-2xl text-xs leading-relaxed text-neutral-300 sm:mt-1.5 sm:text-sm">
                        {service.summary}
                      </p>
                    </div>
                  </div>

                  <span
                    aria-hidden="true"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-white/20 text-white transition-colors group-hover:border-white group-hover:bg-white group-hover:text-black sm:h-11 sm:w-11"
                  >
                    {isOpen ? (
                      <Minus className="h-4 w-4" />
                    ) : (
                      <Plus className="h-4 w-4" />
                    )}
                  </span>
                </button>

                <div
                  id={`service-panel-${service.id}`}
                  hidden={!isOpen}
                  className="pb-5 pl-10 sm:pb-8 sm:pl-[4.5rem]"
                >
                  <div className="flex flex-col justify-between gap-4 border-t border-white/10 pt-4 sm:flex-row sm:items-end sm:gap-6 sm:pt-5">
                    <p className="max-w-2xl text-xs leading-relaxed text-neutral-300 sm:text-sm">
                      {service.details || service.summary}
                    </p>
                    <button
                      type="button"
                      onClick={() => onEnquireService(service.title)}
                      data-cursor="ENQUIRE"
                      className="inline-flex min-h-[44px] w-full shrink-0 items-center justify-between gap-2 border border-white px-4 py-2.5 font-mono-meta text-[11px] uppercase tracking-[0.12em] text-white transition-colors hover:bg-white hover:text-black sm:w-auto sm:justify-center sm:px-5 sm:tracking-[0.14em]"
                    >
                      <span>Enquire for {service.title}</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
