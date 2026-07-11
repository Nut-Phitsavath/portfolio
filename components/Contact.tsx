'use client';

import { motion } from 'framer-motion';
import { Mail, Linkedin, Github, FileText } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';
import SheetHeader from './SheetHeader';

const channelMeta = [
    { value: 'n.phitsavath@gmail.com', href: 'mailto:n.phitsavath@gmail.com', icon: Mail },
    { value: 'nattaphonh-phitsavath', href: 'https://www.linkedin.com/in/nattaphonh-phitsavath-68149b353/', icon: Linkedin },
    { value: 'Nut-Phitsavath', href: 'https://github.com/Nut-Phitsavath', icon: Github },
    { value: 'Download PDF', href: '/resume.pdf', icon: FileText },
];

export default function Contact() {
    const { t } = useLanguage();
    const channels = t.contact.channels.map((c, i) => ({ ...c, ...channelMeta[i] }));

    return (
        <section id="contact" className="py-24 md:py-32 px-6 bg-muted/40">
            <div className="max-w-4xl mx-auto">
                <SheetHeader index="05" total="06" label={t.contact.eyebrow} />

                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-12"
                >
                    <h2 className="font-display uppercase text-4xl md:text-5xl tracking-tight mb-4">
                        {t.contact.heading}
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-xl">
                        {t.contact.lead}
                    </p>
                </motion.div>

                <div className="border-t border-border">
                    {channels.map((channel, index) => (
                        <motion.a
                            key={channel.label}
                            href={channel.href}
                            target={channel.href.startsWith('http') || channel.href.endsWith('.pdf') ? '_blank' : undefined}
                            rel="noopener noreferrer"
                            initial={{ opacity: 0, x: -12 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: index * 0.06 }}
                            className="group flex items-center gap-5 py-5 border-b border-border transition-colors hover:border-accent"
                        >
                            <span className="p-2.5 border border-border shrink-0 text-muted-foreground transition-colors group-hover:border-accent group-hover:text-accent">
                                <channel.icon size={18} />
                            </span>
                            <span className="flex-1 flex flex-col sm:flex-row sm:items-baseline sm:gap-4">
                                <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground w-24 shrink-0">
                                    {channel.label}
                                </span>
                                <span className="text-base">{channel.value}</span>
                            </span>
                        </motion.a>
                    ))}
                </div>
            </div>
        </section>
    );
}
