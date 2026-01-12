"use client";

import { motion } from "framer-motion";

export function StyleHero() {
    return (
        <div id="home" className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-black">

            {/* Background Gradient Spotlights */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-purple-900/30 rounded-full blur-[120px] pointer-events-none mix-blend-screen" />
            <div className="absolute top-1/3 left-1/3 w-[600px] h-[400px] bg-indigo-900/20 rounded-full blur-[100px] pointer-events-none mix-blend-screen" />

            {/* Main Content */}
            <div className="relative z-10 text-center px-4">

                {/* Pill Badge */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-purple-500/30 bg-purple-950/30 mb-8"
                >
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                    </span>
                    <span className="text-xs font-semibold tracking-wide text-purple-200 uppercase">Available for work</span>
                </motion.div>

                {/* Big Text Name */}
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-[12vw] md:text-[150px] font-bold leading-none tracking-tighter text-white drop-shadow-2xl"
                    style={{ fontFamily: 'var(--font-geist-sans)' }} // Ensure bold sans
                >
                    Santhosh<span className="text-purple-500">.</span>
                </motion.h1>

                {/* Subtitle / Role */}
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="mt-6 text-xl md:text-2xl text-zinc-400 font-light tracking-wide"
                >
                    Full-Stack & IoT Developer
                </motion.p>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.8 }}
                    className="mt-12 opacity-50 animate-bounce"
                >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M7 13L12 18L17 13M7 6L12 11L17 6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </motion.div>

            </div>
        </div>
    );
}
