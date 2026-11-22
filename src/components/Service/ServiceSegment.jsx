import Link from "next/link";
import {
  ArrowUpRight,
  Boxes,
  CodeXml,
  Gauge,
  MonitorSmartphone,
} from "lucide-react";

import LinkButton from "@/components/ui/LinkButton";
import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";

const services = [
  {
    icon: MonitorSmartphone,
    title: "Web design",
    description:
      "Clean, modern and responsive interfaces that focus on usability and a smooth experience across every device.",
    tags: ["UI / UX", "Responsive", "Design systems"],
  },
  {
    icon: CodeXml,
    title: "Frontend development",
    description:
      "Fast, interactive interfaces built with React, Next.js and Tailwind CSS — performance-first and component-driven.",
    tags: ["React", "Next.js", "Tailwind CSS"],
  },
  {
    icon: Boxes,
    title: "Full-stack development",
    description:
      "Complete applications with frontend and backend integrated — APIs, authentication and database management.",
    tags: ["REST APIs", "Auth", "Databases"],
  },
  {
    icon: Gauge,
    title: "Website optimization",
    description:
      "Improved performance, loading speed and on-page SEO for a better experience and stronger visibility.",
    tags: ["Performance", "SEO", "Accessibility"],
  },
];

const ServiceSegment = () => {
  return (
    <section className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <Reveal>
            <SectionLabel index="02">Services</SectionLabel>
            <h2 className="mt-5 max-w-xl text-3xl font-semibold leading-[1.05] tracking-[-0.035em] text-cream sm:text-4xl lg:text-[2.9rem]">
              End-to-end,{" "}
              <span className="font-display font-normal italic text-accent">
                under one roof.
              </span>
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="max-w-sm text-sm leading-relaxed text-muted lg:text-right">
              From design to deployment, I offer solutions tailored to your
              product and your goals.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {services.map(({ icon: Icon, title, description, tags }, index) => (
            <Reveal key={title} delay={index * 80} className="h-full">
              <article className="group flex h-full flex-col rounded-3xl border border-line bg-ink-800 p-6 transition-colors duration-300 hover:border-accent/25 sm:p-7">
                <div className="flex items-start justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-line bg-wash text-accent transition-colors duration-300 group-hover:border-accent/30 group-hover:bg-accent/10">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-xs text-muted">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-medium tracking-tight text-cream">
                  {title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {description}
                </p>

                <div className="mt-auto flex flex-wrap gap-2 pt-6">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-line bg-wash px-2.5 py-1 text-[11px] text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={150}>
          <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-3xl border border-line bg-ink-800 px-6 py-6 sm:flex-row sm:items-center sm:px-8">
            <div>
              <p className="text-base font-medium text-cream">
                Have something specific in mind?
              </p>
              <p className="mt-1 text-sm text-muted">
                Tell me about the project and I&apos;ll suggest the right
                approach.
              </p>
            </div>
            <LinkButton text="Start a project" link="/contact" />
          </div>
        </Reveal>

        <Reveal delay={200}>
          <div className="mt-8 text-center">
            <Link
              href="/portfolio"
              className="group inline-flex items-center gap-2 text-sm font-medium text-cream transition-colors hover:text-accent"
            >
              See these services in action
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default ServiceSegment;
