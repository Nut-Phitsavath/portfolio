'use client';

import { motion } from 'framer-motion';

export default function SheetHeader({ index, total, label, ghost }: { index: string; total: string; label: string; ghost?: string }) {
    return (
        <div className="relative">
            {ghost && <span className="ghost-word" aria-hidden="true">{ghost}</span>}
            <div className="sheet-rule mb-10 md:mb-14">
                <span className="sheet-index">
                    {index}<span className="opacity-70">/{total}</span>
                </span>
                <motion.span
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    className="sheet-line"
                />
                <span className="sheet-label">{label}</span>
            </div>
        </div>
    );
}
