"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { animateScroll, scroller } from "react-scroll";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/solid";
import { RESUME_URL } from "@/lib/site";

const navTabs = [
  { title: "Home", id: "top" },
  { title: "About", id: "about" },
  { title: "Experience", id: "experience" },
  { title: "Projects", id: "projects" },
  { title: "Contact", id: "contact" },
];

const TAB_W = 104; // every desktop tab is the same width so the indicator can slide
const SCROLLED_AT = 40; // px scrolled before the bar tucks into the pill

const goTo = (id: string) => {
  if (id === "top") animateScroll.scrollToTop({ smooth: "easeInOutQuart", duration: 700 });
  else scroller.scrollTo(id, { smooth: "easeInOutQuart", duration: 800, offset: -70 });
};

const Navbar = ({
  initial = { opacity: 0, y: -50 },
  animate = { opacity: 1, y: 0 },
  transition = { duration: 0.8, delay: 0.9, ease: "easeInOut" },
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  // track scroll position: pill shape, and which section is on screen
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > SCROLLED_AT);
      let current = 0;
      navTabs.forEach((tab, i) => {
        if (tab.id === "top") return;
        const el = document.getElementById(tab.id);
        if (el && el.getBoundingClientRect().top <= 140) current = i;
      });
      // the last section can be too short to reach the top, so count the page bottom as Contact
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) {
        current = navTabs.length - 1;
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
  }, []);

  const pill = scrolled || menuOpen;

  return (
    <motion.div
      className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center"
      initial={initial}
      animate={animate}
      transition={transition}
    >
      <nav
        aria-label="Main"
        className={`pointer-events-auto relative flex items-center justify-between border backdrop-blur-md backdrop-saturate-150 transition-all duration-500 ease-[cubic-bezier(.2,.8,.2,1)] ${
          pill
            ? "mt-3.5 h-[58px] w-[calc(100%-24px)] max-w-[880px] rounded-[29px] border-stone-300/70 bg-white/70 px-2.5 shadow-[0_10px_30px_rgba(28,25,23,0.10)]"
            : "mt-0 h-[84px] w-full max-w-[2400px] rounded-none border-transparent bg-zinc-50/0 px-6 md:px-12"
        }`}
      >
        <button
          type="button"
          onClick={() => {
            setMenuOpen(false);
            goTo("top");
          }}
          aria-label="Back to top"
          className="flex items-center pl-1.5"
        >
          <Image
            src="/images/ah-mark.png"
            alt="Anh Huynh"
            width={400}
            height={317}
            priority
            className={`w-auto transition-all duration-500 ${pill ? "h-[30px]" : "h-10"}`}
          />
        </button>

        {/* desktop */}
        <div className="hidden items-center gap-3.5 md:flex">
          <div className="relative flex">
            <span
              aria-hidden="true"
              className="absolute top-1/2 h-9 -translate-y-1/2 rounded-full bg-stone-900 transition-all duration-[400ms] ease-[cubic-bezier(.2,.8,.2,1)]"
              style={{ width: TAB_W, left: active * TAB_W, opacity: scrolled ? 1 : 0 }}
            />
            {navTabs.map((tab, i) => {
              const on = i === active;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => goTo(tab.id)}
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
                  {tab.title}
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

        {/* phone */}
        <button
          type="button"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="flex h-10 w-10 items-center justify-center rounded-full text-stone-900 transition-colors hover:bg-stone-900/5 md:hidden"
        >
          {menuOpen ? <XMarkIcon className="h-5 w-5" /> : <Bars3Icon className="h-5 w-5" />}
        </button>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-x-0 top-[calc(100%+8px)] rounded-3xl border border-stone-300/70 bg-white/85 p-2 shadow-[0_16px_40px_rgba(28,25,23,0.14)] backdrop-blur-md md:hidden"
            >
              {navTabs.map((tab, i) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    goTo(tab.id);
                  }}
                  className={`flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left text-base font-semibold ${
                    i === active ? "bg-stone-900 text-white" : "text-stone-800 hover:bg-stone-100"
                  }`}
                >
                  {tab.title}
                </button>
              ))}
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 flex items-center justify-center rounded-2xl border border-stone-900 px-4 py-3 text-base font-bold text-stone-900"
              >
                Resume
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.div>
  );
};

export default Navbar;
