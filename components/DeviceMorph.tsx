"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";

// one frame that reshapes itself for each product: phone, browser, browser, map.
type Shape = {
  w: number;
  h: number;
  radius: number;
  border: number;
  bg: string;
  chrome: boolean;
  url?: string;
};

type Product = {
  name: string;
  kind: string;
  line: string;
  shape: Shape;
};

const products: Product[] = [
  {
    name: "Tapstack",
    kind: "iOS app + Live Growth Dashboard",
    line: "Every stamp card and reward in one place, with balances derived from a ledger.",
    shape: {
      w: 226,
      h: 480,
      radius: 42,
      border: 9,
      bg: "#1C1917",
      chrome: false,
    },
  },
  {
    name: "AristoVLT",
    kind: "E-commerce",
    line: "A full storefront for a streetwear brand, with Stripe payments and customer accounts.",
    shape: {
      w: 540,
      h: 368,
      radius: 14,
      border: 1,
      bg: "#FFFFFF",
      chrome: true,
      url: "aristovlt.vercel.app",
    },
  },
  {
    name: "Vexilo",
    kind: "Backend",
    line: "A task queue that retries failed jobs and recovers across workers on its own.",
    shape: {
      w: 540,
      h: 340,
      radius: 14,
      border: 1,
      bg: "#FFFFFF",
      chrome: true,
      url: "vexilo · dashboard",
    },
  },
  {
    name: "Tag-N-Trac",
    kind: "IoT pipeline",
    line: "Live hardware trackers streamed onto a real-time map in under a second.",
    shape: {
      w: 440,
      h: 420,
      radius: 28,
      border: 1,
      bg: "#F5F5F4",
      chrome: false,
    },
  },
];

const STAGE_W = 560; // widest frame plus breathing room
const STAGE_H = 600; // frame area plus caption and dots
const CYCLE_MS = 2600;
const RESUME_MS = 700; // after hover ends, move on quickly instead of waiting a full cycle
const EASE = "cubic-bezier(.65,0,.25,1)";

const ROUTE = "M70 330 C120 250 150 160 230 140 S350 90 390 70";

function TrackerMap() {
  return (
    <div
      className="absolute inset-0 bg-stone-100"
      style={{
        backgroundImage: "radial-gradient(#E7E5E4 1px, transparent 1px)",
        backgroundSize: "22px 22px",
      }}
    >
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 440 420"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <path
          d="M-10 300 C90 260 120 120 230 140 S380 60 460 90"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth={18}
        />
        <path
          d="M60 -10 C80 120 200 220 210 430"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth={14}
        />
        <path
          d="M-10 60 L460 360"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth={10}
        />
        <path
          d={ROUTE}
          fill="none"
          stroke="#F97316"
          strokeWidth={4}
          strokeLinecap="round"
          strokeDasharray="2 9"
        />
        <circle cx={70} cy={330} r={7} fill="#1C1917" />
        <circle
          cx={390}
          cy={70}
          r={7}
          fill="none"
          stroke="#1C1917"
          strokeWidth={3}
        />
        <g>
          <animateMotion dur="5s" repeatCount="indefinite" path={ROUTE} />
          <circle r={16} fill="#F97316" opacity={0.2} />
          <circle r={8} fill="#EA580C" stroke="#FFFFFF" strokeWidth={3} />
        </g>
      </svg>
      <div className="absolute bottom-[18px] left-[18px] flex flex-col gap-[3px] rounded-[14px] border border-stone-200 bg-white px-3.5 py-2.5 shadow-[0_8px_20px_rgba(28,25,23,0.08)]">
        <span className="text-[13px] font-bold text-stone-900">
          Tracker 0x3F21 · in transit
        </span>
        <span className="font-mono text-[11px] text-stone-600">
          4.2°C · shock 0.1g · updated 0.4s ago
        </span>
      </div>
    </div>
  );
}

export default function DeviceMorph() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const resumed = useRef(false); // true right after the hover ends
  const [scale, setScale] = useState(1);
  const [reduceMotion, setReduceMotion] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  // shrink the whole stage to fit its column, so the frames never overflow
  useLayoutEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const fit = () => setScale(Math.min(1, el.clientWidth / STAGE_W));
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(mq.matches);
    const onChange = () => setReduceMotion(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // advance on its own unless the visitor is hovering, picked one, or prefers less motion
  useEffect(() => {
    if (paused || reduceMotion) return;
    const wait = resumed.current ? RESUME_MS : CYCLE_MS;
    resumed.current = false;
    const t = setTimeout(
      () => setActive((a) => (a + 1) % products.length),
      wait,
    );
    return () => clearTimeout(t);
  }, [active, paused, reduceMotion]);

  const pick = (i: number) => {
    setActive(i);
    setPaused(true);
    setTimeout(() => setPaused(false), 4000);
  };

  const p = products[active];
  const s = p.shape;
  const dur = reduceMotion ? "0s" : "0.65s";
  const fade = reduceMotion ? "none" : "opacity .5s ease";

  return (
    // the height comes from CSS (aspect ratio), so the hero never jumps while this measures itself
    <div
      ref={wrapRef}
      className="w-full"
      style={{ aspectRatio: `${STAGE_W} / ${STAGE_H}` }}
    >
      <div
        className="flex flex-col items-center gap-[22px]"
        style={{
          width: STAGE_W,
          height: STAGE_H,
          transform: `scale(${scale})`,
          transformOrigin: "top left",
        }}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => {
          resumed.current = true;
          setPaused(false);
        }}
      >
        <div className="flex h-[490px] w-full items-center justify-center">
          <div
            className="relative box-border overflow-hidden shadow-[0_30px_70px_rgba(28,25,23,0.18)]"
            style={{
              width: s.w,
              height: s.h,
              borderRadius: s.radius,
              border: `${s.border}px solid #1C1917`,
              background: s.bg,
              transition: `width ${dur} ${EASE}, height ${dur} ${EASE}, border-radius ${dur}, border-width ${dur}, background ${dur}`,
            }}
          >
            {/* browser chrome */}
            <div
              className="absolute inset-x-0 top-0 z-10 flex h-[30px] items-center gap-1.5 border-b border-stone-200 bg-stone-100 px-3"
              style={{ opacity: s.chrome ? 1 : 0, transition: fade }}
              aria-hidden="true"
            >
              <span className="h-[9px] w-[9px] rounded-full bg-red-400" />
              <span className="h-[9px] w-[9px] rounded-full bg-amber-400" />
              <span className="h-[9px] w-[9px] rounded-full bg-green-400" />
              <span className="ml-2.5 flex h-[18px] max-w-[260px] flex-1 items-center rounded-md border border-stone-200 bg-white px-2 font-mono text-[10px] text-stone-500">
                {s.url}
              </span>
            </div>

            <div
              className="absolute inset-0"
              style={{ opacity: active === 0 ? 1 : 0, transition: fade }}
            >
              <Image
                src="/images/tapstack/tapstack-iphone-ss.png"
                alt="Tapstack iOS app home screen"
                fill
                sizes="226px"
                className="object-cover object-top"
                priority
              />
            </div>
            <div
              className="absolute inset-x-0 bottom-0 top-[30px]"
              style={{ opacity: active === 1 ? 1 : 0, transition: fade }}
            >
              <Image
                src="/images/aristovlt/ss4.png"
                alt="AristoVLT storefront"
                fill
                sizes="540px"
                className="object-cover object-top"
              />
            </div>
            <div
              className="absolute inset-x-0 bottom-0 top-[30px]"
              style={{ opacity: active === 2 ? 1 : 0, transition: fade }}
            >
              <Image
                src="/images/vexilo/pic.png"
                alt="Vexilo task queue dashboard"
                fill
                sizes="540px"
                className="object-cover object-left-top"
              />
            </div>
            <div
              className="absolute inset-0"
              style={{ opacity: active === 3 ? 1 : 0, transition: fade }}
            >
              <TrackerMap />
            </div>
          </div>
        </div>

        <div
          className="flex flex-col items-center gap-1.5 text-center"
          aria-live="polite"
        >
          <span className="text-xl font-extrabold tracking-tight text-stone-900">
            {p.name}{" "}
            <span className="font-semibold text-stone-500">· {p.kind}</span>
          </span>
          <span className="max-w-[440px] text-sm text-stone-600">{p.line}</span>
        </div>

        <div className="flex gap-2">
          {products.map((x, i) => (
            <button
              key={x.name}
              type="button"
              onClick={() => pick(i)}
              aria-label={`Show ${x.name}`}
              aria-pressed={i === active}
              className="h-2 rounded-full transition-all duration-300"
              style={{
                width: i === active ? 26 : 8,
                background: i === active ? "#1C1917" : "#D6D3D1",
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
