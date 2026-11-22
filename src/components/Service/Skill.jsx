"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaDatabase,
  FaPython,
  FaCode,
} from "react-icons/fa";

import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";

export const skills = [
  { name: "HTML", level: 90, icon: FaHtml5, color: "#e44d26" },
  { name: "CSS / Tailwind", level: 85, icon: FaCss3Alt, color: "#4b8bff" },
  { name: "JavaScript", level: 80, icon: FaJs, color: "#f7df1e" },
  { name: "React", level: 85, icon: FaReact, color: "#61dafb" },
  { name: "Node.js / Express", level: 75, icon: FaNodeJs, color: "#68a063" },
  { name: "MongoDB / MySQL", level: 70, icon: FaDatabase, color: "#4db33d" },
  { name: "Python / Django", level: 80, icon: FaPython, color: "#5aa2e0" },
  { name: "DSA", level: 80, icon: FaCode, color: "#00a8ff" },
];

const Skill = () => {
  const [inView, setInView] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );

    const element = sectionRef.current;
    if (element) observer.observe(element);
    return () => {
      if (element) observer.unobserve(element);
    };
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative overflow-hidden border-b border-line"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="grid-bg absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_0%,#000,transparent)]" />
        <div className="absolute -top-32 right-[-8%] h-[26rem] w-[26rem] rounded-full bg-accent/10 blur-[140px]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-32 sm:px-6 sm:pt-36 lg:pb-28 lg:pt-40">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <Reveal>
            <SectionLabel index="01">Skills</SectionLabel>
            <h1 className="mt-5 max-w-2xl text-4xl font-semibold leading-[1.03] tracking-[-0.04em] text-cream sm:text-5xl lg:text-[3.5rem]">
              The toolbox behind the{" "}
              <span className="font-display font-normal italic text-accent">
                work.
              </span>
            </h1>
          </Reveal>
          <Reveal delay={120}>
            <p className="max-w-sm text-sm leading-relaxed text-muted lg:text-right">
              Technologies I work with to build fast, modern web applications —
              from the interface down to the database.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-x-14 gap-y-9 sm:grid-cols-2">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <div key={skill.name} className="group">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-wash text-lg transition-colors duration-300 group-hover:border-accent/25"
                      style={{ color: skill.color }}
                    >
                      <Icon />
                    </span>
                    <span className="text-sm font-medium text-cream">
                      {skill.name}
                    </span>
                  </div>
                  <span className="font-mono text-xs text-muted">
                    {skill.level}%
                  </span>
                </div>

                <div className="mt-3 h-1 overflow-hidden rounded-full bg-wash-strong">
                  <div
                    className="h-full rounded-full bg-linear-to-r from-accent to-accent-soft transition-[width] duration-[1200ms] ease-out"
                    style={{
                      width: inView ? `${skill.level}%` : "0%",
                      transitionDelay: `${index * 60}ms`,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skill;
