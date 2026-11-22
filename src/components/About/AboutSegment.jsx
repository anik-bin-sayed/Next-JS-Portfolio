import {
  CodeXml,
  Eye,
  Gauge,
  Headphones,
  Search,
  Wallet,
} from "lucide-react";

import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";

const reasons = [
  {
    icon: CodeXml,
    title: "Clean & modern code",
    description:
      "Maintainable, scalable and well-documented code that follows best practices and industry standards.",
  },
  {
    icon: Gauge,
    title: "Fast & responsive",
    description:
      "Every project is optimized for speed and works flawlessly across all devices and screen sizes.",
  },
  {
    icon: Eye,
    title: "Pixel-perfect design",
    description:
      "Attention to every detail ensures the final product matches the design perfectly.",
  },
  {
    icon: Search,
    title: "SEO optimized",
    description:
      "Built-in SEO best practices to help your website rank higher and reach a wider audience.",
  },
  {
    icon: Headphones,
    title: "Support that stays",
    description:
      "I'm available to help with any issues or questions, even after the project is complete.",
  },
  {
    icon: Wallet,
    title: "Affordable & on time",
    description:
      "Quality work delivered within deadlines and budget — no hidden costs, no surprises.",
  },
];

const AboutSegment = () => {
  return (
    <section className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <Reveal>
            <SectionLabel index="02">Why work with me</SectionLabel>
            <h2 className="mt-5 max-w-xl text-3xl font-semibold leading-[1.05] tracking-[-0.035em] text-cream sm:text-4xl lg:text-[2.9rem]">
              Built on craft,{" "}
              <span className="font-display font-normal italic text-accent">
                care and clarity.
              </span>
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="max-w-sm text-sm leading-relaxed text-muted lg:text-right">
              I bring expertise, dedication and a genuine passion for creating
              digital experiences that help your business grow.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map(({ icon: Icon, title, description }, index) => (
            <Reveal key={title} delay={index * 70} className="h-full">
              <article className="group flex h-full flex-col rounded-3xl border border-line bg-ink-800 p-6 transition-colors duration-300 hover:border-accent/25">
                <div className="flex items-start justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-wash text-accent transition-colors duration-300 group-hover:border-accent/30 group-hover:bg-accent/10">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-xs text-muted">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="mt-6 text-lg font-medium text-cream">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSegment;
