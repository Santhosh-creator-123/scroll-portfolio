"use client";

import { motion } from "framer-motion";

export function ResumeSection() {
    return (
        <section className="bg-black text-white py-24 px-4 border-t border-zinc-900">
            <div className="max-w-4xl mx-auto space-y-24">

                {/* Profile */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center"
                >
                    <h2 className="text-sm font-bold uppercase tracking-widest text-zinc-500 mb-4">Profile</h2>
                    <p className="text-2xl md:text-3xl font-light leading-relaxed text-zinc-300">
                        B.Tech student with interest in Full-Stack Development and IoT.
                        Focused on building practical skills through hands-on projects,
                        solving real-world problems, and contributing to impactful tech solutions.
                    </p>
                </motion.div>

                {/* Education */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <h3 className="text-xl font-bold text-zinc-500 uppercase tracking-widest md:col-span-1">Education</h3>
                    <div className="md:col-span-3 space-y-12">
                        <ResumeItem
                            title="B.Tech in ECE"
                            org="Gayatri Vidya Parishad College of Engineering(A)"
                            date="2022 – 2026"
                            detail="CGPA: 7.8"
                        />
                        <ResumeItem
                            title="Intermediate (MPC)"
                            org="Aditya Junior College"
                            date="2020 – 2022"
                            detail="Percentage: 72%"
                        />
                        <ResumeItem
                            title="SSC"
                            org="Vaidhin Public School"
                            date="2019 – 2020"
                            detail="Percentage: 82%"
                        />
                    </div>
                </div>

                {/* Skills */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <h3 className="text-xl font-bold text-zinc-500 uppercase tracking-widest md:col-span-1">Skills</h3>
                    <div className="md:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                            <h4 className="text-white font-semibold mb-4 text-lg">Programming & Soft Skills</h4>
                            <ul className="space-y-2 text-zinc-400">
                                <li>C, Python</li>
                                <li>Communication, Time Management, Problem Solving</li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-white font-semibold mb-4 text-lg">Web Technologies</h4>
                            <ul className="space-y-2 text-zinc-400">
                                <li>HTML, CSS, JavaScript (Frontend)</li>
                                <li>Node.js, Express.js (Backend)</li>
                                <li>PostgreSQL (Database)</li>
                                <li>React.js (Library)</li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Certificates */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <h3 className="text-xl font-bold text-zinc-500 uppercase tracking-widest md:col-span-1">Certificates</h3>
                    <div className="md:col-span-3 space-y-6">
                        <CertificateItem
                            title="Internship Certificate – IIoT"
                            org="NIT Warangal"
                            year="2025"
                        />
                        <CertificateItem
                            title="Hackathon Certificate – Vandrenser Project"
                            org="SRKR Bhimavaram"
                            year="2023"
                        />
                        <CertificateItem
                            title="Hackathon Certificate – IoT"
                            org="ANITTS college"
                            year="2023"
                        />
                        <CertificateItem
                            title="Participation Certificate – Generated AI Mastermind Program"
                            org="Outskill"
                            year="2025"
                        />
                    </div>
                </div>

            </div>
        </section>
    );
}

function ResumeItem({ title, org, date, detail }: { title: string, org: string, date: string, detail?: string }) {
    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="border-l-2 border-zinc-800 pl-6 relative"
        >
            <div className="absolute w-3 h-3 bg-zinc-800 rounded-full -left-[7px] top-1.5" />
            <h4 className="text-2xl font-bold text-white mb-1">{title}</h4>
            <p className="text-lg text-zinc-400 mb-1">{org}</p>
            <div className="flex justify-between items-center text-sm text-zinc-500 uppercase tracking-wider font-mono">
                <span>{date}</span>
                {detail && <span>{detail}</span>}
            </div>
        </motion.div>
    )
}

function CertificateItem({ title, org, year }: { title: string, org: string, year: string }) {
    return (
        <div className="flex flex-col md:flex-row md:items-center justify-between py-4 border-b border-zinc-900 group cursor-default">
            <div>
                <h4 className="text-lg text-zinc-200 group-hover:text-white transition-colors">{title}</h4>
                <p className="text-sm text-zinc-500">{org}</p>
            </div>
            <span className="text-zinc-600 font-mono text-sm mt-2 md:mt-0">{year}</span>
        </div>
    )
}
