import Image from "next/image";
import { MapPin } from "lucide-react";

import LinkButton from "../ui/LinkButton";

const stats = [
  { value: "06+", label: "Projects shipped" },
  { value: "12+", label: "Technologies used" },
  { value: "03+", label: "Years building" },
];

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="grid-bg absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_65%_55%_at_50%_0%,#000,transparent)]" />
        <div className="absolute -top-48 right-[-12%] h-[34rem] w-[34rem] rounded-full bg-accent/15 blur-[150px]" />
        <div className="absolute bottom-0 left-[-14%] h-[26rem] w-[26rem] rounded-full bg-[#4b45ff]/10 blur-[140px]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-32 sm:px-6 sm:pt-36 lg:pb-24 lg:pt-40">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          <div>
            <div className="animate-rise">
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-wash px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success/70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
                </span>
                Available for projects
              </span>
            </div>

            <div className="animate-rise" style={{ animationDelay: "80ms" }}>
              <h1 className="mt-7 text-[clamp(2.75rem,6.2vw,4.9rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-cream">
                I build{" "}
                <span className="font-display font-normal italic text-accent">
                  refined
                </span>{" "}
                digital products for the web.
              </h1>
            </div>

            <div className="animate-rise" style={{ animationDelay: "160ms" }}>
              <p className="mt-7 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                I&apos;m{" "}
                <span className="font-medium text-cream">Anik Hossen</span>, a
                full-stack developer turning complex ideas into fast,
                accessible and thoughtfully crafted applications with React,
                Next.js and Django.
              </p>
            </div>

            <div className="animate-rise" style={{ animationDelay: "240ms" }}>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <LinkButton text="Explore my work" link="/portfolio" />
                <LinkButton
                  text="Download CV"
                  link="/cv/cv.pdf"
                  isDownload
                  variant="secondary"
                />
              </div>
            </div>

            <div className="animate-rise" style={{ animationDelay: "320ms" }}>
              <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-accent" />
                  Bangladesh
                </span>
                <span aria-hidden className="hidden h-4 w-px bg-line sm:block" />
                <span>Open to remote work &amp; freelance</span>
              </div>
            </div>
          </div>

          <div className="animate-rise relative" style={{ animationDelay: "220ms" }}>
            <div className="relative mx-auto w-full max-w-[26rem]">
              <div
                aria-hidden
                className="absolute -inset-8 rounded-full bg-accent/15 blur-[90px]"
              />
              <div
                aria-hidden
                className="absolute inset-0 translate-x-4 translate-y-4 rounded-[2rem] border border-line"
              />

              <div className="relative overflow-hidden rounded-[2rem] border border-line bg-ink-800 p-2 shadow-[0_50px_120px_-50px_rgba(255,79,61,0.55)]">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.6rem]">
                  <Image
                    src="/images/anik-portrait.jpg"
                    alt="Portrait of Anik Hossen"
                    fill
                    priority
                    sizes="(max-width: 640px) 90vw, (max-width: 1024px) 50vw, 26rem"
                    className="object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-ink/80 via-ink/10 to-transparent" />

                  <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-2xl border border-line-strong bg-ink/70 px-4 py-3 backdrop-blur-md">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.18em] text-muted">
                        Currently building
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-cream">
                        Next.js + Django apps
                      </p>
                    </div>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-success/30 bg-success/10">
                      <span className="h-2 w-2 rounded-full bg-success" />
                    </span>
                  </div>
                </div>
              </div>

              <div className="animate-float-soft absolute -left-4 top-10 hidden rounded-2xl border border-line bg-ink-800/90 px-4 py-3 shadow-[0_20px_50px_-20px_var(--shadow-color)] backdrop-blur-md lg:block">
                <p className="text-[10px] uppercase tracking-[0.2em] text-muted">
                  Stack
                </p>
                <p className="mt-1 text-xs font-medium text-cream">
                  React · Next · TypeScript
                </p>
              </div>

              <div className="absolute -right-3 bottom-24 hidden rounded-full border border-accent/30 bg-ink-800/85 px-3 py-1.5 text-[11px] font-medium text-accent backdrop-blur-md sm:block">
                Full-stack
              </div>
            </div>
          </div>
        </div>

        <div className="animate-rise" style={{ animationDelay: "380ms" }}>
          <dl className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-wash-strong sm:mt-20 sm:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-ink px-6 py-6 sm:px-8">
                <dd className="text-3xl font-semibold tracking-tight text-cream">
                  {stat.value}
                </dd>
                <dt className="mt-1 text-xs uppercase tracking-[0.18em] text-muted">
                  {stat.label}
                </dt>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
