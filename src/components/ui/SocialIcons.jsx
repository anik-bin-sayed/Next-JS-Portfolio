"use client";

import React from "react";
import { FaGithub, FaLinkedinIn, FaFacebookF } from "react-icons/fa";
import { SiHackerrank } from "react-icons/si";

const links = [
  {
    label: "GitHub",
    href: "https://github.com/anik-bin-sayed",
    icon: FaGithub,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/anik-ibne-sayed-b61498365/?skipRedirect=true",
    icon: FaLinkedinIn,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/anikbinsayed206",
    icon: FaFacebookF,
  },
  {
    label: "HackerRank",
    href: "https://www.hackerrank.com/profile/anikbinsayed206",
    icon: SiHackerrank,
  },
];

const SocialIcons = () => {
  return (
    <ul className="flex items-center gap-2">
      {links.map(({ label, href, icon: Icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="group flex h-10 w-10 items-center justify-center rounded-full border border-line bg-wash text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
          >
            <Icon className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
          </a>
        </li>
      ))}
    </ul>
  );
};

export default SocialIcons;
