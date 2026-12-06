"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export function CustomCursor() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [active, setActive] = useState(false);
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion) {
      setEnabled(false);
      return;
    }

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!finePointer.matches) {
      setEnabled(false);
      return;
    }
    setEnabled(true);

    const el = cursorRef.current;
    if (!el) return;

    const xTo = gsap.quickTo(el, "x", { duration: 0.22, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.22, ease: "power3.out" });

    const onMouseMove = (e: MouseEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      // Never interfere with form fields
      if (target.closest("input, textarea, select")) {
        el.style.opacity = "0";
        return;
      }
      el.style.opacity = "1";

      const cursorEl = target.closest("[data-cursor]") as HTMLElement | null;
      const interactiveEl = target.closest("a, button, [role='button']");

      if (cursorEl) {
        setLabel(cursorEl.dataset.cursor || null);
        setActive(true);
      } else if (interactiveEl) {
        setLabel(null);
        setActive(true);
      } else {
        setLabel(null);
        setActive(false);
      }
    };

    const onMouseLeave = () => {
      el.style.opacity = "0";
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
    };
  }, [prefersReducedMotion]);

  if (!enabled) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[100] -translate-x-1/2 -translate-y-1/2 opacity-0 transition-opacity duration-200"
    >
      <div
        className={`flex items-center justify-center rounded-full border border-white/80 transition-all duration-200 ${
          label
            ? "h-16 w-16 bg-white text-black"
            : active
              ? "h-10 w-10 bg-white/10 backdrop-blur-none"
              : "h-4 w-4 bg-white"
        }`}
      >
        {label ? (
          <span className="font-mono-meta text-[9px] font-medium uppercase tracking-[0.14em] text-black">
            {label}
          </span>
        ) : null}
      </div>
    </div>
  );
}
