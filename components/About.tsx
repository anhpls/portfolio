"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useInView,
  useScroll,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  IconArrowDown,
  IconBike,
  IconBarbell,
  IconDeviceGamepad2,
} from "@tabler/icons-react";

const skills = [
  {
    group: "Languages",
    items: [
      "Python",
      "TypeScript",
      "JavaScript",
      "Swift",
      "C/C++",
      "Java",
      "SQL",
      "HTML/CSS",
      "x86 Assembly",
    ],
  },
  {
    group: "Frameworks",
    items: [
      "Next.js",
      "React",
      "Node.js",
      "SwiftUI",
      "FastAPI",
      "Tailwind CSS",
      "Playwright",
    ],
  },
  {
    group: "Data and Infrastructure",
    items: ["PostgreSQL", "Redis", "Supabase", "Prisma", "Docker", "REST APIs"],
  },
  {
    group: "Tools",
    items: ["Git", "Vercel", "n8n", "Jira", "Notion"],
  },
];

// where each skill shows up
const usedIn: { name: string; skills: string[] }[] = [
  {
    name: "Tapstack",
    skills: ["Swift", "SwiftUI", "SQL", "PostgreSQL", "Supabase", "Git"],
  },
  {
    name: "Vexilo",
    skills: [
      "Python",
      "FastAPI",
      "Redis",
      "PostgreSQL",
      "SQL",
      "Docker",
      "REST APIs",
      "Git",
    ],
  },
  {
    name: "AristoVLT",
    skills: [
      "TypeScript",
      "JavaScript",
      "Next.js",
      "React",
      "Node.js",
      "Tailwind CSS",
      "Supabase",
      "Vercel",
      "HTML/CSS",
      "REST APIs",
      "Git",
      "Prisma",
    ],
  },
  { name: "RecipeBook", skills: ["JavaScript", "HTML/CSS", "Git"] },
  {
    name: "Tag-N-Trac",
    skills: [
      "TypeScript",
      "Next.js",
      "React",
      "Playwright",
      "Supabase",
      "n8n",
      "REST APIs",
      "Git",
      "Jira",
      "Notion",
    ],
  },
  {
    name: "Coursework",
    skills: ["C/C++", "Java", "x86 Assembly", "Python", "SQL"],
  },
];

const matchesFor = (skill: string) =>
  usedIn
    .filter((place) => place.skills.includes(skill))
    .map((place) => place.name);

const education = [
  {
    school: "Georgia Institute of Technology",
    degree: "Master of Science, Computer Science",
  },
  {
    school: "California State University, Channel Islands",
    degree: "Bachelor of Science, Computer Science",
  },
  {
    school: "San Diego State University (Open University)",
    degree: "Coursework in Computer Science",
    detail: "Algorithms · Computer Architecture · Operating Systems",
  },
  // {
  //   school: "California State University, Long Beach",
  //   degree: "Bachelor of Fine Arts, Animation",
  // },
];

const coursework = [
  "Data Structures in C++",
  "Algorithms",
  "Operating Systems",
  "Computer Architecture",
  "Computer System Security",
  "Computer Organization & Assembly Language",
  "Programming Languages",
  "C/C++ Programming",
  "Intermediate Java Programming",
];

const interests = [
  {
    label: "Mountain biking",
    Icon: IconBike,
    note: "Trails, climbs and the occasional crash.",
  },
  {
    label: "Strength training",
    Icon: IconBarbell,
    note: "Where I've been working on maintaining consistency.",
  },
  {
    label: "Competitive gaming",
    Icon: IconDeviceGamepad2,
    note: "Climbing the ranked systems of various games, typically reaching the diamond rank in each game.",
  },
];

const sections = [
  { id: "about-intro", label: "About" },
  { id: "about-skills", label: "Skills" },
  { id: "about-education", label: "Education" },
  { id: "about-coursework", label: "Coursework" },
  { id: "about-outside", label: "Outside of code" },
];

const Label = ({ children }: { children: React.ReactNode }) => (
  <p className="text-xs font-semibold uppercase tracking-wider text-orange-600">
    {children}
  </p>
);

// a section title that fills in with ink, left to right, as it scrolls
const TracedTitle = ({ children }: { children: React.ReactNode }) => {
  // gradient moves, so phones and tablets get plain titles that always render.
  const [desktop, setDesktop] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(
      "(min-width: 1024px) and (hover: hover) and (pointer: fine)",
    );
    const update = () => setDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return desktop ? (
    <InkFillTitle>{children}</InkFillTitle>
  ) : (
    <span className="inline-block">{children}</span>
  );
};

const InkFillTitle = ({ children }: { children: React.ReactNode }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "start 0.45"],
  });
  const fill = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });
  // the gradient is 2.2x the text width: ink on the left, pale on the right, soft edge between.
  const position = useTransform(fill, (v) => `${(1 - v) * 100}% 0`);

  return (
    <motion.span
      ref={ref}
      style={{
        backgroundImage: "linear-gradient(to right, #1C1917 46%, #D6D3D1 54%)",
        backgroundSize: "220% 100%",
        backgroundPosition: reduceMotion ? "0% 0" : position,
      }}
      // padding keeps descenders like the "g" inside the painted area
      className="-mb-[0.15em] inline-block bg-clip-text pb-[0.15em] text-transparent"
    >
      {children}
    </motion.span>
  );
};

const Reveal = ({
  id,
  children,
  className = "",
}: {
  id: string;
  children: React.ReactNode;
  className?: string;
}) => (
  <motion.section
    id={id}
    initial={{ opacity: 0, y: 32 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.7, ease: "easeOut" }}
    className={`scroll-mt-28 flex flex-col gap-5 ${className}`}
  >
    {children}
  </motion.section>
);

const About = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLElement>(null);
  const introInView = useInView(introRef, { once: true, amount: 0.3 });
  const [current, setCurrent] = useState(sections[0].id);

  const lockRef = useRef(false);
  const goTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    setCurrent(id);
    lockRef.current = true;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    window.setTimeout(() => {
      lockRef.current = false;
    }, 900);
  };
  const [picked, setPicked] = useState<string | null>(null);

  // has almost left the top of the screen, so they never leave while it's still readable.
  const endRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: endProgress } = useScroll({
    target: endRef,
    offset: ["end 0.3", "end 0.05"],
  });
  const asideOpacity = useTransform(endProgress, [0, 1], [1, 0]);

  // highlight the section you're currently reading in the side menu.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (lockRef.current) return;
        entries.forEach((entry) => {
          if (entry.isIntersecting) setCurrent(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      id="about"
      className="relative font-sans mt-2 md:mt-6 lg:mt-8"
    >
      <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 px-4 md:px-12 xl:px-28">
        {/* pinned portrait and section menu */}
        <motion.aside
          style={{ opacity: asideOpacity }}
          className="lg:w-[340px] shrink-0 lg:pt-24"
        >
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={introInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="lg:sticky lg:top-24 flex flex-col gap-4"
          >
            <div className="relative h-[420px] w-full overflow-hidden rounded-3xl">
              <Image
                src="/images/og-portrait.png"
                alt="Portrait of Anh"
                fill
                sizes="(min-width: 1024px) 340px, 100vw"
                className="object-cover object-[center_75%] scale-110 -translate-x-[-5%]"
              />
            </div>
            <div>
              <p className="text-base font-bold text-stone-900">Anh Huynh</p>
              <p className="text-sm text-stone-600">
                Prev | Tag-N-Trac SWE Intern
              </p>
            </div>
            <nav
              aria-label="About sections"
              className="hidden lg:flex flex-col items-start gap-2 mt-2"
            >
              {sections.map(({ id, label }) => {
                const active = current === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => goTo(id)}
                    aria-current={active ? "true" : undefined}
                    className={`flex items-center gap-2.5 py-0.5 text-[13px] transition-colors duration-300 ${
                      active
                        ? "font-semibold text-stone-900"
                        : "font-medium text-stone-400 hover:text-stone-600"
                    }`}
                  >
                    <span
                      className={`h-0.5 transition-all duration-300 ${
                        active ? "w-7 bg-stone-900" : "w-3 bg-stone-300"
                      }`}
                    />
                    {label}
                  </button>
                );
              })}
            </nav>
          </motion.div>
        </motion.aside>

        {/* story */}
        <div className="flex-1 min-w-0 flex flex-col gap-24 pb-16 lg:pb-24">
          <motion.section
            id="about-intro"
            ref={introRef}
            initial={{ opacity: 0, y: 32 }}
            animate={introInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="scroll-mt-28 flex flex-col gap-5 lg:pt-24"
          >
            <Label>About</Label>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-[1.08] tracking-tight text-stone-900">
              I build for the conditions where software is{" "}
              <span className="text-orange-600">truly tested.</span>
            </h2>
            <p className="max-w-3xl text-lg lg:text-xl leading-relaxed text-stone-600">
              I learn the most from problems that cross several layers, like
              tracing a failure from the interface down to the database or
              tracking down why something slows under load. I care about leaving
              every system more reliable and easier to work on than I found it.
            </p>
            <p className="hidden lg:flex items-center gap-2 mt-8 text-[13px] text-stone-400">
              <IconArrowDown size={16} /> Scroll
            </p>
          </motion.section>

          <Reveal id="about-skills">
            <Label>Skills</Label>
            <h3 className="text-3xl md:text-[34px] font-bold tracking-tight text-stone-900">
              <TracedTitle>The tools I reach for</TracedTitle>
            </h3>
            <p className="-mt-2 text-sm text-stone-600">
              Tap a skill to see where I&apos;ve used it.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-7 items-start">
              {skills.map(({ group, items }) => (
                <div key={group} className="flex flex-col gap-1">
                  <p className="mb-1 border-b border-stone-200 pb-2.5 text-sm font-semibold text-stone-900">
                    {group}
                  </p>
                  {items.map((skill) => {
                    const matches = matchesFor(skill);
                    const on = picked === skill;
                    if (matches.length === 0) {
                      return (
                        <p
                          key={skill}
                          className="py-1 text-[15px] text-stone-600"
                        >
                          {skill}
                        </p>
                      );
                    }
                    return (
                      <div key={skill} className="flex flex-col">
                        <button
                          type="button"
                          aria-expanded={on}
                          onClick={() => setPicked(on ? null : skill)}
                          className={`-ml-2 flex items-center justify-between gap-2 rounded-lg px-2 py-1 text-left text-[15px] transition-colors ${
                            on
                              ? "bg-orange-600 font-semibold text-white"
                              : "text-stone-600 hover:bg-stone-100"
                          }`}
                        >
                          {skill}
                          <span className="text-xs opacity-70">
                            {matches.length}
                          </span>
                        </button>
                        {on && (
                          <motion.div
                            initial={{ opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="flex flex-wrap gap-1.5 pt-2 pb-2.5"
                          >
                            {matches.map((m) => (
                              <span
                                key={m}
                                className="rounded-full border border-orange-200 bg-orange-50 px-2.5 py-1 text-xs font-semibold text-orange-600"
                              >
                                {m}
                              </span>
                            ))}
                          </motion.div>
                        )}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal id="about-education">
            <Label>Education</Label>
            <h3 className="text-3xl md:text-[34px] font-bold tracking-tight text-stone-900">
              <TracedTitle>Where I've studied</TracedTitle>
            </h3>
            <div>
              {education.map(({ school, degree, detail }, i) => {
                const last = i === education.length - 1;
                return (
                  <div key={school} className="flex gap-4">
                    <div className="flex w-3.5 flex-col items-center">
                      <span className="mt-1 h-3.5 w-3.5 shrink-0 rounded-full border-[3px] border-orange-600 bg-white" />
                      {!last && (
                        <span className="mt-1 w-0.5 flex-1 bg-stone-200" />
                      )}
                    </div>
                    <div className={last ? "" : "pb-6"}>
                      <p className="text-[17px] font-semibold text-stone-900">
                        {school}
                      </p>
                      <p className="mt-0.5 text-[15px] text-stone-600">
                        {degree}
                      </p>
                      {detail && (
                        <p className="mt-1 text-sm text-stone-500">{detail}</p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>

          <Reveal id="about-coursework">
            <Label>Coursework</Label>
            <h3 className="text-3xl md:text-[34px] font-bold tracking-tight text-stone-900">
              <TracedTitle>The foundations</TracedTitle>
            </h3>
            <div className="flex flex-wrap gap-2.5">
              {coursework.map((course) => (
                <span
                  key={course}
                  className="rounded-full border border-stone-200 bg-white px-3.5 py-2 text-sm font-medium text-stone-900"
                >
                  {course}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal id="about-outside">
            <Label>Outside of code</Label>
            <h3 className="text-3xl md:text-[34px] font-bold tracking-tight text-stone-900">
              <TracedTitle>When I&apos;m not building</TracedTitle>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {interests.map(({ label, Icon, note }) => (
                <div
                  key={label}
                  className="flex flex-col gap-3.5 rounded-2xl border border-stone-200 bg-white p-6"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-stone-100 text-stone-900">
                    <Icon size={22} stroke={1.8} />
                  </span>
                  <p className="text-[17px] font-semibold text-stone-900">
                    {label}
                  </p>
                  {note && (
                    <p className="text-sm leading-relaxed text-stone-600">
                      {note}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </Reveal>
          <div ref={endRef} aria-hidden="true" className="-mt-24" />
        </div>
      </div>
    </div>
  );
};

export default About;
