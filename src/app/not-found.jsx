"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, House } from "lucide-react";

const NotFound = () => {
  const router = useRouter();

  return (
    <div className="relative flex min-h-[85vh] items-center overflow-hidden px-4 pb-20 pt-32 sm:px-6 sm:pt-36">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="grid-bg absolute inset-0 opacity-25 [mask-image:radial-gradient(ellipse_50%_50%_at_50%_40%,#000,transparent)]" />
        <div className="absolute left-1/2 top-1/3 h-[24rem] w-[24rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[130px]" />
      </div>

      <div className="relative mx-auto w-full max-w-2xl text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-accent">
          404 — Page not found
        </p>

        <p
          aria-hidden
          className="mt-6 select-none font-display text-[clamp(7rem,22vw,12rem)] italic leading-none text-transparent [-webkit-text-stroke:1px_var(--outline)]"
        >
          404
        </p>

        <h1 className="-mt-4 text-3xl font-semibold tracking-[-0.03em] text-cream sm:text-4xl">
          This page took a{" "}
          <span className="font-display font-normal italic text-accent">
            wrong turn.
          </span>
        </h1>

        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted">
          The page you&apos;re looking for doesn&apos;t exist or has been
          moved. Let&apos;s get you back on track.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => router.back()}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-line bg-wash px-6 py-3 text-sm font-semibold text-cream transition-colors hover:border-accent/40 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
          >
            <ArrowLeft className="h-4 w-4" />
            Go back
          </button>
          <Link
            href="/"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-accent-solid px-6 py-3 text-sm font-semibold text-on-accent transition-all duration-300 hover:bg-accent-hover active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
          >
            <House className="h-4 w-4" />
            Back home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
