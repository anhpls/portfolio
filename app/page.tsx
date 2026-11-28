"use client";

import About from "@/components/About";
import Contact from "@/components/Contact";
import ExperienceSection from "@/components/Experience";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import ThumbBar from "@/components/ThumbBar";
import { ProjectSection } from "@/components/ProjectSection";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-zinc-50">
      <Navbar />

      <div className="container mx-auto px-12 py-4">
        <Hero />
      </div>

      <About />
      <ExperienceSection />
      <ProjectSection />
      <Contact />
      <Footer />

      {/* phones only: section tabs at the bottom of the screen */}
      <ThumbBar />
    </main>
  );
}
