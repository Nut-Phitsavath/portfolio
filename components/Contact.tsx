'use client';

import { motion } from 'framer-motion';
import { Mail, Linkedin, Github, FileText } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';
import SheetHeader from './SheetHeader';
import Decrypt from './Decrypt';

const channelMeta = [
    { value: 'n.phitsavath@gmail.com', href: 'mailto:n.phitsavath@gmail.com', icon: Mail },
    { value: 'nattaphonh-phitsavath', href: 'https://www.linkedin.com/in/nattaphonh-phitsavath-68149b353/', icon: Linkedin },
    { value: 'Nut-Phitsavath', href: 'https://github.com/Nut-Phitsavath', icon: Github },
    { value: 'Download PDF', href: 'resume.pdf', icon: FileText },
];

const WAVE = [0, 0.3, 0.15, 0.5, 0.05, 0.4, 0.2, 0.6, 0.1, 0.35, 0.25, 0.55, 0.12, 0.45];

export default function Contact() {
    const { t } = useLanguage();
    const channels = t.contact.channels.map((c, i) => ({ ...c, ...channelMeta[i] }));

    return (
        <section id="contact" className="zone-poster relative overflow-x-clip py-24 md:py-32 px-6">
            <div className="max-w-6xl mx-auto">
                <SheetHeader index="05" total="06" label={t.contact.eyebrow} ghost="Incoming" />

                <div className="grid md:grid-cols-[0.8fr_1.2fr] gap-10 md:gap-16 pt-8 md:pt-[clamp(5rem,11vw,9rem)]">
                    <motion.div
                        initial={{ opacity: 0, x: -24 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4 }}
                    >
                        <p className="font-mono text-sm uppercase tracking-widest text-alert mb-3">Incoming call // N.Phitsavath</p>
                        <div className="wave mb-6" aria-hidden="true">
                            {WAVE.map((delay, i) => (
                                <span key={i} style={{ animationDelay: `${delay}s` }} />
                            ))}
                        </div>
                        <h2 className="font-display uppercase text-5xl md:text-7xl tracking-tight mb-4">
                            <Decrypt text={t.contact.heading} />
                        </h2>
                        <p className="text-lg text-muted-foreground max-w-xl">
                            {t.contact.lead}
                        </p>
                    </motion.div>

                    <div className="border-t-2 border-foreground">
                        {channels.map((channel, index) => (
                            <motion.a
                                key={channel.label}
                                href={channel.href}
                                target={channel.href.startsWith('http') || channel.href.endsWith('.pdf') ? '_blank' : undefined}
                                rel="noopener noreferrer"
                                initial={{ opacity: 0, x: 24 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.3, delay: index * 0.06 }}
                                className="group flex items-center gap-5 px-3 py-5 border-b-2 border-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                            >
                                <span className="shrink-0">
                                    <channel.icon size={20} />
                                </span>
                                <span className="flex-1 min-w-0 flex flex-col sm:flex-row sm:items-baseline sm:gap-4">
                                    <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground group-hover:text-accent-foreground w-24 shrink-0">
                                        {channel.label}
                                    </span>
                                    <span className="font-display font-semibold text-lg break-words">{channel.value}</span>
                                </span>
                            </motion.a>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
