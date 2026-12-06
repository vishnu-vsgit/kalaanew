"use client";

import { useEffect, useRef } from "react";
import { X, ArrowUpRight } from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
  index: string;
}

interface NavigationOverlayProps {
  open: boolean;
  onClose: () => void;
  items: NavItem[];
  email: string;
  phone: string;
  whatsapp: string;
  instagramUrl: string;
  address: string;
}

export function NavigationOverlay({
  open,
  onClose,
  items,
  email,
  phone,
  whatsapp,
  instagramUrl,
  address,
}: NavigationOverlayProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }

      if (e.key === "Tab" && overlayRef.current) {
        const focusable = overlayRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  const cleanPhone = phone.replace(/\s+/g, "");
  const cleanWhatsapp = whatsapp.replace(/[^\d]/g, "");

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
      aria-hidden={!open}
      className={`fixed inset-0 z-[80] flex flex-col justify-between overflow-y-auto bg-black px-4 py-5 text-white transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] sm:px-10 sm:py-8 ${
        open
          ? "pointer-events-auto visible opacity-100"
          : "pointer-events-none invisible opacity-0"
      }`}
    >
      <div className="flex items-center justify-between border-b border-white/15 pb-5">
        <span className="font-mono-meta text-[11px] uppercase tracking-[0.2em] text-neutral-400">
          Navigation
        </span>
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 border border-white/25 px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] text-white transition-colors hover:bg-white hover:text-black"
        >
          <span>Close</span>
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <nav aria-label="Primary navigation" className="my-auto py-5 sm:py-8">
        <ul className="space-y-2.5 sm:space-y-4">
          {items.map((item, idx) => (
            <li
              key={item.href}
              className="overflow-hidden border-b border-white/10 pb-2.5 sm:pb-4"
            >
              <a
                href={item.href}
                onClick={onClose}
                style={{
                  transitionDelay: open ? `${idx * 45}ms` : "0ms",
                }}
                className={`group flex items-baseline justify-between gap-4 transition-all duration-500 sm:gap-6 ${
                  open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
                }`}
              >
                <span className="flex items-baseline gap-3 sm:gap-8">
                  <span className="font-mono-meta text-xs text-neutral-500 transition-colors group-hover:text-white">
                    {item.index}
                  </span>
                  <span className="font-display text-2xl font-semibold tracking-[-0.04em] text-white transition-transform duration-300 group-hover:translate-x-3 sm:text-6xl">
                    {item.label}
                  </span>
                </span>
                <ArrowUpRight
                  className="h-5 w-5 shrink-0 text-neutral-500 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-white sm:h-7 sm:w-7"
                  aria-hidden="true"
                />
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="grid gap-6 border-t border-white/15 pt-6 text-xs text-neutral-400 sm:grid-cols-3">
        <div>
          <p className="font-mono-meta mb-1.5 text-[10px] uppercase tracking-[0.18em] text-neutral-500">
            Direct Contact
          </p>
          <div className="flex flex-col gap-1">
            <a
              href={`mailto:${email}`}
              className="text-white transition-opacity hover:opacity-70"
            >
              {email}
            </a>
            <a
              href={`tel:${cleanPhone}`}
              className="text-white transition-opacity hover:opacity-70"
            >
              {phone}
            </a>
          </div>
        </div>
        <div>
          <p className="font-mono-meta mb-1.5 text-[10px] uppercase tracking-[0.18em] text-neutral-500">
            Channels
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href={`https://wa.me/${cleanWhatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white underline underline-offset-4 transition-opacity hover:opacity-70"
            >
              WhatsApp
            </a>
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white underline underline-offset-4 transition-opacity hover:opacity-70"
            >
              Instagram
            </a>
          </div>
        </div>
        <div>
          <p className="font-mono-meta mb-1.5 text-[10px] uppercase tracking-[0.18em] text-neutral-500">
            Studio Address
          </p>
          <p className="leading-relaxed text-neutral-300">{address}</p>
        </div>
      </div>
    </div>
  );
}
