"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

gsap.registerPlugin(ScrollTrigger);

export function MarqueeStrip({ items }: { items: string[] }) {
  const repeated = [...items, ...items];

  return (
    <div
      aria-hidden="true"
      className="marquee-wrapper overflow-hidden border-y border-white/15 bg-black py-4 sm:py-5"
    >
      <div className="animate-marquee-track items-center gap-8 whitespace-nowrap">
        {repeated.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="font-mono-meta inline-flex items-center gap-8 text-[11px] uppercase tracking-[0.22em] text-neutral-300 sm:text-xs"
          >
            <span>{item}</span>
            <span className="h-1 w-1 rounded-full bg-white/50" />
          </span>
        ))}
      </div>
    </div>
  );
}

/**
 * Coordinates GSAP ScrollTrigger animations across the public homepage:
 * - Hero staggered entrance
 * - Section typography reveals
 * - Staggered service & workshop rows
 * - Image clip-path reveals & subtle parallax
 * - Footer reveal animation
 */
export function ScrollAnimations({
  containerRef,
}: {
  containerRef: React.RefObject<HTMLElement | null>;
}) {
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const root = containerRef.current;
    if (!root || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Hero staggered entrance (runs immediately without blocking content)
      gsap.from("[data-hero-reveal]", {
        y: 36,
        opacity: 0,
        duration: 0.85,
        stagger: 0.09,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      // Scroll-triggered typography & editorial block reveals
      gsap.utils.toArray<HTMLElement>("[data-scroll-reveal]").forEach((el) => {
        gsap.from(el, {
          y: 32,
          opacity: 0,
          duration: 0.75,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            once: true,
          },
        });
      });

      // Staggered groups (services rows, training programme rows, portfolio items)
      gsap.utils.toArray<HTMLElement>("[data-stagger-group]").forEach((group) => {
        const items = group.querySelectorAll("[data-stagger-item]");
        if (!items.length) return;
        gsap.from(items, {
          y: 26,
          opacity: 0,
          duration: 0.65,
          stagger: 0.07,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: group,
            start: "top 84%",
            once: true,
          },
        });
      });

      // Image curtain reveals
      gsap.utils.toArray<HTMLElement>("[data-image-reveal]").forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: "inset(12% 0% 12% 0%)", opacity: 0.4 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            duration: 0.9,
            ease: "power3.out",
            clearProps: "clipPath,opacity",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              once: true,
            },
          }
        );
      });

      // Subtle parallax on desktop only
      if (window.innerWidth >= 768) {
        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
          const speed = Number(el.dataset.parallax || "-24");
          gsap.to(el, {
            y: speed,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          });
        });
      }

      // Footer wordmark reveal animation
      const footerMark = root.querySelector("[data-footer-reveal]");
      if (footerMark) {
        gsap.from(footerMark, {
          y: 48,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: footerMark,
            start: "top 92%",
            once: true,
          },
        });
      }
    }, root);

    return () => ctx.revert();
  }, [containerRef, prefersReducedMotion]);

  return null;
}
