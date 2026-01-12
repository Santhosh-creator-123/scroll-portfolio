"use client";

import { motion } from "framer-motion";

export function Overlay() {
    return (
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
            {/* Section 1: Intro (starts visible, fades out) */}
            <section className="h-screen flex flex-col items-center justify-center p-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                    className="text-center"
                >
                    <h1 className="text-6xl md:text-8xl font-bold tracking-tighter text-white mb-6">
                        SANTHOSH MENDI
                    </h1>
                    <p className="text-xl text-zinc-400 max-w-lg mx-auto uppercase tracking-widest">
                        Full-Stack & IoT Developer
                    </p>
                </motion.div>
            </section>

            {/* Spacer for scroll pacing */}
            <div className="h-screen" />

            {/* Section 2: Details */}
            <section className="h-screen flex items-center justify-end p-12 md:p-24">
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-right max-w-md"
                >
                    <h2 className="text-5xl font-bold text-white mb-4">Innovator</h2>
                    <p className="text-lg text-zinc-300">
                        Bridging the gap between software and hardware.
                    </p>
                </motion.div>
            </section>

            {/* Spacer */}
            <div className="h-screen" />

            {/* Section 3: Final */}
            <section className="h-screen flex items-center justify-start p-12 md:p-24">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    className="text-left max-w-md"
                >
                    <h2 className="text-5xl font-bold text-white mb-4">Solutions</h2>
                    <p className="text-lg text-zinc-300">
                        Solving real-world problems with impactful tech.
                    </p>
                </motion.div>
            </section>
        </div>
    );
}
