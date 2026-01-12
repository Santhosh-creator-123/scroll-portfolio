"use client";

import { useScroll } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ScrollCanvas } from "./scroll-canvas";
// import { Overlay } from "./overlay"; // Removed unused import

export function ScrollExperience() {
    // 4. Guard browser-only APIs - Removed to fix hook rules, hooks must run unconditionally.
    // if (typeof window === "undefined") return null;

    const containerRef = useRef<HTMLDivElement>(null);
    const [progress, setProgress] = useState(0);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    useEffect(() => {
        if (typeof window === "undefined") return;
        return scrollYProgress.onChange((latest) => {
            setProgress(latest);
        });
    }, [scrollYProgress]);

    return (
        <div ref={containerRef} className="relative h-[400vh] bg-black">
            <div className="sticky top-0 h-screen overflow-hidden">
                {/* The Canvas (Background) */}
                <ScrollCanvas scrollProgress={progress} />

                {/* The Overlay (Content) */}
                <OverlayDrivenByProgress progress={progress} />
            </div>
        </div>
    );
}

function OverlayDrivenByProgress({ progress }: { progress: number }) {
    // Helper to calculate opacity based on range
    const getOpacity = (start: number, end: number) => {
        const fade = 0.05;
        if (progress < start - fade || progress > end + fade) return 0;
        if (progress >= start && progress <= end) return 1;
        // transitions
        if (progress < start) return (progress - (start - fade)) / fade;
        if (progress > end) return 1 - (progress - end) / fade;
        return 0;
    };

    return (
        <div className="absolute inset-0 w-full h-full">
            {/* Screen 1: 0.0 - 0.2 */}
            <div
                className="absolute inset-0 flex items-center justify-center pointer-events-none transition-opacity duration-500"
                style={{ opacity: getOpacity(0.05, 0.2) }}
            >
                <div className="text-center">
                    <h1 className="text-6xl md:text-9xl font-bold tracking-tighter text-white mb-2">SANTHOSH</h1>
                    <p className="text-xl md:text-2xl text-zinc-400 uppercase tracking-[0.2em] mt-4">Full-Stack & IoT</p>
                </div>
            </div>

            {/* Screen 2: 0.35 - 0.55 */}
            <div
                className="absolute inset-0 flex items-center justify-end px-8 md:px-24 pointer-events-none transition-opacity duration-500"
                style={{ opacity: getOpacity(0.35, 0.55) }}
            >
                <div className="text-right max-w-lg">
                    <h2 className="text-5xl md:text-7xl font-bold text-white mb-4">INNOVATOR</h2>
                    <p className="text-lg md:text-xl text-zinc-300">
                        Focused on building practical skills through hands-on projects and solving real-world problems.
                    </p>
                </div>
            </div>

            {/* Screen 3: 0.7 - 0.9 */}
            <div
                className="absolute inset-0 flex items-center justify-start px-8 md:px-24 pointer-events-none transition-opacity duration-500"
                style={{ opacity: getOpacity(0.7, 0.9) }}
            >
                <div className="text-left max-w-lg">
                    <h2 className="text-5xl md:text-7xl font-bold text-white mb-4">IMPACT</h2>
                    <p className="text-lg md:text-xl text-zinc-300">
                        Contributing to sustainable, health-focused, and accessible tech solutions.
                    </p>
                </div>
            </div>
        </div>
    );
}
