import Link from "next/link";
import { ArrowUpRight, Boxes, CodeXml, MonitorSmartphone } from "lucide-react";

import Reveal from "../ui/Reveal";
import SectionLabel from "../ui/SectionLabel";

const services = [
  {
    icon: MonitorSmartphone,
    title: "Web design",
    description:
      "Clean, modern interfaces designed with intent — clear hierarchy, generous whitespace and a layout that feels right on every screen.",
  },
  {
    icon: CodeXml,
    title: "Frontend engineering",
    description:
      "Interactive, high-performance UIs built with React and Next.js, focused on reusable components and clean, maintainable code.",
  },
  {
    icon: Boxes,
    title: "Full-stack development",
    description:
      "Complete products — APIs, databases, authentication and deployment — integrated into one reliable, scalable application.",
  },
];

const WhatIDo = () => {
  return (
    <section
      id="services"
      className="relative border-y border-line py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <Reveal>
            <SectionLabel index="03">Services</SectionLabel>
            <h2 className="mt-5 max-w-xl text-3xl font-semibold leading-[1.05] tracking-[-0.035em] text-cream sm:text-4xl lg:text-[2.9rem]">
              From first idea to{" "}
              <span className="font-display font-normal italic text-accent">
                final launch.
              </span>
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="max-w-sm text-sm leading-relaxed text-muted lg:text-right">
              Understanding your requirements, designing a blueprint and
              delivering the final product — I do everything in between.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 border-t border-line">
          {services.map(({ icon: Icon, title, description }, index) => (
            <Reveal key={title} delay={index * 90}>
              <Link
                href="/service"
                className="group grid gap-5 border-b border-line py-8 transition-colors duration-300 sm:grid-cols-[auto_1fr_auto] sm:items-center sm:gap-8"
              >
                <span className="flex items-center gap-4">
                  <span className="font-mono text-xs text-muted">
                    0{index + 1}
                  </span>
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-wash text-accent transition-colors duration-300 group-hover:border-accent/30 group-hover:bg-accent/10">
                    <Icon className="h-5 w-5" />
                  </span>
                </span>

                <span className="grid gap-3 md:grid-cols-[0.9fr_1.4fr] md:items-center md:gap-10">
                  <span className="text-2xl font-medium tracking-tight text-cream transition-colors duration-300 group-hover:text-accent sm:text-[1.7rem]">
                    {title}
                  </span>
                  <span className="max-w-xl text-sm leading-relaxed text-muted">
                    {description}
                  </span>
                </span>

                <span className="hidden h-11 w-11 items-center justify-center rounded-full border border-line text-cream transition-all duration-300 group-hover:border-accent group-hover:bg-accent-solid group-hover:text-on-accent sm:flex">
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatIDo;
