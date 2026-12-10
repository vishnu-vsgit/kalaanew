import Link from "next/link";
import type { ReactNode } from "react";

interface LegalPageShellProps {
  brandName: string;
  title: string;
  updatedLabel: string;
  children: ReactNode;
}

/**
 * Shared full-width editorial shell for legal pages, aligned with the studio's 12-column grid.
 */
export function LegalPageShell({
  brandName,
  title,
  updatedLabel,
  children,
}: LegalPageShellProps) {
  return (
    <main className="min-h-screen bg-black px-4 py-10 text-white sm:px-8 sm:py-16 lg:px-10 lg:py-20">
      <div className="mx-auto w-full max-w-[1440px]">
        <div className="mb-10 flex items-center justify-between border-b border-white/15 pb-5 sm:mb-14">
          <Link href="/" className="font-display text-lg font-semibold">
            {brandName}
          </Link>
          <Link
            href="/"
            className="font-mono-meta text-xs uppercase tracking-[0.14em] text-neutral-400 underline underline-offset-4 transition-colors hover:text-white"
          >
            Back to Home
          </Link>
        </div>

        <div className="grid gap-4 pb-10 sm:pb-14 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-5">
            <p className="font-mono-meta text-[11px] uppercase tracking-[0.18em] text-neutral-400">
              {updatedLabel}
            </p>
          </div>
          <div className="lg:col-span-7">
            <h1 className="font-display section-heading font-semibold tracking-tight text-white">
              {title}
            </h1>
          </div>
        </div>

        <div className="space-y-8 text-sm leading-relaxed text-neutral-300 sm:space-y-10 sm:text-base">
          {children}
        </div>
      </div>
    </main>
  );
}

interface LegalSectionProps {
  heading: string;
  children: ReactNode;
}

/**
 * Full-width 12-column legal section row matching homepage alignment.
 */
export function LegalSection({ heading, children }: LegalSectionProps) {
  return (
    <section className="grid gap-4 border-t border-white/15 pt-6 sm:pt-8 lg:grid-cols-12 lg:gap-12">
      <h2 className="font-display text-xl font-semibold text-white lg:col-span-5">
        {heading}
      </h2>
      <div className="space-y-3 lg:col-span-7">{children}</div>
    </section>
  );
}
