"use client";

import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface PreloaderProps {
  brandName: string;
  logoUrl?: string | null;
  logoAlt?: string | null;
}

export function Preloader({ brandName, logoUrl, logoAlt }: PreloaderProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [phase, setPhase] = useState<"entering" | "leaving" | "done">("entering");

  useEffect(() => {
    if (prefersReducedMotion) {
      setPhase("done");
      return;
    }

    try {
      if (sessionStorage.getItem("kalaa_preloader_seen") === "1") {
        setPhase("done");
        return;
      }
      sessionStorage.setItem("kalaa_preloader_seen", "1");
    } catch {
      // Ignore storage access restriction
    }

    const leaveTimer = window.setTimeout(() => {
      setPhase("leaving");
    }, 650);

    const doneTimer = window.setTimeout(() => {
      setPhase("done");
    }, 1150);

    return () => {
      window.clearTimeout(leaveTimer);
      window.clearTimeout(doneTimer);
    };
  }, [prefersReducedMotion]);

  if (phase === "done") return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[90] flex flex-col items-center justify-center bg-black transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
        phase === "leaving" ? "-translate-y-full pointer-events-none" : "translate-y-0"
      }`}
    >
      <div className="overflow-hidden px-6 text-center">
        {logoUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={logoUrl}
            alt={logoAlt || brandName}
            className="mx-auto h-14 w-auto object-contain transition-opacity duration-500 sm:h-16"
          />
        ) : (
          <p className="font-display text-4xl font-semibold tracking-[-0.04em] text-white sm:text-6xl">
            {brandName}
          </p>
        )}
        <p className="font-mono-meta mt-3 text-[11px] uppercase tracking-[0.26em] text-neutral-400">
          Art in Every Pixel
        </p>
      </div>
    </div>
  );
}
