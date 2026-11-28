"use client";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { RESUME_URL } from "@/lib/site";
import { SECTIONS, scrollToSection, useActiveSection } from "@/hooks/useActiveSection";

const TAB_W = 104; // every desktop tab is the same width so the indicator can slide

// Desktop: full-width bar at the top that tucks into a frosted pill once you scroll.
// Phones: just the logo; the ThumbBar at the bottom handles navigation.
const Navbar = ({
  initial = { opacity: 0, y: -50 },
  animate = { opacity: 1, y: 0 },
  transition = { duration: 0.8, delay: 0.9, ease: "easeInOut" },
}) => {
  const { active, scrolled } = useActiveSection();

  return (
    <motion.div
      className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center"
      initial={initial}
      animate={animate}
      transition={transition}
    >
      <nav
        aria-label="Main"
        className={`pointer-events-auto relative flex items-center justify-center border backdrop-blur-md backdrop-saturate-150 transition-all duration-500 ease-[cubic-bezier(.2,.8,.2,1)] md:justify-between ${
          scrolled
            ? "mt-3.5 h-[50px] w-auto rounded-full border-stone-300/70 bg-white/70 px-4 shadow-[0_10px_30px_rgba(28,25,23,0.10)] md:h-[58px] md:w-[calc(100%-24px)] md:max-w-[880px] md:rounded-[29px] md:px-2.5"
            : "mt-0 h-[72px] w-full max-w-[2400px] rounded-none border-transparent bg-zinc-50/0 px-6 md:h-[84px] md:px-12"
        }`}
      >
        <button
          type="button"
          onClick={() => scrollToSection("top")}
          aria-label="Back to top"
          className="flex items-center md:pl-1.5"
        >
          <Image
            src="/images/ah-mark.png"
            alt="Anh Huynh"
            width={400}
            height={317}
            priority
            className={`w-auto transition-all duration-500 ${scrolled ? "h-[26px] md:h-[30px]" : "h-9 md:h-10"}`}
          />
        </button>

        <div className="hidden items-center gap-3.5 md:flex">
          <div className="relative flex">
            <span
              aria-hidden="true"
              className="absolute top-1/2 h-9 -translate-y-1/2 rounded-full bg-stone-900 transition-all duration-[400ms] ease-[cubic-bezier(.2,.8,.2,1)]"
              style={{ width: TAB_W, left: active * TAB_W, opacity: scrolled ? 1 : 0 }}
            />
            {SECTIONS.map((s, i) => {
              const on = i === active;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => scrollToSection(s.id)}
                  aria-current={on ? "true" : undefined}
                  className={`relative z-10 h-9 text-sm font-semibold transition-colors duration-200 ${
                    scrolled && on
                      ? "text-white"
                      : on
                        ? "text-stone-900"
                        : "text-stone-500 hover:text-stone-900"
                  }`}
                  style={{ width: TAB_W }}
                >
                  {s.title}
                </button>
              );
            })}
          </div>
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-[38px] items-center rounded-full border border-stone-900 px-[18px] text-sm font-bold text-stone-900 transition-colors duration-200 hover:bg-stone-900 hover:text-white"
          >
            Resume
          </a>
        </div>
      </nav>
    </motion.div>
  );
};

export default Navbar;
