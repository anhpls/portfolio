"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { CodeBracketIcon, EyeIcon } from "@heroicons/react/24/outline";

export interface FeaturedProjectProps {
  title: string;
  category: string;
  tagline: string;
  tech: string[];
  highlights: string[];
  imgUrl: string;
  gitUrl: string;
  pageUrl?: string;
  logoUrl?: string; // shown instead of the title text
  demoUrl?: string; // one click sandbox
  dashUrl?: string; // web dashboard screenshot, tilted behind the phone
  moreShots?: string[]; // later screenshots, stacked behind the dashboard
}

// "currently building" card at the top of the projects section.
const FeaturedProject: React.FC<FeaturedProjectProps> = ({
  title,
  category,
  tagline,
  tech,
  highlights,
  imgUrl,
  gitUrl,
  pageUrl,
  logoUrl,
  demoUrl,
  dashUrl,
  moreShots = [],
}) => {
  // the dashboard deck: every few seconds the front screenshot goes to the back
  const shots = dashUrl ? [dashUrl, ...moreShots] : [];
  const [front, setFront] = useState(0);
  const [hover, setHover] = useState(false);
  useEffect(() => {
    if (shots.length < 2 || hover) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setFront((f) => (f + 1) % shots.length), 3200);
    return () => clearTimeout(t);
  }, [front, hover, shots.length]);

  return (
    <div className="flex flex-col md:flex-row rounded-3xl border border-stone-200 bg-white overflow-hidden">
      {/* Text */}
      <div className="flex flex-1 flex-col gap-4 p-8 md:p-11">
        <div className="flex items-center gap-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-green-500 ring-4 ring-green-100" />
          <span className="text-xs font-semibold uppercase tracking-wide text-stone-900">
            Currently in-progress
          </span>
          <span className="text-xs text-stone-500">· {category}</span>
        </div>

        <h3 className="text-4xl font-extrabold tracking-tight text-stone-900">
          {logoUrl ? (
            <img src={logoUrl} alt={title} className="h-12 w-auto md:h-14" />
          ) : (
            title
          )}
        </h3>
        <p className="max-w-xl text-base md:text-lg leading-relaxed text-stone-600">
          {tagline}
        </p>

        <div className="mt-2 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {highlights.map((item) => (
            <p
              key={item}
              className="border-t-2 border-orange-600 pt-3 text-sm md:text-[15px] leading-snug text-stone-900"
            >
              {item}
            </p>
          ))}
        </div>

        <div className="mt-2 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {tech.map((t) => (
              <span
                key={t}
                className="rounded-full bg-stone-100 px-3 py-1 text-xs font-medium text-stone-600"
              >
                {t}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap gap-5">
            {demoUrl && (
              <Link
                href={demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-stone-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-orange-600"
              >
                Try the live demo
              </Link>
            )}
            <Link
              href={gitUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 py-2 text-sm font-semibold text-stone-900 transition-colors hover:text-orange-600"
            >
              <CodeBracketIcon className="h-4 w-4" />
              Code
            </Link>
            {pageUrl && (
              <Link
                href={pageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 py-2 text-sm font-semibold text-stone-900 transition-colors hover:text-orange-600"
              >
                <EyeIcon className="h-4 w-4" />
                Live site
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* phone in front, dashboard leaning back behind it. hover swaps which one leads */}
      <div
        className="group relative h-[420px] overflow-hidden bg-stone-100 md:h-auto md:min-h-[480px] md:w-[520px] md:shrink-0"
        style={{
          perspective: 1600,
          backgroundImage: "radial-gradient(#E7E5E4 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      >
        {shots.length > 0 && (
          <div
            className="absolute left-[130px] top-14 w-[680px] transition-transform duration-[800ms] ease-[cubic-bezier(.2,.8,.2,1)] [transform:rotateY(-24deg)_rotateX(8deg)_rotateZ(1deg)] group-hover:[transform:rotateY(-4deg)_rotateX(2deg)_translateX(-100px)] motion-reduce:transition-none"
            style={{ transformStyle: "preserve-3d" }}
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
          >
            {/* every shot is a card. depth 0 is in front, the rest step back and up */}
            {shots.map((src, i) => {
              const depth = (i - front + shots.length) % shots.length;
              return (
                <div
                  key={src}
                  className={`${depth === 0 ? "relative" : "absolute inset-x-0 top-0"} overflow-hidden rounded-xl border border-stone-300 bg-white transition-all duration-700 ease-[cubic-bezier(.65,0,.25,1)]`}
                  style={{
                    transform: `translateZ(${-70 * depth}px) translateY(${-34 * depth}px)`,
                    opacity: depth > 2 ? 0 : 1 - depth * 0.15,
                    zIndex: shots.length - depth,
                    boxShadow: depth === 0 ? "-30px 40px 80px rgba(28,25,23,0.22)" : "0 20px 40px rgba(28,25,23,0.08)",
                  }}
                >
                  <div className="flex h-6 items-center gap-1.5 border-b border-stone-200 bg-stone-100 px-2.5" aria-hidden="true">
                    <span className="h-2 w-2 rounded-full bg-red-400" />
                    <span className="h-2 w-2 rounded-full bg-amber-400" />
                    <span className="h-2 w-2 rounded-full bg-green-400" />
                    <span className="ml-1.5 font-mono text-[9px] text-stone-500">jointapstack.vercel.app</span>
                  </div>
                  <img
                    src={src}
                    alt={depth === 0 ? `${title} owner dashboard` : ""}
                    className="block aspect-[3330/1982] w-full object-cover object-left-top"
                  />
                </div>
              );
            })}
          </div>
        )}

        {/* dots to jump between dashboard shots */}
        {shots.length > 1 && (
          <div className="absolute bottom-4 right-5 z-20 flex gap-1.5">
            {shots.map((src, i) => (
              <button
                key={src}
                type="button"
                aria-label={`Show screenshot ${i + 1}`}
                aria-pressed={i === front}
                onClick={() => setFront(i)}
                className="h-2 rounded-full transition-all duration-300"
                style={{ width: i === front ? 22 : 8, background: i === front ? "#1C1917" : "#D6D3D1" }}
              />
            ))}
          </div>
        )}

        <div className="absolute bottom-[-40px] left-8 z-10 h-[470px] w-[230px] rounded-[40px] bg-stone-900 p-2 shadow-[0_30px_60px_rgba(28,25,23,0.3)] transition-transform duration-[800ms] ease-[cubic-bezier(.2,.8,.2,1)] group-hover:-translate-x-[150px] group-hover:-rotate-[4deg] motion-reduce:transition-none">
          <img
            src={imgUrl}
            alt={`${title} app screenshot`}
            className="block h-full w-full rounded-[32px] object-cover object-top"
          />
          <span className="absolute left-1/2 top-[18px] h-5 w-[66px] -translate-x-1/2 rounded-full bg-black" />
        </div>
      </div>
    </div>
  );
};

export default FeaturedProject;
