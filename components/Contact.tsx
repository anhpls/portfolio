"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { EMAIL, RESUME_URL } from "@/lib/site";

const links = [
  { label: "Resume", value: "View as PDF", href: RESUME_URL },
  {
    label: "LinkedIn",
    value: "in/anhpls",
    href: "https://www.linkedin.com/in/anhpls/",
  },
  {
    label: "GitHub",
    value: "github.com/anhpls",
    href: "https://github.com/anhpls/",
  },
];

const ArrowUpRight = ({ className = "" }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M7 17L17 7" />
    <path d="M8 7h9v9" />
  </svg>
);

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section
      id="contact"
      className="mx-auto w-full max-w-6xl px-4 md:px-8 pt-24 md:pt-36"
    >
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        variants={{ show: { transition: { staggerChildren: 0.12 } } }}
        className="flex flex-col gap-12 md:gap-14"
      >
        <motion.div variants={fadeUp} className="flex flex-col gap-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-orange-600">
            Contact
          </p>
          <h2 className="max-w-4xl text-5xl font-extrabold leading-[1.02] tracking-tight text-stone-900 md:text-7xl">
            Let&apos;s build something that{" "}
            <span className="bg-gradient-to-bl from-orange-500 to-rose-500 bg-clip-text text-transparent">
              creates impact.
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
          <motion.div variants={fadeUp} className="flex flex-col gap-7">
            <p className="max-w-lg text-base leading-relaxed text-stone-600 md:text-lg">
              Whether it&apos;s a role, a project or a question about something
              you saw here, my inbox is open. I usually reply within a day or
              two.
            </p>
            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href={`mailto:${EMAIL}`}
                className="group flex items-center gap-3 text-2xl font-bold tracking-tight text-stone-900 sm:text-4xl lg:text-[44px]"
              >
                <span className="bg-gradient-to-r from-orange-600 to-orange-600 bg-[length:0%_3px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-300 group-hover:bg-[length:100%_3px]">
                  {EMAIL}
                </span>
                <ArrowUpRight className="h-7 w-7 shrink-0 text-orange-600 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:h-8 sm:w-8" />
              </a>
              <button
                type="button"
                onClick={copyEmail}
                aria-label="Copy email address"
                className="flex h-11 items-center gap-2 rounded-full border border-stone-200 bg-white px-4 text-sm font-semibold text-stone-800 transition-colors hover:border-stone-900"
              >
                {copied ? (
                  <svg
                    className="h-4 w-4 text-green-600"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2.4}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12l5 5L20 7" />
                  </svg>
                ) : (
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="9" y="9" width="11" height="11" rx="2" />
                    <path d="M5 15V5a2 2 0 0 1 2-2h8" />
                  </svg>
                )}
                <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
              </button>
            </div>
          </motion.div>

          <motion.nav
            variants={fadeUp}
            aria-label="Contact links"
            className="flex flex-col border-t border-stone-200"
          >
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 border-b border-stone-200 px-1 py-5 text-stone-900 transition-all duration-300 hover:pl-3.5"
              >
                <span className="flex flex-col gap-1">
                  <span className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                    {link.label}
                  </span>
                  <span className="text-xl font-semibold tracking-tight">
                    {link.value}
                  </span>
                </span>
                <ArrowUpRight className="h-[22px] w-[22px] text-stone-400 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-orange-600" />
              </a>
            ))}
          </motion.nav>
        </div>
      </motion.div>
    </section>
  );
}
