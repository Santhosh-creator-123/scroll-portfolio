"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

interface ModernProjectCardProps {
    title: string;
    category: string;
    desc: string;
    image: string;
    index: number;
}

export function ModernProjectCard({ title, category, desc, image, index }: ModernProjectCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group relative flex flex-col justify-between h-[450px] w-full bg-zinc-900 rounded-3xl overflow-hidden hover:bg-zinc-800 transition-colors duration-500 border border-white/5"
        >
            {/* Content Top */}
            <div className="p-8 z-20">
                <div className="flex justify-between items-start mb-4">
                    <span className="text-xs font-bold text-purple-400 uppercase tracking-widest">{category}</span>
                    <div className="p-2 bg-white/5 rounded-full group-hover:bg-white/20 transition-colors">
                        <ArrowUpRight className="w-4 h-4 text-white" />
                    </div>
                </div>
                <h3 className="text-3xl font-bold text-white mb-2 group-hover:translate-x-1 transition-transform">{title}</h3>
                <p className="text-zinc-500 text-sm leading-relaxed max-w-[90%] group-hover:text-zinc-400 transition-colors">
                    {desc}
                </p>
            </div>

            {/* Image / Visual Bottom */}
            <div className="relative w-full h-[60%] mt-auto overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 to-transparent z-10" />
                <Image
                    src={image}
                    alt={title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
            </div>
        </motion.div>
    );
}
