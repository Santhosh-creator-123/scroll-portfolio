"use client";

import { useScroll, useTransform, motion } from "framer-motion";
import { useRef, ReactNode, useState, useEffect } from "react";
import { CanvasSequence } from "./canvas-sequence";

interface StickyScrollSectionProps {
    children?: ReactNode;
    height?: string; // e.g. "300vh"
}

export function StickyScrollSection({ children, height = "400vh" }: StickyScrollSectionProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const [progress, setProgress] = useState(0);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    useEffect(() => {
        return scrollYProgress.onChange((latest) => {
            setProgress(latest);
        });
    }, [scrollYProgress]);

    return (
        <div
            ref={containerRef}
            className="relative w-full"
            style={{ height }}
        >
            <div className="sticky top-0 h-screen w-full overflow-hidden bg-black text-white">
                <CanvasSequence progress={progress} />

                {/* Progress Indicator */}
                <motion.div
                    className="absolute bottom-0 left-0 h-1 bg-white z-20"
                    style={{ width: useTransform(scrollYProgress, [0, 1], ["0%", "100%"]) }}
                />
            </div>

            {/* Overlay Content - Positioned absolutely within the tall container so it scrolls naturally */}
            <div className="absolute top-0 left-0 w-full h-full z-10 pointer-events-none">
                {children}
            </div>
        </div>
    );
}
