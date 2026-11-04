'use client';

import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, ArrowDown } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';

const TICKER = 'NEXT.JS // TYPESCRIPT // REACT // PRISMA // POSTGRESQL // SQLITE // FASTAPI // OPENCV // DOCKER // PLAYWRIGHT // VITEST // ';

export default function Hero() {
    const { t, lang } = useLanguage();

    return (
        <section className="relative min-h-dvh flex flex-col pt-24 md:pt-28 overflow-hidden">
            <div className="flex-1 flex flex-col justify-center px-6 md:px-16 pb-10">
                <p className="mb-5">
                    <span className="hud-tag">{t.hero.eyebrow}</span>
                </p>

                <h1
                    aria-label="Nattaphonh Phitsavath"
                    className="font-display font-bold uppercase text-[13.8vw] leading-[0.92] tracking-tight mb-8 md:mb-10"
                >
                    <span className="name-line" aria-hidden="true">
                        <span className="glitch" data-text="Nattaphonh">Nattaphonh</span>
                    </span>
                    <span className="name-band -mx-6 md:-mx-16 px-6 md:px-16 pb-1" aria-hidden="true">
                        <span className="glitch glitch-late" data-text="Phitsavath">Phitsavath</span>
                    </span>
                </h1>

                <div className="grid md:grid-cols-[1fr_minmax(260px,340px)_auto] gap-8 lg:gap-12 items-start">
                    <motion.div
                        initial={{ opacity: 0, x: -16 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: 0.2 }}
                    >
                        <p className="text-lg text-muted-foreground max-w-xl mb-8 text-pretty">
                            {t.hero.paragraph}
                        </p>

                        <div className="flex flex-wrap items-center gap-4">
                            <span className="glow-accent">
                                <a href="#projects" className="btn-primary px-6 py-3 gap-2">
                                    {t.hero.ctaWork}
                                    <ArrowDown size={14} />
                                </a>
                            </span>
                            <a href="#contact" className="btn-secondary px-6 py-3">
                                {t.hero.ctaContact}
                            </a>
                            <span className="flex items-center gap-3">
                                <a
                                    href="https://github.com/Nut-Phitsavath"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-2.5 btn-secondary"
                                    aria-label="GitHub"
                                >
                                    <Github size={18} />
                                </a>
                                <a
                                    href="https://www.linkedin.com/in/nattaphonh-phitsavath-68149b353/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-2.5 btn-secondary"
                                    aria-label="LinkedIn"
                                >
                                    <Linkedin size={18} />
                                </a>
                                <a
                                    href="mailto:n.phitsavath@gmail.com"
                                    className="p-2.5 btn-secondary"
                                    aria-label="Email"
                                >
                                    <Mail size={18} />
                                </a>
                            </span>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: 0.3 }}
                        className="glow-neon"
                    >
                        <div className="panel p-6">
                            <p className="font-mono text-xs uppercase tracking-widest text-signal mb-4">ID // N.Phitsavath</p>
                            <ul className="flex flex-col gap-3 mb-5">
                                {t.hero.facts.map((fact) => (
                                    <li key={fact.label} className="border-b border-border last:border-0 pb-3 last:pb-0">
                                        <p className="font-mono text-xs uppercase tracking-widest text-alert mb-0.5">
                                            {fact.label}
                                        </p>
                                        <p className="font-display font-medium text-lg">{fact.value}</p>
                                    </li>
                                ))}
                            </ul>
                            <div className="barcode" aria-hidden="true" />
                        </div>
                    </motion.div>

                    <p className="neon-sign hidden md:block" aria-hidden="true">
                        {lang === 'lo' ? 'ນັກພັດທະນາຊອບແວ' : 'Software Developer'}
                    </p>
                </div>
            </div>

            <div className="ticker" aria-hidden="true">
                <div className="ticker-track">{TICKER.repeat(6)}</div>
            </div>
        </section>
    );
}
