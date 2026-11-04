'use client';

import { motion } from 'framer-motion';
import { useLanguage } from '@/lib/i18n';
import SheetHeader from './SheetHeader';

export default function About() {
    const { t } = useLanguage();

    return (
        <section id="about" className="relative overflow-x-clip py-24 md:py-32 px-6">
            <div className="max-w-6xl mx-auto">
                <SheetHeader index="02" total="06" label={t.about.eyebrow} ghost="Personal file" />

                <div className="grid md:grid-cols-[0.9fr_1.1fr] gap-8 md:gap-12 pt-8 md:pt-[clamp(5rem,11vw,9rem)]">
                    <motion.div
                        initial={{ opacity: 0, x: -24 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4 }}
                        className="glow-accent"
                    >
                        <div className="panel p-8 h-full">
                            <p className="font-mono text-xs uppercase tracking-widest text-signal mb-5">File // N.Phitsavath</p>
                            <p className="font-display font-medium text-2xl md:text-3xl leading-snug text-pretty">
                                {t.about.lead}
                            </p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 24 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: 0.1 }}
                        className="flex flex-col"
                    >
                        {t.about.focusAreas.map((area, index) => (
                            <div
                                key={area.title}
                                className={`flex gap-4 py-6 ${index !== 0 ? 'border-t border-border' : 'pt-0'}`}
                            >
                                <span className="font-mono text-sm text-alert shrink-0" aria-hidden="true">
                                    {String(index + 1).padStart(2, '0')}
                                </span>
                                <div>
                                    <h3 className="font-display font-semibold uppercase text-lg mb-1">{area.title}</h3>
                                    <p className="text-muted-foreground">{area.description}</p>
                                </div>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
