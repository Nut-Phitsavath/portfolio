'use client';

import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

const GLYPHS = 'ABCDEF0123456789/#%&';
const DURATION = 650;

// Scrambling splits Lao vowels from their consonants, so only plain Latin text decrypts.
const isLatin = (text: string) => /^[\x20-\x7e]+$/.test(text);

export default function Decrypt({ text }: { text: string }) {
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true });
    const reduced = useReducedMotion();
    const [scrambled, setScrambled] = useState<string | null>(null);

    useEffect(() => {
        if (!inView || reduced || !isLatin(text)) return;

        const start = performance.now();
        let raf = requestAnimationFrame(function tick(now) {
            const shown = Math.floor(((now - start) / DURATION) * text.length);
            if (shown >= text.length) {
                setScrambled(null);
                return;
            }
            setScrambled(
                text
                    .split('')
                    .map((c, i) => (i < shown || c === ' ' ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
                    .join(''),
            );
            raf = requestAnimationFrame(tick);
        });
        return () => cancelAnimationFrame(raf);
    }, [inView, reduced, text]);

    // The real text keeps its space while scrambling, so the heading can't re-wrap and move the page.
    return (
        <span ref={ref} className="relative inline-block">
            <span className={scrambled ? 'invisible' : undefined}>{text}</span>
            {scrambled && <span className="absolute inset-0" aria-hidden="true">{scrambled}</span>}
        </span>
    );
}
