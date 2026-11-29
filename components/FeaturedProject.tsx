import React from "react";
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
}) => {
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

      {/* iphone ss display */}
      <div className="flex justify-center items-end bg-stone-100 pt-10 md:w-[360px] overflow-hidden">
        <div className="relative w-[262px] h-[440px] rounded-t-[48px] bg-stone-900 p-[9px] pb-0 shadow-2xl">
          <img
            src={imgUrl}
            alt={`${title} app screenshot`}
            className="block h-full w-full object-cover object-top rounded-t-[39px]"
          />
          <span className="absolute left-1/2 top-[19px] h-[22px] w-[74px] -translate-x-1/2 rounded-full bg-black" />
        </div>
      </div>
    </div>
  );
};

export default FeaturedProject;
