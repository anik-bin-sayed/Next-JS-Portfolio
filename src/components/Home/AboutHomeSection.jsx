import Link from "next/link";
import { ArrowUpRight, Layers, PenTool, Sparkles } from "lucide-react";

import Reveal from "../ui/Reveal";
import SectionLabel from "../ui/SectionLabel";

const principles = [
  {
    icon: Layers,
    title: "Clean architecture",
    description:
      "Readable, maintainable code with clear boundaries — built to scale as the product grows.",
  },
  {
    icon: PenTool,
    title: "Design-minded",
    description:
      "Interfaces that feel as good as they look, with careful spacing, motion and accessibility.",
  },
  {
    icon: Sparkles,
    title: "Always learning",
    description:
      "Continuously exploring better tools, patterns and practices to ship stronger work.",
  },
];

const AboutHomeSection = () => {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-b border-line py-24 sm:py-28"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute left-[-10%] top-1/3 h-80 w-80 rounded-full bg-accent/[0.06] blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div className="self-start lg:sticky lg:top-28">
            <Reveal>
              <SectionLabel index="01">About</SectionLabel>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-5 text-3xl font-semibold leading-[1.05] tracking-[-0.035em] text-cream sm:text-4xl lg:text-[2.9rem]">
                A developer with a{" "}
                <span className="font-display font-normal italic text-accent">
                  designer&apos;s eye.
                </span>
              </h2>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-6 max-w-md text-sm leading-relaxed text-muted sm:text-base">
                I care about the details most people never notice — the easing
                of a transition, the rhythm of a layout, the clarity of an API.
                That obsession is what makes a product feel effortless.
              </p>
            </Reveal>
            <Reveal delay={240}>
              <Link
                href="/about"
                className="group mt-8 inline-flex items-center gap-2 text-sm font-medium text-cream transition-colors hover:text-accent"
              >
                More about me
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </Reveal>
          </div>

          <div>
            <Reveal delay={120}>
              <p className="text-xl leading-relaxed tracking-tight text-cream/90 sm:text-2xl">
                I&apos;m a full-stack developer who enjoys building modern,
                fast and scalable web applications — from pixel-perfect
                interfaces to reliable backends.
              </p>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-6 text-sm leading-relaxed text-muted sm:text-base">
                My focus is on solving real-world problems through clean
                architecture and efficient code. I love turning complex ideas
                into simple, functional and visually smooth digital products
                using React, Next.js and Django.
              </p>
            </Reveal>

            <div className="mt-10 border-t border-line">
              {principles.map(({ icon: Icon, title, description }, index) => (
                <Reveal key={title} delay={260 + index * 90}>
                  <div className="group flex gap-5 border-b border-line py-6">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line bg-wash text-accent transition-colors duration-300 group-hover:border-accent/30 group-hover:bg-accent/10">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="text-base font-medium text-cream">
                        {title}
                      </h3>
                      <p className="mt-1.5 max-w-lg text-sm leading-relaxed text-muted">
                        {description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutHomeSection;
