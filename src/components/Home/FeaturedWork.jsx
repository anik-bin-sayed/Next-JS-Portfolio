import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";

import projectsData from "../Portfolio/PortfolioData";
import Reveal from "../ui/Reveal";
import SectionLabel from "../ui/SectionLabel";

const featured = [3, 1, 5]
  .map((id) => projectsData.find((project) => project.id === id))
  .filter(Boolean);

const ProjectLinks = ({ project }) => (
  <div className="flex items-center gap-4">
    {project.demo !== "#" && (
      <a
        href={project.demo}
        target="_blank"
        rel="noopener noreferrer"
        className="group/link inline-flex items-center gap-1.5 text-sm font-medium text-cream transition-colors hover:text-accent"
      >
        Live demo
        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
      </a>
    )}
    <a
      href={project.github}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`View ${project.title} source on GitHub`}
      className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-wash text-muted transition-colors hover:border-accent/40 hover:text-accent"
    >
      <FaGithub className="h-4 w-4" />
    </a>
  </div>
);

const TechChips = ({ tech, limit = 4 }) => (
  <div className="flex flex-wrap gap-2">
    {tech.slice(0, limit).map((item) => (
      <span
        key={item}
        className="rounded-full border border-line bg-wash px-2.5 py-1 text-[11px] text-muted"
      >
        {item}
      </span>
    ))}
    {tech.length > limit && (
      <span className="rounded-full border border-line bg-wash px-2.5 py-1 text-[11px] text-muted">
        +{tech.length - limit}
      </span>
    )}
  </div>
);

const FeaturedWork = () => {
  const [lead, ...rest] = featured;

  return (
    <section id="work" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <Reveal>
            <SectionLabel index="02">Selected work</SectionLabel>
            <h2 className="mt-5 max-w-xl text-3xl font-semibold leading-[1.05] tracking-[-0.035em] text-cream sm:text-4xl lg:text-[2.9rem]">
              Recent projects,{" "}
              <span className="font-display font-normal italic text-accent">
                built to last.
              </span>
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <Link
              href="/portfolio"
              className="group inline-flex items-center gap-2 rounded-full border border-line bg-wash px-5 py-2.5 text-sm font-medium text-cream transition-colors hover:border-accent/40 hover:text-accent"
            >
              All projects
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {lead && (
            <Reveal className="md:col-span-2">
              <article className="group relative overflow-hidden rounded-3xl border border-line bg-ink-800 transition-colors duration-500 hover:border-accent/25 md:grid md:grid-cols-[1.15fr_1fr]">
                <div className="relative h-60 overflow-hidden sm:h-72 md:h-auto md:min-h-[23rem]">
                  <Image
                    src={lead.image}
                    alt={`${lead.title} preview`}
                    fill
                    sizes="(max-width: 768px) 100vw, 55vw"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-ink/70 via-ink/10 to-transparent md:bg-linear-to-r" />
                  <span className="absolute left-5 top-5 rounded-full border border-line-strong bg-ink/70 px-3 py-1 text-[11px] font-medium text-cream backdrop-blur">
                    Featured project
                  </span>
                </div>
                <div className="flex flex-col justify-between gap-8 p-6 sm:p-8">
                  <div>
                    <p className="font-mono text-xs text-muted">
                      01 / Full-stack
                    </p>
                    <h3 className="mt-3 text-2xl font-semibold tracking-tight text-cream transition-colors duration-300 group-hover:text-accent sm:text-3xl">
                      {lead.title}
                    </h3>
                    <p className="mt-3 line-clamp-4 text-sm leading-relaxed text-muted">
                      {lead.description}
                    </p>
                    <div className="mt-5">
                      <TechChips tech={lead.tech} />
                    </div>
                  </div>
                  <ProjectLinks project={lead} />
                </div>
              </article>
            </Reveal>
          )}

          {rest.map((project, index) => (
            <Reveal key={project.id} delay={100 + index * 100}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-ink-800 transition-colors duration-500 hover:border-accent/25">
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={`${project.title} preview`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-ink/70 via-ink/10 to-transparent" />
                  <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-line-strong bg-ink/60 text-cream backdrop-blur transition-all duration-300 group-hover:border-accent/40 group-hover:text-accent">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between gap-6 p-6">
                  <div>
                    <p className="font-mono text-xs text-muted">
                      0{index + 2} /{" "}
                      {project.category === "fullstack" ? "Full-stack" : "Frontend"}
                    </p>
                    <h3 className="mt-3 text-xl font-semibold tracking-tight text-cream transition-colors duration-300 group-hover:text-accent">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-muted">
                      {project.description}
                    </p>
                    <div className="mt-4">
                      <TechChips tech={project.tech} limit={3} />
                    </div>
                  </div>
                  <ProjectLinks project={project} />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedWork;
