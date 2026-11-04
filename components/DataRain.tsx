'use client';

import { useEffect, useRef } from 'react';

const CODES = ['1C', '55', '7A', 'BD', 'E9', 'FF'];
const COLUMN = 34;
const FRAME_MS = 70;

export default function DataRain() {
    const ref = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = ref.current;
        const ctx = canvas?.getContext('2d');
        if (!canvas || !ctx) return;

        let drops: number[] = [];
        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            drops = Array.from({ length: Math.ceil(canvas.width / COLUMN) }, () => Math.random() * canvas.height);
        };

        const draw = () => {
            const css = getComputedStyle(document.documentElement);
            ctx.fillStyle = `${css.getPropertyValue('--background').trim()}26`;
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.font = '13px monospace';
            drops.forEach((y, i) => {
                ctx.fillStyle = i % 5 === 0 ? css.getPropertyValue('--neon') : css.getPropertyValue('--signal');
                ctx.fillText(CODES[Math.floor(Math.random() * CODES.length)], i * COLUMN, y);
                drops[i] = y > canvas.height && Math.random() > 0.97 ? 0 : y + 20;
            });
        };

        resize();
        window.addEventListener('resize', resize);

        // Reduced motion gets one still frame; rAF already pauses in hidden tabs.
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            draw();
            return () => window.removeEventListener('resize', resize);
        }

        let raf = 0;
        let last = 0;
        const loop = (now: number) => {
            if (now - last > FRAME_MS) {
                draw();
                last = now;
            }
            raf = requestAnimationFrame(loop);
        };
        raf = requestAnimationFrame(loop);

        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener('resize', resize);
        };
    }, []);

    return <canvas ref={ref} className="data-rain" aria-hidden="true" />;
}
