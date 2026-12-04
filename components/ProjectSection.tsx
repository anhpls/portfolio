"use client";
import React from "react";
import { motion } from "framer-motion";
import ProjectCards, { ProjectCardsProps } from "./ProjectCards";
import FeaturedProject, { FeaturedProjectProps } from "./FeaturedProject";
import UnderTheHood from "./UnderTheHood";

// what i'm working on right now
const featured: FeaturedProjectProps = {
  title: "Tapstack",
  logoUrl: "/images/tapstack/tapstack-tap-peach-day-wordmark.svg",
  category: "iOS App & Live Growth Dashboard",
  tagline:
    "One stack for every loyalty card you carry, from every shop, even the paper punch cards. Shops join with no app of their own to build and get a live dashboard that runs their promos and plans tomorrow overnight.",
  tech: ["SwiftUI", "Next.js", "PostgreSQL", "Supabase"],
  highlights: [
    "An overnight planner that learns each shop's patterns and tunes future promos to what actually brings people back.",
    "A live dashboard where every stamp, reward and offer used at the counter appears the moment it happens.",
    "Scan a paper punch card with the iPhone camera and its stamps move into the app, checked by the shop before they count.",
  ],
  imgUrl: "/images/tapstack/tapstack-iphone-ss.png",
  dashUrl: "/images/tapstack/dash-overview.png",
  moreShots: [
    "/images/tapstack/poster-studio.png",
    "/images/tapstack/counter.png",
  ],
  gitUrl: "https://github.com/anhpls/tapstack",
  // pageUrl: "https://jointapstack.vercel.app/login",
  demoUrl: "https://jointapstack.vercel.app/login",
};

const projects: (ProjectCardsProps & { id: number })[] = [
  {
    id: 1,
    title: "Vexilo",
    category: "Backend",
    tagline: "A task queue that recovers from failure on its own.",
    tech: ["FastAPI", "Redis", "PostgreSQL"],
    highlights: [
      "Automatic retries for failed jobs",
      "Failure recovery across workers",
      "Live monitoring of every task",
    ],
    imgUrl: "/images/vexilo/pic.png",
    gitUrl: "https://github.com/anhpls/vexilo",
  },
  {
    id: 2,
    title: "AristoVLT",
    category: "Web",
    tagline: "A full e-commerce platform for a high end streetwear brand.",
    tech: ["Next.js", "Stripe", "Supabase"],
    highlights: [
      "Stripe payments and customer accounts",
      "Dynamic product pages",
      "Automated order emails",
    ],
    imgUrl: "/images/aristovlt/ss4.png",
    imgPosition: "center",
    gitUrl: "https://github.com/anhpls/aristovlt",
    pageUrl: "https://aristovlt.vercel.app/",
  },
  {
    id: 3,
    title: "RecipeBook",
    category: "Web",
    tagline: "Save, organize and browse recipes in one clean place.",
    tech: ["JavaScript", "HTML", "CSS"],
    highlights: [
      "Ingredient lists and step-by-step views",
      "Fast search across saved recipes",
      "Clean, focused reading layout",
    ],
    imgUrl: "/images/recipebook/ss2.png",
    imgPosition: "center",
    gitUrl: "https://github.com/anhpls/recipebook",
    pageUrl: "https://anhpls.github.io/recipebook/",
  },
  {
    id: 4,
    title: "MichelinCatStar",
    category: "Game",
    tagline: "An idle RPG where chef cats cook their way up.",
    tech: ["Game design", "Idle systems"],
    highlights: [
      "Battles for rare ingredients",
      "Crafting and kitchen upgrades",
      "Offline progress across themed maps",
    ],
    imgUrl: "/images/meowstrycatstar/1.PNG",
    imgPosition: "center",
    gitUrl: "https://github.com/anhpls/michelincatstar",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

// stagger more projects cards
const gridVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

const gridCardVariants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export const ProjectSection = () => {
  return (
    <div
      className="lg:mt-20 mt-10 pt-10 pb-16 md:pb-24 px-4 md:px-16 lg:px-24 bg-zinc-50"
      id="projects"
    >
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.8 }}
        className="text-3xl font-bold text-center mb-10"
      >
        See What I&apos;m Building
      </motion.h2>

      {/* featured: what im working on now */}
      <motion.div
        variants={cardVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
      >
        <FeaturedProject {...featured} />
      </motion.div>

      {/* everything else */}
      <h3 className="mt-5 md:mt-10 mb-5 text-sm font-semibold uppercase tracking-wide text-stone-500">
        More projects
      </h3>
      <motion.div
        className="grid gap-6 md:grid-cols-2 xl:grid-cols-4"
        variants={gridVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
      >
        {projects.map(({ id, ...project }) => (
          <motion.div key={id} variants={gridCardVariants} className="h-full">
            <ProjectCards {...project} />
          </motion.div>
        ))}
      </motion.div>

      {/* under the hood: how each project is built */}
      <motion.div
        variants={cardVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.25 }}
      >
        <UnderTheHood />
      </motion.div>
    </div>
  );
};
