"use client";

import { FC } from "react";
import { RESUME_URL } from "@/lib/site";

const sections = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const Footer: FC = () => {
  const toTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="mx-auto mt-40 md:mt-48 w-full max-w-6xl px-4 md:px-8">
      <div className="flex flex-col items-center gap-4 border-t border-stone-200 pb-16 pt-8 text-[13px] text-stone-500 md:flex-row md:justify-between">
        <span>Designed & Coded by Anh Huynh © {new Date().getFullYear()}</span>
        <nav aria-label="Footer" className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {sections.map((s) => (
            <a
              key={s.href}
              href={s.href}
              className="text-stone-700 transition-colors hover:text-orange-600"
            >
              {s.label}
            </a>
          ))}
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-stone-700 transition-colors hover:text-orange-600"
          >
            Resume
          </a>
          <button
            type="button"
            onClick={toTop}
            className="font-semibold text-stone-700 transition-colors hover:text-orange-600"
          >
            Back to top ↑
          </button>
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
