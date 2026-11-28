import React from "react";
import Link from "next/link";
import { CodeBracketIcon, EyeIcon } from "@heroicons/react/24/outline";

export interface ProjectCardsProps {
  title: string;
  category: string;
  tagline: string;
  tech: string[];
  highlights: string[];
  imgUrl: string;
  gitUrl: string;
  pageUrl?: string;
  imgPosition?: string;
}

const ProjectCards: React.FC<ProjectCardsProps> = ({
  title,
  category,
  tagline,
  tech,
  highlights,
  imgUrl,
  gitUrl,
  pageUrl,
  imgPosition = "center",
}) => {
  return (
    <div className="h-full flex flex-col rounded-2xl border border-stone-200 bg-white overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      {/* image with "how it works" on hover */}
      <div
        className="relative h-48 group/card"
        style={{ background: `url(${imgUrl}) ${imgPosition} / cover no-repeat` }}
      >
        <div className="absolute inset-0 flex flex-col justify-center gap-2 px-6 bg-stone-900/0 opacity-0 transition-all duration-300 group-hover/card:bg-stone-900/85 group-hover/card:opacity-100">
          <p className="text-xs font-semibold uppercase tracking-wide text-orange-300">
            How it works
          </p>
          {highlights.map((item) => (
            <p key={item} className="text-sm leading-snug text-white">
              {item}
            </p>
          ))}
        </div>
      </div>

      {/* Details */}
      <div className="flex flex-1 flex-col gap-2.5 px-5 pt-5 pb-3">
        <p className="text-xs font-semibold uppercase tracking-wide text-orange-600">
          {category}
        </p>
        <h3 className="text-xl font-bold text-stone-900">{title}</h3>
        <p className="text-sm leading-relaxed text-stone-600">{tagline}</p>
        <div className="flex flex-wrap gap-2 pt-1">
          {tech.map((t) => (
            <span
              key={t}
              className="rounded-full bg-stone-100 px-3 py-1 text-xs font-medium text-stone-600"
            >
              {t}
            </span>
          ))}
        </div>
        <div className="mt-auto flex gap-5 pt-2">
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
  );
};

export default ProjectCards;
