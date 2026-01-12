"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function FloatingNav() {
    const navItems = [
        { name: "Home", link: "#home" },
        { name: "About", link: "#about" },
        { name: "Projects", link: "#projects" },
        { name: "Contact", link: "#contact" },
    ];

    return (
        <div className="fixed top-6 inset-x-0 mx-auto w-fit z-50">
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="flex items-center gap-2 px-2 py-2 rounded-full border border-white/10 bg-black/50 backdrop-blur-md shadow-lg"
            >
                {navItems.map((item, index) => (
                    <a
                        key={index}
                        href={item.link}
                        className={cn(
                            "px-4 py-2 rounded-full text-sm font-medium transition-colors duration-300",
                            index === 0 // Active state for demo
                                ? "bg-white/10 text-white"
                                : "text-zinc-400 hover:text-white hover:bg-white/5"
                        )}
                    >
                        {item.name}
                    </a>
                ))}
            </motion.div>
        </div>
    );
}
