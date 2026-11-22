import { ArrowRight, Mail } from "lucide-react";
import Link from "next/link";

import LinkButton from "../ui/LinkButton";
import Reveal from "../ui/Reveal";

const ContactCta = () => {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-line bg-ink-800 px-6 py-16 text-center sm:px-12 sm:py-20">
            <div aria-hidden className="pointer-events-none absolute inset-0">
              <div className="grid-bg absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_60%_70%_at_50%_50%,#000,transparent)]" />
              <div className="absolute -top-24 left-1/2 h-72 w-[34rem] -translate-x-1/2 rounded-full bg-accent/15 blur-[110px]" />
            </div>

            <div className="relative">
              <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-muted">
                Have a project in mind?
              </p>
              <h2 className="mx-auto mt-5 max-w-2xl text-4xl font-semibold leading-[1.02] tracking-[-0.04em] text-cream sm:text-5xl lg:text-6xl">
                Let&apos;s build something{" "}
                <span className="font-display font-normal italic text-accent">
                  remarkable.
                </span>
              </h2>
              <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
                I&apos;m currently available for freelance work and full-time
                opportunities. Tell me about your idea and let&apos;s make it
                real.
              </p>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
                <LinkButton text="Start a conversation" link="/contact" />
                <Link
                  href="mailto:anikhossen3422@gmail.com"
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-wash px-6 py-3 text-sm font-semibold text-cream transition-colors hover:border-accent/40 hover:text-accent"
                >
                  <Mail className="h-4 w-4" />
                  Email me
                </Link>
              </div>

              <p className="mt-8 inline-flex items-center gap-2 text-xs text-muted">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success/70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
                </span>
                Currently available — usually replies within 24 hours
                <ArrowRight className="h-3.5 w-3.5 text-accent" />
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default ContactCta;
