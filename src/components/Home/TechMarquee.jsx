const stack = [
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Django",
  "Python",
  "Node.js",
  "PostgreSQL",
  "Redux Toolkit",
  "Framer Motion",
  "Git",
  "Docker",
];

const TechMarquee = () => {
  return (
    <section
      aria-label="Technologies I work with"
      className="relative border-y border-line bg-ink-800/40 py-5"
    >
      <div className="mx-auto flex max-w-6xl items-center gap-8 px-4 sm:px-6">
        <p className="hidden shrink-0 text-[11px] font-medium uppercase tracking-[0.24em] text-muted sm:block">
          Toolbox
        </p>
        <div className="marquee-mask relative flex-1 overflow-hidden">
          <div className="animate-marquee flex w-max items-center">
            {[0, 1].map((copy) => (
              <div
                key={copy}
                aria-hidden={copy === 1}
                className="flex shrink-0 items-center"
              >
                {stack.map((name) => (
                  <span
                    key={name}
                    className="flex items-center gap-3 whitespace-nowrap pr-10 text-sm text-muted"
                  >
                    <span className="h-1 w-1 rounded-full bg-accent/70" />
                    {name}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechMarquee;
