"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

// "under the hood"; each project's stack as exploded 3D layers, top layer first.
const projects = [
  {
    name: "Tapstack",
    layers: [
      ["SwiftUI app", "wallet, offers, VisionKit paper card scanning"],
      ["Next.js dashboard", "realtime counter, receipt OCR, AI agent with tool calls"],
      ["Postgres", "append-only ledger, 56 functions, RLS on 25 tables"],
      ["Supabase + pg_cron", "auth, storage, realtime, Night Shift every night"],
    ],
  },
  {
    name: "Vexilo",
    layers: [
      ["Dashboard", "live monitoring of every task"],
      ["FastAPI", "jobs API, priorities"],
      ["Redis", "queues, retries, dead-letter queue"],
      ["Workers + Postgres", "failure recovery, job history"],
    ],
  },
  // {
  //   name: "Tag-N-Trac",
  //   layers: [
  //     ["Dashboard", "Next.js, real-time tracker updates"],
  //     ["Supabase", "realtime telemetry tables"],
  //     ["n8n", "webhook ingestion, normalization"],
  //     ["ESP32 firmware", "BLE + WiFi device sync"],
  //   ],
  // },
  {
    name: "AristoVLT",
    layers: [
      ["Storefront", "Next.js, dynamic product pages"],
      ["Stripe", "checkout, payments, webhooks"],
      ["Supabase", "accounts, orders"],
      ["Vercel + email", "hosting, order automation"],
    ],
  },
] as const;

const swatches = [
  "bg-orange-500",
  "bg-stone-500",
  "bg-green-600",
  "bg-blue-600",
];

const CLOSED = 14; // px between layers when stacked
const OPEN = 74; // px between layers when spread
const LIFT = 16; // extra lift on the highlighted layer

export default function UnderTheHood() {
  const [proj, setProj] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const [auto, setAuto] = useState(0);
  const reduceMotion = useReducedMotion();

  const layers = projects[proj].layers;
  const active = hovered ?? auto;

  // walk through the layers on its own until someone hovers one
  useEffect(() => {
    if (hovered !== null || reduceMotion) return;
    const t = setInterval(() => setAuto((a) => (a + 1) % layers.length), 1700);
    return () => clearInterval(t);
  }, [hovered, reduceMotion, layers.length]);

  const pickProject = (i: number) => {
    setProj(i);
    setAuto(0);
    setHovered(null);
  };

  return (
    <div className="mt-8 md:mt-10 grid grid-cols-1 overflow-hidden rounded-3xl border border-stone-200 bg-white lg:grid-cols-2">
      {/* the stack */}
      <div
        className="flex h-[340px] items-center justify-center border-b border-stone-200 bg-stone-50 sm:h-[420px] lg:border-b-0 lg:border-r"
        style={{
          perspective: 1400,
          backgroundImage: "radial-gradient(#E7E5E4 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
        aria-hidden="true"
      >
        <div
          className="relative h-[190px] w-[190px] sm:h-[240px] sm:w-[240px]"
          style={{
            transformStyle: "preserve-3d",
            transform: "rotateX(58deg) rotateZ(-40deg) translateZ(-60px)",
          }}
        >
          {/* bottom layer first so the top layer paints last */}
          {layers
            .map((layer, i) => ({ layer, i, depth: layers.length - 1 - i }))
            .reverse()
            .map(({ layer, i, depth }) => {
              const on = active === i;
              return (
                <motion.div
                  key={`${proj}-${layer[0]}`}
                  className="absolute inset-0"
                  style={{ transformStyle: "preserve-3d" }}
                  initial={{ z: depth * CLOSED }}
                  animate={
                    reduceMotion
                      ? { z: depth * 44 }
                      : { z: [depth * CLOSED, depth * OPEN] }
                  }
                  transition={
                    reduceMotion
                      ? { duration: 0 }
                      : {
                          duration: 2.8,
                          ease: "easeInOut",
                          repeat: Infinity,
                          repeatType: "mirror",
                        }
                  }
                >
                  <div
                    onMouseEnter={() => setHovered(i)}
                    onMouseLeave={() => setHovered(null)}
                    className={`absolute inset-0 flex cursor-pointer items-end rounded-[22px] border-[1.5px] p-4 transition-all duration-500 ${
                      on
                        ? "border-orange-400 bg-orange-50/95 shadow-[0_30px_50px_rgba(234,88,12,0.18)]"
                        : "border-stone-300 bg-white/90 shadow-[0_18px_30px_rgba(28,25,23,0.08)]"
                    }`}
                    style={{ transform: `translateZ(${on ? LIFT : 0}px)` }}
                  >
                    <span
                      className={`font-mono text-xs font-semibold sm:text-[13px] ${
                        on ? "text-orange-700" : "text-stone-600"
                      }`}
                    >
                      {layer[0]}
                    </span>
                  </div>
                </motion.div>
              );
            })}
        </div>
      </div>

      {/* tabs and layer list */}
      <div className="flex flex-col gap-5 p-8 md:p-11">
        <p className="text-xs font-semibold uppercase tracking-wider text-orange-600">
          Under the hood
        </p>
        <h3 className="text-2xl font-extrabold tracking-tight text-stone-900 md:text-[28px]">
          How each one is built
        </h3>

        <div
          className="flex flex-wrap gap-1.5"
          role="tablist"
          aria-label="Projects"
        >
          {projects.map((p, i) => (
            <button
              key={p.name}
              type="button"
              role="tab"
              aria-selected={i === proj}
              onClick={() => pickProject(i)}
              className={`h-9 rounded-full border px-3.5 text-[13px] font-bold transition-colors ${
                i === proj
                  ? "border-stone-900 bg-stone-900 text-white"
                  : "border-stone-200 bg-white text-stone-900 hover:border-stone-900"
              }`}
            >
              {p.name}
            </button>
          ))}
        </div>

        <ul className="flex flex-col gap-1.5">
          {layers.map((layer, i) => {
            const on = active === i;
            return (
              <li key={`${proj}-${layer[0]}`}>
                <button
                  type="button"
                  onMouseEnter={() => setHovered(i)}
                  onMouseLeave={() => setHovered(null)}
                  onFocus={() => setHovered(i)}
                  onBlur={() => setHovered(null)}
                  className={`flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-left transition-colors ${
                    on
                      ? "border-orange-300 bg-orange-50"
                      : "border-stone-200 bg-white"
                  }`}
                >
                  <span
                    className={`h-2.5 w-2.5 shrink-0 rounded-[3px] ${swatches[i]}`}
                  />
                  <span className="w-32 shrink-0 text-sm font-bold text-stone-900 sm:w-36">
                    {layer[0]}
                  </span>
                  <span className="text-[13px] leading-snug text-stone-600">
                    {layer[1]}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
