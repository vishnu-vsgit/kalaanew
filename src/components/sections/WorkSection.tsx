"use client";

import { useState } from "react";
import type { PortfolioCategory, PortfolioProject, SectionCopy } from "@/types/cms";

interface WorkSectionProps {
  copy: SectionCopy;
  projects: PortfolioProject[];
}

export function WorkSection({ copy, projects }: WorkSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | PortfolioCategory
  >("All");

  // Strictly hide section if zero approved published projects exist
  if (!projects || projects.length === 0) {
    return null;
  }

  const categories: Array<{ label: string; value: "All" | PortfolioCategory }> = [
    { label: "All", value: "All" },
    { label: "Posters and Flyers", value: "Posters and Flyers" },
    { label: "Training Sessions", value: "College Workshops" },
  ];

  const filtered =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <section
      id="work"
      className="editorial-rule bg-black px-4 py-12 sm:px-8 sm:py-20 lg:px-10 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px]">
        <div
          data-scroll-reveal
          className="mb-8 grid gap-5 sm:mb-12 lg:grid-cols-12 lg:items-end lg:gap-12"
        >
          <div className="lg:col-span-5">
            <p className="font-mono-meta mb-2.5 text-[11px] uppercase tracking-[0.2em] text-neutral-400 sm:mb-3">
              {copy.eyebrow}
            </p>
            <h2 className="font-display section-heading font-semibold text-white">
              {copy.heading}
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2 lg:col-span-7"
          >
            {categories.map((cat) => {
              const active = selectedCategory === cat.value;
              return (
                <button
                  key={cat.value}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat.value)}
                  className={`min-h-[40px] border px-3 py-1.5 font-mono-meta text-[10px] uppercase tracking-[0.12em] transition-colors sm:min-h-[44px] sm:px-4 sm:py-2 sm:text-[11px] sm:tracking-[0.14em] ${
                    active
                      ? "border-white bg-white text-black"
                      : "border-white/25 text-neutral-300 hover:border-white hover:text-white"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          data-stagger-group
          className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4 lg:gap-6"
        >
          {filtered.map((project) => {
            const cover =
              project.media?.find((m) => m.is_cover) ?? project.media?.[0];

            const imageFrame = cover?.resolved_url ? (
              <div
                data-image-reveal
                className="media-frame relative aspect-[4/5] w-full overflow-hidden border border-white/15 bg-neutral-950"
              >
                {/* Original artwork preserves its authentic colours and uncropped proportions */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={cover.resolved_url}
                  alt={cover.alt_text || project.title}
                  loading="lazy"
                  className="h-full w-full object-contain"
                />
              </div>
            ) : null;

            return (
              <article
                key={project.id}
                data-stagger-item
                data-cursor="VIEW"
                className="media-card group flex flex-col"
              >
                {project.external_link && imageFrame ? (
                  <a
                    href={project.external_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={project.title}
                  >
                    {imageFrame}
                  </a>
                ) : (
                  imageFrame
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
