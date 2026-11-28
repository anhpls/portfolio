"use client";
import React, { useEffect, useState } from "react";
import { TypeAnimation } from "react-type-animation";
import { EnvelopeIcon } from "@heroicons/react/24/solid";
import { motion } from "framer-motion";
import { BackgroundBeams } from "./ui/background-beams";

const Hero = ({
  animate = { opacity: 1, y: 0 },
  transition = { duration: 0.8, delay: 1.5, ease: "easeInOut" },
}) => {
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    setHasAnimated(true);
  }, []);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-12 content-center z-20 min-h-[100svh] pt-20 pb-10">
      {/* typing Header */}
      <div className="col-span-7 place-self-center text-center sm:text-left">
        <motion.div
          initial={hasAnimated ? false : { opacity: 0, y: 0 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="ml-16 md:ml-0"
        >
          <span className="font-sans font-semibold text-stone-900 text-4xl sm:text-5xl lg:text-6xl">
            <TypeAnimation
              sequence={["", 200, "hello world", 300, "hi, i'm "]}
              wrapper="span"
              speed={{ type: "keyStrokeDelayInMs", value: 35 }}
              deletionSpeed={{ type: "keyStrokeDelayInMs", value: 20 }}
              repeat={0}
              cursor={false}
              style={{ display: "inline" }}
            />
          </span>
          <TypeAnimation
            sequence={["", 1400, "anh"]}
            wrapper="span"
            speed={{ type: "keyStrokeDelayInMs", value: 35 }}
            repeat={0}
            cursor={false}
            className="font-extrabold text-transparent text-4xl sm:text-5xl lg:text-6xl bg-clip-text bg-gradient-to-bl from-orange-500 to-rose-500 transition-colors duration-100"
            style={{ display: "inline" }}
          />
          <span className="inline-block animate-blink">|</span>
        </motion.div>

        {/* bio */}
        <motion.div
          initial={hasAnimated ? false : { opacity: 0, y: -20 }}
          animate={animate}
          transition={transition}
        >
          <div className=" z-10 max-w-4xl mt-2 space-y-4 text-sm lg:text-base xl:text-lg leading-relaxed text-neutral-500 font-normal">
            <p>
              I'm a software engineer who builds across the entire stack, from
              backend systems and data pipelines to shipped products. I've built
              real-time IoT pipelines, end-to-end test suites, e-commerce
              platforms and distributed systems, and I care about software that
              holds up when real people use it.
            </p>
            <br />
            {/* group the final paragraph with the button */}
            <div className="space-y-4">
              <p className="pb-6">
                Open to opportunities, collaborations, and conversations around
                building scalable systems.
              </p>

              {/* mail button */}
              <div className="flex justify-center sm:justify-start">
                <a href="mailto:anh.h.duy@gmail.com">
                  <motion.button
                    className="group flex items-center justify-center rounded-md px-6 py-2 bg-zinc-300 text-white hover:bg-black border-white border-2 hover:border-gray-700 transition-colors duration-300"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                  >
                    <EnvelopeIcon className="w-12 h-9 text-white" />
                  </motion.button>
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* hero Image */}
      <motion.div
        className="z-10 cols-span-5 place-self-center mt-10 lg:mt-20 sm:ml-96"
        initial={hasAnimated ? false : { opacity: 0, y: -50 }}
        animate={animate}
        transition={transition}
      >
        <div className="rounded-full bg-zinc-900 w-[300px] h-[300px] relative md:w-[300px] md:h-[300px] lg:w-[400px] lg:h-[400px] overflow-hidden lg:ml-72 xl:transform xl:scale-125">
          {/* <Image
            src="/images/profpic.jpeg"
            alt="profilepic"
            className="absolute transform -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2"
            width={600}
            height={600}
          /> */}
          <BackgroundBeams className="absolute transform -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2" />
        </div>
      </motion.div>
    </div>
  );
};

export default Hero;
