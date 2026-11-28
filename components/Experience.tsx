import { FC, useLayoutEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const experiences = [
  {
    title: "Tapstack",
    company: "Founder & Software Engineer",
    date: "Nov 2026 to Present",
    description:
      "• Architected a ledger based rewards system in PostgreSQL where every balance is derived from append only stamp and redemption records, keeping corrections, carryover and audit history consistent by design.\n" +
      "• Enforced all business logic at the database layer with 11 security definer functions and row level security on 10 tables, so stamp limits, cooldowns and redemption rules can't be bypassed by a modified client.\n" +
      "• Built a fraud resistant redemption protocol with expiring 4-digit codes, server side validation and double tap guards that prevent replayed or duplicated rewards.\n" +
      "• Developed the native iOS client in SwiftUI with an observable state store and an on-device VisionKit and Core Image pipeline that digitizes paper punch cards into verified rewards.",
    logo: "/images/tapstack/tapstack-tap-peach-day-mark.svg",
  },
  {
    title: "Tag-N-Trac",
    company: "Software Engineer Intern",
    date: "Jun 2025 to Sep 2025",
    description:
      "• Engineered 120+ end-to-end Playwright tests across shipment filters, pagination, data exports, and real-time map systems, reducing manual testing time ~35% and increasing shipping confidence. \n• Built real-time IoT data ingestion pipelines using n8n, Supabase, and Next.js, routing live hardware tracker data into a cloud analytics platform with sub-second update latency. \n• Prototyped asset-tracking firmware on ESP32 microcontrollers, integrating Bluetooth Low Energy and WiFi connectivity to synchronize device telemetry with cloud backend systems. \n• Diagnosed and traced failures across distributed system layers (frontend, backend APIs, IoT firmware, and real-time maps), developing a systematic debugging approach for complex multi-service failures.\n",
    logo: "/images/tag_n_trac_logo.jpeg",
  },
  {
    title: "AristoVLT",
    company: "Founder & Software Engineer",
    date: "Jan 2025 to Jun 2025",
    description:
      "• Led brand strategy, product design, and digital experience, driving identity-focused growth.\n" +
      "• Built and managed a cross-functional team across marketing, logistics, development, and design.\n" +
      "• Developed a full e-commerce platform using Next.js, Stripe, and Supabase with dynamic product pages, customer accounts, payments, and email automation.\n" +
      "• Managed apparel design, production, quality control, and fulfillment.\n" +
      "• Executed marketing, social media, and promotional campaigns to drive customer engagement.\n" +
      "• Oversaw inventory management, global shipping, and full business operations.",
    logo: "/images/avlt.png",
  },
  {
    title: "Tiny Tiger",
    company: "Web Developer Intern",
    date: "Jan 2025 to Apr 2025",
    description:
      "• Maintained and updated the website by integrating monthly activities and special events to enhance user engagement.\n" +
      "• Designed and implemented user-friendly UX/UI components, ensuring a seamless experience for visitors.\n" +
      "• Developed and connected a ticketing system to the website’s front-end, streamlining customer interactions and operations.",
    logo: "/images/tt.png",
  },
];

type Experience = (typeof experiences)[number];

// soft title bar tint and bullet color for each role, in the same order as above.
const tints = ["#FFF4EB", "#EEF3FA", "#F3F2F0", "#FFF8E6"];
const dots = ["bg-orange-600", "bg-blue-600", "bg-stone-700", "bg-amber-600"];

const toBullets = (description: string) =>
  description
    .split("\n")
    .map((line) => line.replace(/^\s*•\s*/, "").trim())
    .filter(Boolean);

const TitleBar: FC<{
  exp: Experience;
  index: number;
  onClick?: () => void;
  active?: boolean;
}> = ({ exp, index, onClick, active }) => (
  <button
    type="button"
    onClick={onClick}
    aria-expanded={active}
    disabled={!onClick}
    className={`flex w-full items-center justify-between gap-4 border-b border-stone-200 px-5 py-3.5 text-left ${
      onClick && !active ? "cursor-pointer" : "cursor-default"
    }`}
    style={{ background: tints[index % tints.length] }}
  >
    <span className="flex min-w-0 items-center gap-3">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-stone-200 bg-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={exp.logo}
          alt=""
          className="max-h-[82%] max-w-[82%] object-contain"
        />
      </span>
      <span className="text-base font-bold text-stone-900">{exp.title}</span>
      <span className="hidden truncate text-[13px] text-stone-600 sm:inline">
        {exp.company}
      </span>
    </span>
    <span className="shrink-0 text-[13px] text-stone-600">{exp.date}</span>
  </button>
);

const Body: FC<{ exp: Experience; index: number }> = ({ exp, index }) => (
  <div className="flex flex-col gap-3 px-6 pb-7 pt-6 md:px-8">
    <div className="mb-1 flex items-center gap-2.5">
      <h3 className="text-2xl font-extrabold tracking-tight text-stone-900">
        {exp.title}
      </h3>
      {exp.date.includes("Present") && (
        <span className="rounded-full bg-green-100 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-green-700">
          Current
        </span>
      )}
    </div>
    {toBullets(exp.description).map((line) => (
      <div key={line} className="flex gap-3">
        <span
          className={`mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full ${dots[index % dots.length]}`}
        />
        <p className="text-[15px] leading-relaxed text-stone-600">{line}</p>
      </div>
    ))}
  </div>
);

const BAR = 48; // how much of each card behind the front one peeks out

const ExperienceSection: FC = () => {
  const [selected, setSelected] = useState(0);
  const measureRef = useRef<HTMLDivElement>(null);
  const [cardHeight, setCardHeight] = useState(460);

  // every card gets the height of the tallest one, so the stack never changes height so the Projects section below never moves
  useLayoutEffect(() => {
    const el = measureRef.current;
    if (!el) return;
    const update = () => {
      const heights = Array.from(el.children).map(
        (c) => (c as HTMLElement).offsetHeight,
      );
      if (heights.length) setCardHeight(Math.max(...heights));
    };
    update();
    const observer = new ResizeObserver(update);
    Array.from(el.children).forEach((c) => observer.observe(c));
    return () => observer.disconnect();
  }, []);

  // behind the front card, the rest always stay in timeline order:
  // the newest sits right behind the front, the oldest at the very back.
  const behind = experiences.map((_, i) => i).filter((i) => i !== selected);
  const backOffset = (experiences.length - 1) * BAR;

  return (
    <section
      id="experience"
      className="mx-auto w-full max-w-6xl px-4 md:px-8 py-44"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6 }}
        className="mb-12 flex flex-col gap-2.5 md:flex-row md:items-end md:justify-between"
      >
        <div className="flex flex-col gap-2.5">
          <p className="text-xs font-semibold uppercase tracking-wider text-orange-600">
            Experience
          </p>
          <h2 className="text-4xl font-extrabold tracking-tight text-stone-900">
            Where I&apos;ve shipped code
          </h2>
        </div>
        <p className="hidden text-sm text-stone-600 md:block">
          Click a title bar to bring it forward.
        </p>
      </motion.div>

      {/* desktop: depth stack */}
      <div
        className="relative hidden md:block"
        style={{ height: backOffset + cardHeight }}
      >
        {/* invisible copies used only to measure the tallest card */}
        <div
          ref={measureRef}
          aria-hidden="true"
          className="pointer-events-none invisible absolute inset-x-0 top-0"
        >
          {experiences.map((exp, i) => (
            <div
              key={exp.title}
              className="absolute inset-x-0 top-0 rounded-[22px] border border-stone-200"
            >
              <TitleBar exp={exp} index={i} />
              <Body exp={exp} index={i} />
            </div>
          ))}
        </div>

        {experiences.map((exp, i) => {
          const depth = i === selected ? 0 : behind.indexOf(i) + 1;
          const front = depth === 0;
          return (
            <div
              key={exp.title}
              className="absolute inset-x-0 transition-all duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)]"
              style={{
                top: backOffset - depth * BAR,
                zIndex: 10 - depth,
                opacity: front ? 1 : 1 - depth * 0.15,
                transform: `scale(${1 - depth * 0.05})`,
                transformOrigin: "top center",
                height: cardHeight,
              }}
            >
              <div
                className={`h-full overflow-hidden rounded-[22px] border border-stone-200 bg-white ${
                  front
                    ? "shadow-[0_30px_60px_rgba(28,25,23,0.16)]"
                    : "shadow-[0_10px_24px_rgba(28,25,23,0.08)]"
                }`}
              >
                <TitleBar
                  exp={exp}
                  index={i}
                  active={front}
                  onClick={front ? undefined : () => setSelected(i)}
                />
                <Body exp={exp} index={i} />
              </div>
            </div>
          );
        })}
      </div>

      {/* phones: a simple list, newest first */}
      <div className="flex flex-col gap-4 md:hidden">
        {experiences.map((exp, i) => (
          <div
            key={exp.title}
            className="overflow-hidden rounded-[22px] border border-stone-200 bg-white"
          >
            <TitleBar exp={exp} index={i} />
            <Body exp={exp} index={i} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default ExperienceSection;
