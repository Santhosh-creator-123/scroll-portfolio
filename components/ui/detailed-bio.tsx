"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function DetailedBio() {
    const [isExpanded, setIsExpanded] = useState(false);
    const [activeTab, setActiveTab] = useState<"skills" | "journey" | "connect">("skills");

    return (
        <section id="about" className="py-32 px-4 bg-black text-white relative overflow-hidden min-h-[80vh] flex flex-col justify-center">

            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-20">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-900/30 rounded-full blur-3xl mix-blend-screen animate-pulse" />
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-900/30 rounded-full blur-3xl mix-blend-screen animate-pulse" style={{ animationDelay: "2s" }} />
            </div>

            <div className="max-w-6xl mx-auto text-center relative z-10">

                {/* Badge */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="inline-block"
                >
                    <div className="px-5 py-2 rounded-full border border-zinc-800 bg-zinc-900/80 backdrop-blur-md text-sm font-medium text-zinc-300 uppercase tracking-widest mb-8 shadow-lg shadow-purple-900/20">
                        Sanothosh Mendi &bull; 2026
                    </div>
                </motion.div>

                {/* Main Headline */}
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="text-5xl md:text-8xl font-bold leading-tight tracking-tight mb-8"
                >
                    Engineer. Inventor. <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-indigo-400 to-white">
                        Problem Solver.
                    </span>
                </motion.h2>

                {/* Introduction */}
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="text-lg md:text-2xl text-zinc-400 max-w-3xl mx-auto leading-relaxed mb-12"
                >
                    Merging <strong className="text-white">Full-Stack Development</strong> with <strong className="text-white">IoT Hardware</strong> to build solutions that matter.
                    From robotics to accessible tech, I design for impact.
                </motion.p>

                {/* Interaction Trigger */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                >
                    <button
                        onClick={() => setIsExpanded(!isExpanded)}
                        className="group relative inline-flex items-center gap-3 px-8 py-4 bg-white text-black rounded-full font-bold text-lg tracking-wide hover:bg-zinc-200 transition-colors"
                    >
                        {isExpanded ? "Close Details" : "Explore My World"}
                        <svg
                            className={`w-5 h-5 transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`}
                            fill="none" stroke="currentColor" viewBox="0 0 24 24"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                    </button>
                    <p className="mt-4 text-xs text-zinc-600 uppercase tracking-widest">
                        {isExpanded ? "Click to collapse" : "Click to reveal stats & stack"}
                    </p>
                </motion.div>

            </div>

            {/* EXPANDABLE SECTION */}
            <AnimatePresence>
                {isExpanded && (
                    <motion.div
                        initial={{ opacity: 0, height: 0, marginTop: 0 }}
                        animate={{ opacity: 1, height: "auto", marginTop: 64 }}
                        exit={{ opacity: 0, height: 0, marginTop: 0 }}
                        transition={{ duration: 0.5, ease: "easeInOut" }}
                        className="overflow-hidden w-full max-w-6xl mx-auto"
                    >
                        <div className="bg-zinc-900/40 border border-white/10 backdrop-blur-xl rounded-3xl p-6 md:p-12">

                            {/* Navigation Tabs */}
                            <div className="flex flex-wrap justify-center gap-4 mb-12">
                                {(['skills', 'journey', 'connect'] as const).map((tab) => (
                                    <button
                                        key={tab}
                                        onClick={() => setActiveTab(tab)}
                                        className={`px-6 py-2 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-300 ${activeTab === tab
                                            ? "bg-purple-600 text-white shadow-lg shadow-purple-600/25 scale-105"
                                            : "bg-black/50 text-zinc-500 hover:bg-zinc-800 hover:text-white"
                                            }`}
                                    >
                                        {tab}
                                    </button>
                                ))}
                            </div>

                            {/* Content Area */}
                            <div className="min-h-[300px]">
                                <AnimatePresence mode="wait">
                                    {activeTab === 'skills' && (
                                        <motion.div
                                            key="skills"
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: 20 }}
                                            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                                        >
                                            <DetailCard title="Programming" items={["Python", "C"]} delay={0} />
                                            <DetailCard title="Frontend" items={["HTML", "CSS", "JavaScript"]} delay={0.1} />
                                            <DetailCard title="Backend" items={["Node.js", "Express.js", "PostgreSQL"]} delay={0.2} />
                                            <DetailCard title="Hardware / IoT" items={["ESP32", "Arduino", "MicroPython"]} delay={0.3} />
                                            <DetailCard title="Tools" items={["Git", "VS Code", "Linux", "Firebase", "Arduino IDE", "Thonny IDE"]} delay={0.4} />
                                            <DetailCard title="Soft Skills" items={["Communication", "Decision Making", "Project Management", "Public Speaking"]} delay={0.5} />
                                        </motion.div>
                                    )}

                                    {activeTab === 'journey' && (
                                        <motion.div
                                            key="journey"
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: 20 }}
                                            className="space-y-8 text-left max-w-3xl mx-auto"
                                        >
                                            <TimelineItem year="2026" title="B.Tech in ECE" subtitle="Gayatri Vidya Parishad" desc="Specializing in Electronics and Communication, focusing on bridging hardware with software interfaces." />
                                            <TimelineItem year="2024" title="IoT Innovator" subtitle="Smart Solutions" desc="Developed 'Vandrenser' and 'Rag Rover', winning accolades for sustainable impact." />
                                            <TimelineItem year="2023" title="Full Stack Journey" subtitle="Self-Taught" desc="Started building complex web applications to visualize hardware data." />
                                        </motion.div>
                                    )}

                                    {activeTab === 'connect' && (
                                        <motion.div
                                            key="connect"
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: 20 }}
                                            className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto"
                                        >
                                            <div className="p-8 bg-black/40 rounded-2xl border border-zinc-800 hover:border-purple-500/50 transition-colors group">
                                                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-purple-400 transition-colors">Collaboration</h3>
                                                <p className="text-zinc-400 mb-6">Open for freelance projects, hackathons, and long-term roles in IoT & Web Dev.</p>
                                                <a href="mailto:santhoshmendi369@gmail.com" className="text-white underline underline-offset-4 decoration-purple-500 hover:decoration-2">santhoshmendi369@gmail.com</a>
                                            </div>
                                            <div className="p-8 bg-black/40 rounded-2xl border border-zinc-800 hover:border-indigo-500/50 transition-colors group">
                                                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-indigo-400 transition-colors">Socials</h3>
                                                <div className="flex flex-col gap-3">
                                                    <SocialLink name="LinkedIn" />
                                                    <SocialLink name="GitHub" />
                                                    <SocialLink name="Twitter / X" />
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>

                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

        </section>
    );
}

function DetailCard({ title, items, delay }: { title: string, items: string[], delay: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay }}
            className="p-6 bg-black/60 rounded-xl border border-zinc-800/50 hover:border-zinc-700 hover:bg-zinc-900/50 transition-all duration-300"
        >
            <h4 className="text-xl font-bold text-white mb-4 border-b border-zinc-800 pb-2">{title}</h4>
            <ul className="space-y-2">
                {items.map((item, i) => (
                    <li key={i} className="flex items-center text-zinc-400">
                        <span className="w-1.5 h-1.5 bg-purple-500 rounded-full mr-2" />
                        {item}
                    </li>
                ))}
            </ul>
        </motion.div>
    )
}

function TimelineItem({ year, title, subtitle, desc }: { year: string, title: string, subtitle: string, desc: string }) {
    return (
        <div className="flex gap-6 group">
            <div className="flex-shrink-0 w-24 pt-1 text-right">
                <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-indigo-500">{year}</span>
            </div>
            <div className="border-l-2 border-zinc-800 pl-6 pb-2 group-hover:border-purple-500/50 transition-colors">
                <h4 className="text-xl font-bold text-white">{title}</h4>
                <p className="text-sm text-zinc-500 mb-2 uppercase tracking-wide">{subtitle}</p>
                <p className="text-zinc-400">{desc}</p>
            </div>
        </div>
    )
}

function SocialLink({ name }: { name: string }) {
    return (
        <a href="#" className="flex items-center justify-between p-3 bg-zinc-900/50 rounded-lg hover:bg-zinc-800 transition-colors group">
            <span className="text-zinc-300 group-hover:text-white">{name}</span>
            <svg className="w-4 h-4 text-zinc-600 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
        </a>
    )
}
