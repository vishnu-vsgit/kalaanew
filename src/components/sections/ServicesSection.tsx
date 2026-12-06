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
      className="editorial-rule bg-black px-4 py-16 sm:px-8 sm:py-24 lg:px-10"
    >
      <div className="mx-auto max-w-[1440px]">
        <div
          data-scroll-reveal
          className="mb-10 grid gap-6 sm:mb-14 lg:grid-cols-12 lg:items-end"
        >
          <div className="lg:col-span-5">
            <p className="font-mono-meta mb-3 text-[11px] uppercase tracking-[0.2em] text-neutral-400">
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
                  className="flex w-full items-center justify-between gap-4 py-5 text-left sm:py-7"
                >
                  <div className="flex flex-1 flex-col gap-1.5 sm:flex-row sm:items-baseline sm:gap-8">
                    <span className="font-mono-meta w-10 shrink-0 text-xs tracking-[0.18em] text-neutral-400 transition-colors group-hover:text-white">
                      {service.service_number}
                    </span>
                    <div className="flex-1">
                      <h3 className="font-display text-xl font-semibold tracking-tight text-white transition-transform duration-300 group-hover:translate-x-2 sm:text-3xl lg:text-4xl">
                        {service.title}
                      </h3>
                      <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-neutral-300">
                        {service.summary}
                      </p>
                    </div>
                  </div>

                  <span
                    aria-hidden="true"
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-white/20 text-white transition-colors group-hover:border-white group-hover:bg-white group-hover:text-black"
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
                  className="pb-6 pl-0 sm:pb-8 sm:pl-[4.5rem]"
                >
                  <div className="flex flex-col justify-between gap-6 border-t border-white/10 pt-5 sm:flex-row sm:items-end">
                    <p className="max-w-2xl text-sm leading-relaxed text-neutral-300">
                      {service.details || service.summary}
                    </p>
                    <button
                      type="button"
                      onClick={() => onEnquireService(service.title)}
                      data-cursor="ENQUIRE"
                      className="inline-flex min-h-[44px] shrink-0 items-center gap-2 border border-white px-5 py-2.5 font-mono-meta text-[11px] uppercase tracking-[0.14em] text-white transition-colors hover:bg-white hover:text-black"
                    >
                      <span>Enquire for {service.title}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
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
