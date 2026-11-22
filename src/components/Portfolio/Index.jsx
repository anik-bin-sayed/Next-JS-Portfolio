"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";

import projectsData from "./PortfolioData";
import LinkButton from "../ui/LinkButton";
import Reveal from "../ui/Reveal";
import SectionLabel from "../ui/SectionLabel";

const categories = [
  { value: "all", label: "All projects" },
  { value: "frontend", label: "Frontend" },
  { value: "fullstack", label: "Full stack" },
];

const categoryLabel = (value) =>
  value === "fullstack" ? "Full stack" : "Frontend";

const Portfolio = () => {
  const [filter, setFilter] = useState("all");

  const filteredProjects =
    filter === "all"
      ? projectsData
      : projectsData.filter((project) => project.category === filter);

  const countFor = (value) =>
    value === "all"
      ? projectsData.length
      : projectsData.filter((project) => project.category === value).length;

  return (
    <section
      id="projects"
      className="relative overflow-hidden"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="grid-bg absolute inset-0 opacity-25 [mask-image:radial-gradient(ellipse_60%_45%_at_50%_0%,#000,transparent)]" />
        <div className="absolute -top-40 left-1/2 h-[26rem] w-[32rem] -translate-x-1/2 rounded-full bg-accent/[0.08] blur-[150px]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 pb-24 pt-32 sm:px-6 sm:pt-36 lg:pb-28 lg:pt-40">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <Reveal>
            <SectionLabel index="01">Selected work</SectionLabel>
            <h1 className="mt-5 max-w-2xl text-4xl font-semibold leading-[1.03] tracking-[-0.04em] text-cream sm:text-5xl lg:text-[3.5rem]">
              Projects built with{" "}
              <span className="font-display font-normal italic text-accent">
                purpose.
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
              A selection of full-stack and frontend products — each one built
              with clean architecture, thoughtful UI and real use in mind.
            </p>
          </Reveal>

          <Reveal delay={120}>
            <Link
              href="https://github.com/anik-bin-sayed"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-line bg-wash px-5 py-2.5 text-sm font-medium text-cream transition-colors hover:border-accent/40 hover:text-accent"
            >
              <FaGithub className="h-4 w-4" />
              All repositories
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </Reveal>
        </div>

        <Reveal delay={180}>
          <div className="mt-10 flex flex-wrap items-center gap-2">
            {categories.map((category) => {
              const isActive = filter === category.value;
              return (
                <button
                  key={category.value}
                  type="button"
                  onClick={() => setFilter(category.value)}
                  aria-pressed={isActive}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 ${
                    isActive
                      ? "border-transparent bg-accent-solid text-on-accent"
                      : "border-line bg-wash text-muted hover:border-accent/30 hover:text-cream"
                  }`}
                >
                  {category.label}
                  <span
                    className={`font-mono text-[10px] ${
                      isActive ? "text-on-accent/70" : "text-muted"
                    }`}
                  >
                    {String(countFor(category.value)).padStart(2, "0")}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {filteredProjects.map((project, index) => (
            <article
              key={project.id}
              className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-ink-800 transition-colors duration-300 hover:border-accent/25"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={project.image}
                  alt={`${project.title} preview`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                />

                <div className="absolute inset-0 bg-linear-to-t from-ink/70 via-transparent to-transparent" />

                <div className="absolute left-4 top-4 flex items-center gap-2">
                  <span className="rounded-full border border-line-strong bg-ink/70 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-cream backdrop-blur">
                    0{index + 1}
                  </span>
                  {project.featured && (
                    <span className="rounded-full border border-accent/30 bg-accent/15 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-accent backdrop-blur">
                      Featured
                    </span>
                  )}
                </div>

                <div className="absolute right-4 top-4 flex items-center gap-2">
                  {project.github !== "#" && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} on GitHub`}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-line-strong bg-ink/70 text-cream backdrop-blur transition-colors hover:border-accent/40 hover:text-accent"
                    >
                      <FaGithub className="h-4 w-4" />
                    </a>
                  )}
                  {project.demo !== "#" && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} live demo`}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-line-strong bg-ink/70 text-cream backdrop-blur transition-colors hover:border-accent/40 hover:text-accent"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <p className="text-[10px] uppercase tracking-[0.2em] text-muted">
                  {categoryLabel(project.category)}
                </p>
                <h2 className="mt-2 text-xl font-semibold tracking-tight text-cream transition-colors duration-300 group-hover:text-accent">
                  {project.title}
                </h2>
                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">
                  {project.description}
                </p>

                <div className="mt-auto flex flex-wrap gap-2 pt-5">
                  {project.tech.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-line bg-wash px-2.5 py-1 text-[11px] text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.tech.length > 4 && (
                    <span className="rounded-full border border-line bg-wash px-2.5 py-1 text-[11px] text-muted">
                      +{project.tech.length - 4}
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <LinkButton
            text="View more on GitHub"
            link="https://github.com/anik-bin-sayed"
            variant="secondary"
          />
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
