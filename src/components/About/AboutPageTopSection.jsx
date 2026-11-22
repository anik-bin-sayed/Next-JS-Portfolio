import Image from "next/image";
import { BadgeCheck, MapPin } from "lucide-react";

import LinkButton from "@/components/ui/LinkButton";
import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";

const skills = [
  "Frontend",
  "Backend",
  "Database",
  "DSA",
  "REST API",
  "Authentication",
];

const facts = [
  { label: "Based in", value: "Bangladesh" },
  { label: "Focus", value: "Full-stack web" },
  { label: "Core stack", value: "React · Next · Django" },
  { label: "Availability", value: "Open to work" },
];

const AboutPageTopSection = () => {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-b border-line"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="grid-bg absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_60%_60%_at_30%_0%,#000,transparent)]" />
        <div className="absolute -top-32 left-[-10%] h-[28rem] w-[28rem] rounded-full bg-accent/10 blur-[140px]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-32 sm:px-6 sm:pt-36 lg:pb-28 lg:pt-40">
        <div className="grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal className="relative">
            <div className="relative mx-auto w-full max-w-[24rem]">
              <div
                aria-hidden
                className="absolute -inset-8 rounded-full bg-accent/10 blur-[90px]"
              />
              <div
                aria-hidden
                className="absolute inset-0 -translate-x-4 translate-y-4 rounded-[2rem] border border-line"
              />

              <div className="relative overflow-hidden rounded-[2rem] border border-line bg-ink-800 p-2 shadow-[0_40px_100px_-50px_rgba(255,79,61,0.5)]">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.6rem]">
                  <Image
                    src="/images/anik-portrait.jpg"
                    alt="Portrait of Anik Hossen"
                    fill
                    priority
                    sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 24rem"
                    className="object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-ink/85 via-ink/10 to-transparent" />

                  <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-2xl border border-line-strong bg-ink/70 px-4 py-3 backdrop-blur-md">
                    <div>
                      <p className="text-sm font-medium text-cream">
                        Anik Hossen
                      </p>
                      <p className="mt-0.5 text-[11px] uppercase tracking-[0.16em] text-muted">
                        Full-stack developer
                      </p>
                    </div>
                    <BadgeCheck className="h-5 w-5 text-accent" />
                  </div>
                </div>
              </div>

              <div className="absolute -right-3 top-8 hidden items-center gap-1.5 rounded-full border border-success/25 bg-ink-800 px-3 py-1.5 text-[11px] font-medium text-success sm:flex">
                <span className="h-1.5 w-1.5 rounded-full bg-success" />
                Open to work
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <SectionLabel index="01">About me</SectionLabel>
            </Reveal>

            <Reveal delay={80}>
              <h1 className="mt-5 text-4xl font-semibold leading-[1.03] tracking-[-0.04em] text-cream sm:text-5xl lg:text-[3.5rem]">
                Developer by craft,{" "}
                <span className="font-display font-normal italic text-accent">
                  designer by instinct.
                </span>
              </h1>
            </Reveal>

            <Reveal delay={160}>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-cream/85 sm:text-lg">
                I&apos;m Anik Hossen, a full-stack developer focused on building
                modern, high-performance and scalable web applications.
              </p>
            </Reveal>

            <Reveal delay={220}>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
                I love solving complex problems and creating smooth user
                experiences using React, Next.js and backend technologies. From
                the first wireframe to the final deploy, I care about the
                details that make a product feel effortless.
              </p>
            </Reveal>

            <Reveal delay={280}>
              <dl className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-wash-strong sm:grid-cols-2">
                {facts.map((fact) => (
                  <div key={fact.label} className="bg-ink px-5 py-4">
                    <dt className="text-[10px] uppercase tracking-[0.2em] text-muted">
                      {fact.label}
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-cream">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={340}>
              <div className="mt-7 flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center gap-2 rounded-full border border-line bg-wash px-3.5 py-1.5 text-xs text-muted transition-colors hover:border-accent/30 hover:text-cream"
                  >
                    <span className="h-1 w-1 rounded-full bg-accent" />
                    {skill}
                  </span>
                ))}
              </div>
            </Reveal>

            <Reveal delay={400}>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <LinkButton
                  text="Download CV"
                  link="/cv/cv.pdf"
                  isDownload
                />
                <LinkButton
                  text="Get in touch"
                  link="/contact"
                  variant="secondary"
                />
              </div>
            </Reveal>

            <Reveal delay={460}>
              <p className="mt-8 inline-flex items-center gap-2 text-xs text-muted">
                <MapPin className="h-3.5 w-3.5 text-accent" />
                Based in Bangladesh · working with teams worldwide
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutPageTopSection;
