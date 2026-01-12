"use client";

import { motion } from "framer-motion";

export function FeatureAbout() {
    return (
        <section id="about" className="py-32 px-4 bg-black text-white relative overflow-hidden">

            <div className="max-w-6xl mx-auto text-center">

                {/* Badge */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="inline-block"
                >
                    <div className="px-5 py-2 rounded-full border border-zinc-800 bg-zinc-900 text-sm font-medium text-zinc-300 uppercase tracking-widest mb-12">
                        Founder @ Innovation Lab
                    </div>
                </motion.div>

                {/* Main Headline */}
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="text-4xl md:text-7xl font-bold leading-tight tracking-tight mb-12"
                >
                    Hardware-Powered Innovation <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-indigo-500">
                        as a Service.
                    </span>
                </motion.h2>

                {/* Description Text */}
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                    className="text-lg md:text-2xl text-zinc-400 max-w-4xl mx-auto leading-relaxed"
                >
                    Not just a developer. I engineer full-stack systems and architect <strong className="text-white">IoT solutions</strong>,
                    <strong className="text-white"> custom hardware</strong>, and <strong className="text-white">real-world applications</strong> that drive tangible impact.
                </motion.p>
            </div>

            {/* Stats / Skills Grid */}
            <div className="max-w-6xl mx-auto mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                <SkillCard title="B.Tech ECE" subtitle="Gayatri Vidya Parishad" />
                <SkillCard title="IoT & Embedded" subtitle="Robotics & BCI" />
                <SkillCard title="Full Stack" subtitle="Modern Web Ecosystem" />
            </div>

        </section>
    );
}

function SkillCard({ title, subtitle }: { title: string, subtitle: string }) {
    return (
        <div className="p-8 rounded-3xl bg-zinc-900/50 border border-white/5 backdrop-blur-sm">
            <h3 className="text-2xl font-bold text-white mb-2">{title}</h3>
            <p className="text-zinc-500">{subtitle}</p>
        </div>
    )
}
