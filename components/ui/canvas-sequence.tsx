"use client";

import { useEffect, useRef } from "react";

interface CanvasSequenceProps {
    progress: number; // 0 to 1
}

export function CanvasSequence({ progress }: CanvasSequenceProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        if (typeof window === "undefined") return;
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        // Handle high DPI
        const dpr = window.devicePixelRatio || 1;

        // Resize handler
        const resize = () => {
            const parent = canvas.parentElement;
            if (parent) {
                canvas.width = parent.clientWidth * dpr;
                canvas.height = parent.clientHeight * dpr;
                ctx.scale(dpr, dpr);
                canvas.style.width = `${parent.clientWidth}px`;
                canvas.style.height = `${parent.clientHeight}px`;
            }
        };

        resize();
        window.addEventListener("resize", resize);

        // Drawing Logic
        const draw = () => {
            if (!canvas) return;
            const width = canvas.width / dpr;
            const height = canvas.height / dpr;

            ctx.clearRect(0, 0, width, height);

            // Dynamic center
            const cx = width / 2;
            const cy = height / 2;

            // Particle parameters
            const count = 150;
            const maxRadius = Math.min(width, height) * 0.4;

            ctx.fillStyle = "rgba(255, 255, 255, 0.8)";
            ctx.strokeStyle = "rgba(255, 255, 255, 0.15)";

            for (let i = 0; i < count; i++) {
                // Pseudo-random based on index to keep frame consistency
                // const randomFactor = Math.sin(i * 123.45); // Unused
                const randomAngle = i * ((Math.PI * 2) / count);

                // INTERPOLATION LOGIC
                // Phase 1 (0.0 - 0.5): Chaos to Ring
                // Phase 2 (0.5 - 1.0): Ring to Grid/Sphere

                let x = 0;
                let y = 0;

                if (progress < 0.5) {
                    // Normalize progress for this phase
                    const p = progress * 2; // 0 to 1

                    // Start: Random Spread
                    const startX = cx + Math.cos(randomAngle * p * 5) * (maxRadius * 2);
                    const startY = cy + Math.sin(randomAngle * p * 5) * (maxRadius * 2);

                    // End: Perfect Ring
                    const endX = cx + Math.cos(randomAngle) * maxRadius;
                    const endY = cy + Math.sin(randomAngle) * maxRadius;

                    x = startX + (endX - startX) * p;
                    y = startY + (endY - startY) * p;

                } else {
                    // Normalize progress for this phase
                    const p = (progress - 0.5) * 2; // 0 to 1

                    // Start: Perfect Ring
                    const startX = cx + Math.cos(randomAngle) * maxRadius;
                    const startY = cy + Math.sin(randomAngle) * maxRadius;

                    // End: Spiral Grid
                    const endX = cx + (randomAngle - Math.PI) * (maxRadius * 0.5) * Math.cos(randomAngle * 3);
                    const endY = cy + (randomAngle - Math.PI) * (maxRadius * 0.5) * Math.sin(randomAngle * 3);

                    x = startX + (endX - startX) * p;
                    y = startY + (endY - startY) * p;
                }

                // Draw particle
                ctx.beginPath();
                const size = 2 + Math.sin(i + progress * 10) * 1.5;
                ctx.arc(x, y, size, 0, Math.PI * 2);
                ctx.fill();

                // Draw connections
                if (i > 0) {
                    // Connect to previous
                    ctx.beginPath();
                    ctx.moveTo(x, y);
                    // Simplification: connect to previous point (requires storing or re-calc). 
                    // Ideally we'd loop again but for perf let's just draw lines to center for now or skip complex connections
                    // Let's draw lines to center based on progress opacity

                    if (progress > 0.8) {
                        ctx.lineTo(cx, cy);
                        ctx.stroke();
                    }
                }
            }
        };

        draw();

        return () => {
            window.removeEventListener("resize", resize);
        };
    }, [progress]);

    return (
        <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full pointer-events-none"
        />
    );
}
