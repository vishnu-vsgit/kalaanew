import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col justify-between bg-black px-4 py-12 text-white sm:px-8 lg:px-10">
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between border-b border-white/15 pb-5">
        <Link href="/" className="font-display text-lg font-semibold">
          Kalaa.png
        </Link>
        <span className="font-mono-meta text-[11px] uppercase tracking-[0.18em] text-neutral-400">
          404
        </span>
      </div>

      <div className="mx-auto my-auto max-w-2xl text-center">
        <p className="font-mono-meta text-[11px] uppercase tracking-[0.2em] text-neutral-400">
          Page Not Found
        </p>
        <h1 className="font-display mt-4 text-5xl font-semibold tracking-tight sm:text-7xl">
          Nothing here.
        </h1>
        <p className="mt-4 text-sm text-neutral-300">
          The page you requested does not exist or has moved.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex min-h-[46px] items-center bg-white px-6 py-3 font-mono-meta text-xs font-medium uppercase tracking-[0.14em] text-black hover:bg-neutral-200"
        >
          Return Home
        </Link>
      </div>

      <div className="mx-auto w-full max-w-[1440px] border-t border-white/15 pt-6 font-mono-meta text-[11px] uppercase tracking-[0.14em] text-neutral-500">
        Kalaa.png — Art in Every Pixel
      </div>
    </main>
  );
}
