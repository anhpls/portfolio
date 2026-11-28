"use client";
import React, { useEffect, useState } from "react";
import { RESUME_URL } from "@/lib/site";
import { motion } from "framer-motion";
import DeviceMorph from "./DeviceMorph";

// intro: each word rises out of a soft blur, one after another
const introWords = [
  { text: "hi," },
  { text: "i'm" },
  { text: "anh", accent: true },
];
const wordVariants = {
  hidden: { opacity: 0, y: 22, filter: "blur(8px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: [0.2, 0.8, 0.2, 1] },
  },
};

const Hero = ({
  animate = { opacity: 1, y: 0 },
  transition = { duration: 0.7, delay: 0.52, ease: [0.2, 0.8, 0.2, 1] },
}) => {
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    setHasAnimated(true);
  }, []);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-12 content-center z-20 min-h-[100svh] pt-20 pb-10">
      {/* intro */}
      <div className="col-span-7 place-self-center text-center sm:text-left">
        <motion.h1
          aria-label="hi, i'm anh"
          initial={hasAnimated ? false : "hidden"}
          animate="show"
          variants={{
            show: {
              transition: { staggerChildren: 0.14, delayChildren: 0.08 },
            },
          }}
          className="ml-16 md:ml-0 font-semibold text-stone-900 text-5xl sm:text-6xl lg:text-7xl 2xl:text-[88px] leading-[1.02] tracking-[-0.03em]"
        >
          {introWords.map((word, i) => (
            <React.Fragment key={word.text}>
              <motion.span
                aria-hidden="true"
                variants={wordVariants}
                className={
                  word.accent
                    ? "inline-block font-extrabold text-transparent bg-clip-text bg-gradient-to-bl from-orange-500 to-rose-500"
                    : "inline-block"
                }
              >
                {word.text}
              </motion.span>
              {i < introWords.length - 1 && " "}
            </React.Fragment>
          ))}
        </motion.h1>

        {/* bio */}
        <motion.div
          initial={hasAnimated ? false : { opacity: 0, y: 16 }}
          animate={animate}
          transition={transition}
          className="z-10 mt-8 flex max-w-[720px] flex-col gap-7 text-lg leading-[1.65] text-neutral-500 xl:text-xl"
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
        </motion.div>
      </div>

      {/* hero visual: one frame that reshapes for each product */}
      <motion.div
        className="z-10 w-full max-w-[680px] self-center justify-self-center mt-14 sm:col-span-12 lg:col-span-5 lg:mt-0"
        initial={hasAnimated ? false : { opacity: 0, y: 24 }}
        animate={animate}
        transition={{ ...transition, delay: 0.75 }}
      >
        <DeviceMorph />
      </motion.div>
    </div>
  );
};

export default Hero;
