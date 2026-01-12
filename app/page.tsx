"use client";

import dynamic from "next/dynamic";

const ScrollExperience = dynamic(() => import("@/components/ui/scroll-experience").then(mod => mod.ScrollExperience), {
  ssr: false
});
import { ProjectGrid } from "@/components/ui/project-grid";
import { ResumeSection } from "@/components/ui/resume-section";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white selection:bg-white selection:text-black">
      {/* 1. Cinematic Scroll Experience (400vh) */}
      <ScrollExperience />

      {/* 2. Content below the fold */}
      <div className="relative z-10 bg-black">

        {/* Resume / About */}
        <ResumeSection />

        {/* Selected Works */}
        <ProjectGrid />

        {/* Footer */}
        <footer className="py-24 border-t border-zinc-900 bg-zinc-950 text-center text-zinc-600">
          <h2 className="text-2xl font-bold text-white mb-8">Ready to Innovate?</h2>
          <div className="flex flex-col gap-2 mb-12">
            <a href="mailto:santhoshmendi369@gmail.com" className="text-white hover:text-zinc-300 transition-colors text-lg">santhoshmendi369@gmail.com</a>
            <a href="tel:7997616995" className="hover:text-zinc-300 transition-colors">7997616995</a>
          </div>

          <div className="flex justify-center gap-8 mb-8">
            <a href="https://www.linkedin.com/in/santhoshmendi" target="_blank" className="hover:text-white transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-white transition-colors">GitHub</a>
          </div>

          <p className="text-sm border-t border-zinc-900 pt-8 inline-block px-12">
            &copy; 2026 Santhosh Mendi. All rights reserved.
          </p>
        </footer>
      </div>
    </main>
  );
}
