"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp, Mail } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

import SocialIcons from "../ui/SocialIcons";
import Logo from "../ui/Logo";

const navItems = [
  { name: "Home", link: "/" },
  { name: "About", link: "/about" },
  { name: "Services", link: "/service" },
  { name: "Work", link: "/portfolio" },
  { name: "Contact", link: "/contact" },
];

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-line bg-ink">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1.2fr]">
          <div className="max-w-sm space-y-5">
            <Logo />
            <p className="text-sm leading-relaxed text-muted">
              Full-stack developer crafting fast, accessible and thoughtfully
              designed digital products — from first idea to final launch.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-line bg-wash px-3 py-1.5 text-xs text-muted">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success/70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
              </span>
              Available for new projects
            </div>
          </div>

          <div>
            <h3 className="text-[11px] font-medium uppercase tracking-[0.24em] text-muted">
              Sitemap
            </h3>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3">
              {navItems.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.link}
                    onClick={scrollToTop}
                    className="text-sm text-cream/80 transition-colors hover:text-accent"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-medium uppercase tracking-[0.24em] text-muted">
              Get in touch
            </h3>
            <a
              href="mailto:anikhossen3422@gmail.com"
              className="mt-5 inline-flex items-center gap-2 text-sm text-cream/80 transition-colors hover:text-accent"
            >
              <Mail className="h-4 w-4" />
              anikhossen3422@gmail.com
            </a>
            <div className="mt-5">
              <SocialIcons />
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-line pt-6 text-xs text-muted sm:flex-row">
          <p>
            © {new Date().getFullYear()} Anik Hossen. All rights reserved.
          </p>
          <p className="order-3 sm:order-2">Designed &amp; built with Next.js</p>
          <button
            type="button"
            onClick={scrollToTop}
            className="order-2 inline-flex items-center gap-2 rounded-full border border-line px-3.5 py-2 text-xs text-cream transition-colors hover:border-accent/40 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 sm:order-3"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <a
        href="https://wa.me/8801616176409?text=Hello%20Anik%2C%20I%20saw%20your%20portfolio"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="group fixed bottom-6 right-6 z-40 flex items-center rounded-full border border-line-strong bg-ink-800/90 p-1.5 text-cream shadow-[0_18px_45px_-18px_var(--shadow-color)] backdrop-blur-md transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-success/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-success/60"
      >
        <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-success/15 text-success transition-colors duration-300 group-hover:bg-success group-hover:text-on-accent group-focus-visible:bg-success group-focus-visible:text-on-accent">
          <FaWhatsapp className="h-5 w-5" aria-hidden />
          <span className="absolute right-0 top-0 h-2 w-2 -translate-y-1/4 translate-x-1/4 rounded-full bg-success ring-2 ring-ink-800 transition-opacity duration-300 group-hover:opacity-0 group-focus-visible:opacity-0" />
        </span>
        <span className="grid grid-cols-[0fr] transition-[grid-template-columns] duration-300 ease-out group-hover:grid-cols-[1fr] group-focus-visible:grid-cols-[1fr]">
          <span className="overflow-hidden">
            <span className="block whitespace-nowrap py-1 pr-3 pl-2 text-xs font-medium tracking-wide">
              Chat on WhatsApp
            </span>
          </span>
        </span>
      </a>
    </footer>
  );
};

export default Footer;
