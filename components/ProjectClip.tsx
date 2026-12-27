'use client';

import { useEffect, useRef } from 'react';

/** A short silent clip that plays only while it is on screen. The controls let a visitor pause it. */
export default function ProjectClip({ name, label }: { name: string; label: string }) {
    const ref = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        const video = ref.current;
        if (!video || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const observer = new IntersectionObserver(([entry]) => {
            // The browser may refuse to autoplay; the poster and controls are still there
            if (entry.isIntersecting) video.play().catch(() => {});
            else video.pause();
        }, { threshold: 0.4 });
        observer.observe(video);
        return () => observer.disconnect();
    }, []);

    return (
        <video
            ref={ref}
            src={`media/${name}.mp4`}
            poster={`media/${name}.jpg`}
            aria-label={label}
            className="w-full aspect-video object-cover mb-6"
            controls
            muted
            loop
            playsInline
            preload="none"
        />
    );
}
