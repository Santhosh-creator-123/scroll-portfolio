"use client";

import dynamic from "next/dynamic";
import { FloatingNav } from "@/components/ui/floating-nav";
import { FeatureAbout } from "@/components/ui/feature-about";
import { ModernProjectCard } from "@/components/ui/modern-project-card";

// Dynamic import for ScrollExperience to disable SSR
const ScrollExperience = dynamic(() => import("@/components/ui/scroll-experience").then(mod => mod.ScrollExperience), {
  ssr: false
});

const projects = [
  {
    title: "Vandrenser",
    category: "Web Platform",
    desc: "A web platform showcasing copper marriage cards that purify water.",
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "Rag Rover",
    category: "Robotics",
    desc: "Remote-controlled waste-picking rover with camera, LEDs, and gripper arm.",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "Smart Calorie Tracker",
    category: "IoT Device",
    desc: "Motion-sensor based device tracking calories burned using MicroPython.",
    image: "/projects/smart-calorie.jpg",
  },
  {
    title: "EEG Appliance Control",
    category: "BCI System",
    desc: "Brainwave-based appliance control for paralyzed individuals.",
    image: "/projects/eeg-control.jpg",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white selection:bg-purple-500 selection:text-white pb-20">

      {/* 1. Navigation (Optional, but user liked the 'Sameer' style, keeping it makes it hybrid premium) */}
      <FloatingNav />

      {/* 2. ScrollTelling Hero (Restored) */}
      <ScrollExperience />

      {/* 3. Modern About Section (From Sameer Style) */}
      <div className="relative z-10 bg-black">
        <FeatureAbout />

        {/* 4. Modern Project Grid (From Sameer Style) */}
        <section id="projects" className="py-24 px-4 bg-black">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-sm font-bold uppercase tracking-widest text-zinc-500 mb-12 ml-4">Selected Works</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project, idx) => (
                <ModernProjectCard
                  key={idx}
                  index={idx}
                  {...project}
                />
              ))}
            </div>
          </div>
        </section>

        {/* 5. Footer */}
        <footer id="contact" className="py-24 border-t border-white/5 bg-black text-center">
          <h2 className="text-3xl font-bold text-white mb-8">Let's Build the Future.</h2>
          <a href="mailto:santhoshmendi369@gmail.com" className="text-zinc-400 hover:text-white transition-colors text-lg">santhoshmendi369@gmail.com</a>
          <p className="mt-8 text-sm text-zinc-700">
            &copy; 2026 Santhosh Mendi.
          </p>
        </footer>
      </div>

    </main>
  );
}
