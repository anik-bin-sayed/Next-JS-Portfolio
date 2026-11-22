"use client";

import { Moon, Sun } from "lucide-react";

const ThemeToggle = ({ className = "" }) => {
  const toggleTheme = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "light" ? "dark" : "light";

    root.dataset.theme = next;

    try {
      localStorage.setItem("theme", next);
    } catch {
      /* Storage can be blocked; the theme still applies for this page. */
    }

    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", next === "light" ? "#f6f2eb" : "#060607");
    }
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle color theme"
      title="Toggle color theme"
      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line bg-wash text-cream transition-colors hover:border-accent/40 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 ${className}`}
    >
      <Moon className="theme-icon-moon h-4 w-4" />
      <Sun className="theme-icon-sun h-4 w-4" />
    </button>
  );
};

export default ThemeToggle;
