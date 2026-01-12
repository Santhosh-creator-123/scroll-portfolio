"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const projects = [
    {
        title: "Vandrenser",
        category: "Eco-Friendly Platform",
        desc: "A web platform showcasing copper marriage cards that purify water. Features secure checkout, customization, and customer feedback.",
        image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=800&auto=format&fit=crop", // Copper/Water theme
    },
    {
        title: "Rag Rover",
        category: "IoT Robotics",
        desc: "Remote-controlled waste-picking rover with camera, LEDs, and gripper arm. Improves safety and hygiene in waste collection.",
        image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=800&auto=format&fit=crop", // Robot theme
    },
    {
        title: "Smart Calorie Tracker",
        category: "Raspberry Pi & IoT",
        desc: "Motion-sensor based device tracking calories burned. Uses MicroPython and LED indicators for daily activity awareness.",
        image: "/projects/smart-calorie.jpg",
    },
    {
        title: "EEG Appliance Control",
        category: "BCI & Automation",
        desc: "Brainwave-based appliance control for paralyzed individuals using BioAmp EXG Pill, ESP32, and MATLAB.",
        image: "/projects/eeg-control.jpg",
    },
];

export function ProjectGrid() {
    return (
        <section className="py-24 px-4 bg-black text-white">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16 text-center"
                >
                    <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4">Selected Projects</h2>
                    <p className="text-zinc-500 uppercase tracking-widest text-sm">Hardware meets Software</p>
                </motion.div>


                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group relative h-[400px] overflow-hidden rounded-2xl bg-zinc-900 cursor-pointer border border-zinc-800"
                        >
                            {/* Image */}
                            <Image
                                src={project.image}
                                alt={project.title}
                                fill
                                className="object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-700"
                            />

                            {/* Content Overlay */}
                            <div className="absolute bottom-0 left-0 p-8 z-10 w-full bg-gradient-to-t from-black via-black/80 to-transparent pt-32">
                                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                    <p className="text-yellow-500 text-xs font-bold uppercase tracking-wider mb-2">{project.category}</p>
                                    <h3 className="text-3xl font-bold text-white mb-3">{project.title}</h3>
                                    <p className="text-zinc-400 text-sm line-clamp-3 group-hover:text-zinc-300 transition-colors">
                                        {project.desc}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
