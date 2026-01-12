"use client";

import { useEffect, useRef, useState } from "react";

interface ScrollCanvasProps {
    scrollProgress: number; // 0 to 1 derived from parent scroll
}

const FRAME_COUNT = 75;

export function ScrollCanvas({ scrollProgress }: ScrollCanvasProps) {
    // if (typeof window === "undefined") return null; // Removed to fix hook rules

    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    // 1. Preload Images
    useEffect(() => {
        if (typeof window === "undefined") return;
        let loadedCount = 0;
        const loadedImages: HTMLImageElement[] = [];

        // Loading 000.png to 074.png
        for (let i = 0; i < FRAME_COUNT; i++) {
            const img = new Image();
            img.src = `/sequence/${i.toString().padStart(3, "0")}.png`;
            img.onload = () => {
                loadedCount++;
                if (loadedCount === FRAME_COUNT) {
                    setIsLoaded(true);
                }
            };
            // Important: Handle error to avoid stuck loading if file missing
            img.onerror = () => {
                console.warn(`Failed to load frame ${i}`);
                // Still count it as "loaded" (processed) so we don't block forever
                loadedCount++;
                if (loadedCount === FRAME_COUNT) {
                    setIsLoaded(true);
                }
            }

            loadedImages.push(img);
        }
        setImages(loadedImages);
    }, []);

    // 2. Draw Frame
    useEffect(() => {
        if (typeof window === "undefined") return;
        // If not fully loaded, we can still try to draw available images, but best to wait for at least first few?
        // Let's draw immediately if we have the specific frame, even if sequence not full.
        if (!canvasRef.current || images.length === 0) return;

        const ctx = canvasRef.current.getContext("2d");
        if (!ctx) return;

        // Calculate current frame
        const frameIndex = Math.min(
            FRAME_COUNT - 1,
            Math.floor(scrollProgress * FRAME_COUNT)
        );
        const img = images[frameIndex];

        // If frame not loaded yet, fallback to previous
        if (!img || !img.complete) return;

        // Handle high DPI
        const dpr = window.devicePixelRatio || 1;
        const canvas = canvasRef.current;

        // Note: Canvas dimensions are set by resize listener below, enabling clean redrawing
        const w = canvas.width / dpr;
        const h = canvas.height / dpr;

        // Object-fit: cover drawing
        drawImageProp(ctx, img, 0, 0, w, h);

    }, [scrollProgress, isLoaded, images]);

    // 3. Resize Handler
    useEffect(() => {
        if (typeof window === "undefined") return;
        const canvas = canvasRef.current;
        if (!canvas) return;
        const dpr = window.devicePixelRatio || 1;

        const onResize = () => {
            const parent = canvas.parentElement;
            if (parent) {
                canvas.width = parent.clientWidth * dpr;
                canvas.height = parent.clientHeight * dpr;
                const ctx = canvas.getContext('2d');
                if (ctx) ctx.scale(dpr, dpr);
            }
        };

        window.addEventListener("resize", onResize);
        onResize();

        return () => window.removeEventListener("resize", onResize);
    }, []);

    return (
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full object-cover bg-neutral-900" />
    );
}

/**
 * Helper to simulate object-fit: cover on Canvas
 * Source: https://stackoverflow.com/a/21961894 (Modified)
 */
function drawImageProp(ctx: CanvasRenderingContext2D, img: HTMLImageElement, x: number, y: number, w: number, h: number, offsetX = 0.5, offsetY = 0.5) {
    if (offsetX < 0) offsetX = 0;
    if (offsetY < 0) offsetY = 0;
    if (offsetX > 1) offsetX = 1;
    if (offsetY > 1) offsetY = 1;

    const iw = img.width,
        ih = img.height,
        r = Math.min(w / iw, h / ih);

    let nw = iw * r,   // new prop. width
        nh = ih * r,   // new prop. height

        cx, cy, cw, ch, ar = 1;

    // decide which gap to fill    
    if (nw < w) ar = w / nw;
    if (Math.abs(ar - 1) < 1e-14 && nh < h) ar = h / nh;  // updated
    nw *= ar;
    nh *= ar;

    // calc source rectangle
    cw = iw / (nw / w);
    ch = ih / (nh / h);

    cx = (iw - cw) * offsetX;
    cy = (ih - ch) * offsetY;

    if (cx < 0) cx = 0;
    if (cy < 0) cy = 0;
    if (cw > iw) cw = iw;
    if (ch > ih) ch = ih;

    ctx.drawImage(img, cx, cy, cw, ch, x, y, w, h);
}
