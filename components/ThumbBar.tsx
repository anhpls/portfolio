"use client";

import { motion } from "framer-motion";
import {
  IconBriefcase,
  IconHome,
  IconLayoutGrid,
  IconMail,
  IconUser,
} from "@tabler/icons-react";
import { SECTIONS, scrollToSection, useActiveSection } from "@/hooks/useActiveSection";

// Phone-only navigation: a frosted bar at the bottom, in thumb reach, like an iOS tab bar.
const icons = [IconHome, IconUser, IconBriefcase, IconLayoutGrid, IconMail];

export default function ThumbBar() {
  const { active } = useActiveSection();
  const width = 100 / SECTIONS.length;

  return (
    <motion.nav
      aria-label="Sections"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.9, ease: "easeOut" }}
      className="fixed inset-x-3.5 z-50 flex h-[66px] items-center rounded-[33px] border border-stone-300/80 bg-white/80 px-1.5 shadow-[0_14px_36px_rgba(28,25,23,0.16)] backdrop-blur-lg backdrop-saturate-150 md:hidden"
      style={{ bottom: "calc(env(safe-area-inset-bottom, 0px) + 18px)" }}
    >
      <div className="relative flex h-[54px] flex-1">
        <span
          aria-hidden="true"
          className="absolute inset-y-0 rounded-[27px] bg-stone-900 transition-all duration-[400ms] ease-[cubic-bezier(.2,.8,.2,1)]"
          style={{ width: `${width}%`, left: `${active * width}%` }}
        />
        {SECTIONS.map((s, i) => {
          const Icon = icons[i];
          const on = i === active;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => scrollToSection(s.id)}
              aria-current={on ? "true" : undefined}
              className={`relative z-10 flex flex-col items-center justify-center gap-[3px] transition-colors duration-200 ${
                on ? "text-white" : "text-stone-600"
              }`}
              style={{ width: `${width}%` }}
            >
              <Icon className="h-5 w-5" stroke={2} aria-hidden="true" />
              <span className="text-[10.5px] font-semibold">{s.title}</span>
            </button>
          );
        })}
      </div>
    </motion.nav>
  );
}
