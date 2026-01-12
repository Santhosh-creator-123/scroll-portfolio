"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ParallaxTextProps {
    children: ReactNode;
    className?: string;
    // This component assumes it's placed within a sticky scroll section
    // For simplicity, we'll just use simple entrance animations for now
    // or we could accept a scroll progress if we lifted state up.
    // To keep it decoupled, we'll just make it a nice motion component 
    // that we can position absolutely in the parent.
}

export function ParallaxText({ children, className }: ParallaxTextProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className={cn("flex flex-col items-center justify-center text-center", className)}
        >
            {children}
        </motion.div>
    );
}

// A specific overlay frame that positions text at a specific "scroll time" could be complex.
// Instead, we will place these in the sticky container at absolute positions
// and let the parent's height controls when they scroll by.
// Better yet: The sticky container stays fixed. The *content* inside it scrolls?
// No, in a sticky scroll, the background is fixed, but the content scrolls normally *over* it.
// So StickyScrollSection should have `sticky` class AND `h-screen`.
// Wait, my previous `StickyScrollSection` implementation pins the *whole* div.
// Correct pattern: Container is tall (400vh). Inside is a `sticky top-0 h-screen`.
// The content inside the sticky container is what stays put.
// If we want text to SCROLL, it should be OUTSIDE the filtered sticky div?
// OR, we have absolute positioned text that `opacity` changes based on scroll progress.

// I'll update ParallaxText to accept `progress` and `range` if I want to fade it in/out controlled by the parent.
// But for now, let's stick to the "Scrollytelling" pattern where text scrolls naturally over the fixed background.
// So `StickyScrollSection` implementation needs a slight tweak:
// The `Canvas` is sticky. The `Text` is normal flow content *inside* the tall container, but with z-index > canvas.

// Revised plan for Page Assembly handles this. I will adjust `StickyScrollSection` slightly or just use it as a background wrapper.
// Actually, the previous implementation had `children` inside the `sticky` div. That means children would ALSO be stuck.
// That's good for "steps" that fade in/out.
// But if I want text to *scroll* while background stays, the children should be OUTSIDE the sticky wrapper but INSIDE the tall relative container.

// I will make a `ScrollingContent` helper.
