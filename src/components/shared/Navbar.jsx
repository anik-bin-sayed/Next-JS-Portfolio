"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";

import Logo from "../ui/Logo";
import ThemeToggle from "../ui/ThemeToggle";

const menuItems = [
  { name: "Home", link: "/" },
  { name: "About", link: "/about" },
  { name: "Services", link: "/service" },
  { name: "Work", link: "/portfolio" },
  { name: "Contact", link: "/contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKey = (event) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  const isSolid = scrolled || isOpen;

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 sm:px-6">
      <div
        className={`mx-auto mt-3 flex h-16 max-w-6xl items-center justify-between rounded-2xl border px-4 transition-all duration-500 sm:px-5 ${
          isSolid
            ? "border-line bg-ink/85 shadow-[0_24px_60px_-24px_var(--shadow-color)] backdrop-blur-xl"
            : "border-transparent bg-transparent"
        }`}
      >
        <Logo />

        <nav
          aria-label="Primary"
          className="hidden items-center gap-1 rounded-full border border-line bg-wash p-1.5 md:flex"
        >
          {menuItems.map((item) => {
            const isActive = pathname === item.link;
            return (
              <Link
                key={item.name}
                href={item.link}
                aria-current={isActive ? "page" : undefined}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-300 ${
                  isActive
                    ? "bg-wash-strong text-cream"
                    : "text-muted hover:text-cream"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeToggle />
          <Link
            href="/contact"
            className="group hidden items-center gap-2 rounded-full bg-accent-solid px-4 py-2 text-sm font-semibold text-on-accent transition-all duration-300 hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 md:inline-flex"
          >
            Let&apos;s talk
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-wash text-cream transition-colors hover:bg-wash-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 md:hidden"
            onClick={() => setIsOpen((open) => !open)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        aria-hidden={!isOpen}
        inert={!isOpen}
        className={`mx-auto max-w-6xl overflow-hidden transition-all duration-500 md:hidden ${
          isOpen ? "mt-2 max-h-[26rem] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="rounded-2xl border border-line bg-ink-800 p-3 shadow-[0_24px_60px_-24px_var(--shadow-color)]">
          <nav aria-label="Mobile" className="flex flex-col">
            {menuItems.map((item) => {
              const isActive = pathname === item.link;
              return (
                <Link
                  key={item.name}
                  href={item.link}
                  onClick={() => setIsOpen(false)}
                  aria-current={isActive ? "page" : undefined}
                  className={`rounded-xl px-4 py-3 text-[15px] transition-colors ${
                    isActive
                      ? "bg-wash-strong text-cream"
                      : "text-muted hover:bg-wash hover:text-cream"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>
          <div className="mt-2 border-t border-line pt-3">
            <Link
              href="/contact"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-2 rounded-xl bg-accent-solid px-4 py-3 text-sm font-semibold text-on-accent"
            >
              Let&apos;s talk
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
