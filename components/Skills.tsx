'use client';

import { motion } from 'framer-motion';
import { useLanguage } from '@/lib/i18n';
import SheetHeader from './SheetHeader';
import Decrypt from './Decrypt';

const skillLists = [
    ['React', 'Flutter (Dart)', 'React Native', 'HTML & CSS', 'Next.js', 'TypeScript'],
    ['Python', 'FastAPI', 'SQL', 'Database design', 'Docker'],
    ['Excel', 'Tableau', 'Google Analytics'],
    ['Git & GitHub', 'Tailwind CSS', 'Figma'],
];

// The hex codes from the game's hacking matrix. Decoration, not skill ratings.
const CODES = ['1C', '55', '7A', 'BD', 'E9', 'FF'];

export default function Skills() {
    const { t } = useLanguage();
    const skillCategories = t.skills.categories.map((cat, i) => ({ ...cat, skills: skillLists[i] }));

    return (
        <section id="skills" className="relative overflow-x-clip py-24 md:py-32 px-6">
            <div className="max-w-6xl mx-auto">
                <SheetHeader index="04" total="06" label={t.skills.eyebrow} ghost="Cyberware" />

                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4 }}
                    className="mb-12 max-w-2xl"
                >
                    <h2 className="font-display uppercase text-4xl md:text-6xl tracking-tight">
                        <Decrypt text={t.skills.heading} />
                    </h2>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4 }}
                    className="panel"
                >
                    {skillCategories.map((category, row) => (
                        <div key={category.title} className="matrix-row">
                            <h3 className="font-mono text-xs uppercase tracking-widest text-alert">
                                {category.title}
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {category.skills.map((skill, column) => (
                                    <span key={skill} className="matrix-cell">
                                        <span className="matrix-code" aria-hidden="true">
                                            {CODES[(row * 2 + column) % CODES.length]}
                                        </span>
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
