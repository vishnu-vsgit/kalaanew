"use client";

import { ArrowUpRight } from "lucide-react";
import { MagneticButton } from "@/components/animations/MagneticButton";
import type {
  SectionCopy,
  TrainingProgramme,
  WorkshopEntry,
  WorkshopMedia,
} from "@/types/cms";

interface WorkshopsSectionProps {
  copy: SectionCopy;
  programmes: TrainingProgramme[];
  workshops: WorkshopEntry[];
  workshopMedia: WorkshopMedia[];
  onEnquireWorkshop: (programmeTitle?: string) => void;
}

export function WorkshopsSection({
  copy,
  programmes,
  workshops,
  workshopMedia,
  onEnquireWorkshop,
}: WorkshopsSectionProps) {
  const hasGallery = workshopMedia.some((m) => Boolean(m.resolved_url));
  const hasWorkshops = workshops.length > 0;

  return (
    <section
      id="workshops"
      className="editorial-rule bg-neutral-950 px-4 py-12 sm:px-8 sm:py-20 lg:px-10 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px]">
        <div
          data-scroll-reveal
          className="mb-8 grid gap-5 sm:mb-14 sm:gap-6 lg:grid-cols-12 lg:items-end"
        >
          <div className="lg:col-span-5">
            <p className="font-mono-meta mb-2.5 text-[11px] uppercase tracking-[0.2em] text-neutral-400 sm:mb-3">
              {copy.eyebrow}
            </p>
            <h2 className="font-display section-heading font-semibold text-white">
              {copy.heading}
            </h2>
          </div>

          <div className="flex flex-col items-start gap-4 sm:gap-5 lg:col-span-7">
            {copy.description ? (
              <p className="max-w-xl text-sm leading-relaxed text-neutral-300 sm:text-base">
                {copy.description}
              </p>
            ) : null}
            <MagneticButton
              onClick={() => onEnquireWorkshop(programmes[0]?.title)}
              dataCursor="WORKSHOP"
              className="inline-flex min-h-[48px] w-full items-center justify-between gap-2.5 bg-white px-5 py-3 font-mono-meta text-[11px] font-medium uppercase tracking-[0.12em] text-black transition-colors hover:bg-neutral-200 sm:w-auto sm:justify-center sm:px-6 sm:tracking-[0.14em]"
            >
              <span>{copy.cta_label || "Enquire for a Training Session"}</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </MagneticButton>
          </div>
        </div>

        <div
          data-stagger-group
          className="grid border-t border-white/15 md:grid-cols-2"
        >
          {programmes.map((programme, idx) => (
            <div
              key={programme.id}
              data-stagger-item
              className={`flex flex-col justify-between gap-4 border-b border-white/15 py-5 sm:gap-5 sm:py-8 ${
                idx % 2 === 0 ? "md:border-r md:pr-8 lg:pr-10" : "md:pl-8 lg:pl-10"
              }`}
            >
              <div>
                <div className="mb-3 flex items-center justify-between gap-3 sm:mb-4 sm:gap-4">
                  <span className="font-mono-meta text-[11px] uppercase tracking-[0.18em] text-neutral-400">
                    0{idx + 1}
                  </span>
                  <span className="font-mono-meta border border-white/20 px-2 py-0.5 text-[9px] uppercase tracking-[0.12em] text-neutral-200 sm:px-2.5 sm:py-1 sm:text-[10px] sm:tracking-[0.14em]">
                    {programme.delivery_mode}
                  </span>
                </div>
                <h3 className="font-display text-xl font-semibold tracking-tight text-white sm:text-3xl">
                  {programme.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-neutral-300 sm:mt-3 sm:text-base">
                  {programme.description}
                </p>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => onEnquireWorkshop(programme.title)}
                  className="inline-flex min-h-[44px] items-center gap-2 font-mono-meta text-[11px] uppercase tracking-[0.16em] text-white underline underline-offset-4 transition-opacity hover:opacity-70"
                >
                  <span>Request Training Session</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Published Workshop Entries (only rendered when authentic entries exist) */}
        {hasWorkshops ? (
          <div className="mt-16 border-t border-white/15 pt-12">
            <p className="font-mono-meta mb-6 text-[11px] uppercase tracking-[0.18em] text-neutral-400">
              Documented Training Sessions
            </p>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {workshops.map((w) => (
                <article
                  key={w.id}
                  className="border border-white/15 bg-black p-6"
                >
                  <p className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-neutral-400">
                    {w.institution_name || "Training Session"}
                    {w.workshop_date ? ` • ${w.workshop_date}` : ""}
                  </p>
                  <h4 className="font-display mt-2 text-xl font-semibold text-white">
                    {w.title}
                  </h4>
                  {w.description ? (
                    <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                      {w.description}
                    </p>
                  ) : null}
                </article>
              ))}
            </div>
          </div>
        ) : null}

        {/* Published Workshop Photo Gallery (hidden until authentic photos are uploaded & published) */}
        {hasGallery ? (
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {workshopMedia
              .filter((m) => Boolean(m.resolved_url))
              .map((media) => (
                <figure
                  key={media.id}
                  data-image-reveal
                  className="media-card overflow-hidden border border-white/15 bg-black"
                >
                  <div className="media-frame aspect-[4/3] overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={media.resolved_url!}
                      alt={media.alt_text}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  {media.caption ? (
                    <figcaption className="border-t border-white/10 px-4 py-3 text-xs text-neutral-300">
                      {media.caption}
                    </figcaption>
                  ) : null}
                </figure>
              ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
