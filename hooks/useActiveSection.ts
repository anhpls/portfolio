"use client";

import { useEffect, useState } from "react";
import { animateScroll, scroller } from "react-scroll";

// The page's sections, in order. "top" is the hero.
export const SECTIONS = [
  { title: "Home", id: "top" },
  { title: "About", id: "about" },
  { title: "Experience", id: "experience" },
  { title: "Projects", id: "projects" },
  { title: "Contact", id: "contact" },
] as const;

// Smooth scroll to a section, stopping just below the navbar.
export const scrollToSection = (id: string) => {
  if (id === "top") animateScroll.scrollToTop({ smooth: "easeInOutQuart", duration: 700 });
  else scroller.scrollTo(id, { smooth: "easeInOutQuart", duration: 800, offset: -70 });
};

// Which section is on screen, and whether the page has scrolled past `scrolledAt`.
export function useActiveSection(scrolledAt = 40) {
  const [active, setActive] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > scrolledAt);
      let current = 0;
      SECTIONS.forEach((s, i) => {
        if (s.id === "top") return;
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= 140) current = i;
      });
      // the last section can be too short to reach the top, so the page bottom counts as Contact
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) {
        current = SECTIONS.length - 1;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [scrolledAt]);

  return { active, scrolled };
}
