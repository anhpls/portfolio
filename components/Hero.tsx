"use client";
import React, { useEffect } from "react";
import { RESUME_URL } from "@/lib/site";
import DeviceMorph from "./DeviceMorph";

// intro: each word fades and rises into place, one after another.
// These are CSS animations (see .hero-rise in globals.css). They start once the Inter font
// is ready, so the text never jumps when the font swaps in.
const introWords = [
  { text: "hi," },
  { text: "i'm" },
  { text: "anh", accent: true },
];
const WORD_START = 0.18; // seconds; gives the page a beat to settle before "hi," moves
const WORD_STAGGER = 0.14;
const BIO_DELAY = 0.62;
const DEVICE_DELAY = 0.85; // keep in sync with --enter-late in globals.css (navbar, thumb bar)

const Hero = () => {
  useEffect(() => {
    let started = false;
    const start = () => {
      if (started) return;
      started = true;
      // page-wide flag: the hero, navbar and thumb bar all start their entrance from it
      document.documentElement.classList.add("hero-ready");
    };
    // wait for the font, then two frames so layout and hydration work is done before anything moves
    const afterLayout = () => requestAnimationFrame(() => requestAnimationFrame(start));
    if (document.fonts) document.fonts.ready.then(afterLayout);
    else afterLayout();
    const fallback = setTimeout(start, 900); // never keep the hero hidden for long
    return () => clearTimeout(fallback);
  }, []);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-12 content-center z-20 min-h-[100svh] pt-20 pb-24 lg:pb-32">
      {/* intro */}
      <div className="col-span-7 place-self-center text-center sm:text-left">
        <h1
          aria-label="hi, i'm anh"
          className="font-semibold text-stone-900 text-5xl sm:text-6xl lg:text-7xl 2xl:text-[88px] leading-[1.02] tracking-[-0.03em]"
        >
          {introWords.map((word, i) => (
            <React.Fragment key={word.text}>
              <span
                aria-hidden="true"
                style={{ animationDelay: `${WORD_START + i * WORD_STAGGER}s` }}
                className={
                  word.accent
                    ? "hero-rise inline-block font-extrabold text-transparent bg-clip-text bg-gradient-to-bl from-orange-500 to-rose-500"
                    : "hero-rise inline-block"
                }
              >
                {word.text}
              </span>
              {i < introWords.length - 1 && " "}
            </React.Fragment>
          ))}
        </h1>

        {/* bio */}
        <div
          style={{ animationDelay: `${BIO_DELAY}s` }}
          className="hero-rise hero-rise-soft z-10 mt-8 flex max-w-[720px] flex-col gap-7 text-base leading-[1.65] text-neutral-500 xl:text-lg"
        >
          <p>
            I'm a software engineer who builds across the entire stack, from
            backend systems and data pipelines to shipped products. I've built
            real-time IoT pipelines, end-to-end test suites, e-commerce
            platforms and distributed systems, and I care about software that
            holds up when real people use it.
          </p>
          <p>
            Open to opportunities, collaborations, and conversations around
            building scalable systems.
          </p>

          {/* actions */}
          <div className="mt-2 flex flex-wrap justify-center gap-3 sm:justify-start">
            <button
              type="button"
              onClick={() =>
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth", block: "start" })
              }
              className="flex h-14 items-center gap-2.5 rounded-full bg-stone-900 px-8 text-base font-bold text-white transition-colors duration-200 hover:bg-orange-600"
            >
              Get in touch
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.2}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 5v14" />
                <path d="M19 12l-7 7-7-7" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* hero visual: one frame that reshapes for each product */}
      <div
        className="hero-rise hero-rise-lg z-10 w-full max-w-[560px] self-center justify-self-center mt-14 sm:col-span-12 lg:col-span-5 lg:mt-0"
        style={{ animationDelay: `${DEVICE_DELAY}s` }}
      >
        <DeviceMorph />
      </div>
    </div>
  );
};

export default Hero;
