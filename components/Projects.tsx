'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';
import SheetHeader from './SheetHeader';

const projectMeta = [
    {
        techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
        liveUrl: "https://www.savanlogistics.com/",
    },
    {
        techStack: ["Next.js", "TypeScript", "TanStack Query", "FastAPI", "OpenCV", "EasyOCR", "Docker"],
    },
    {
        techStack: ["Next.js", "TypeScript", "Prisma", "SQLite"],
    },
    {
        techStack: ["Next.js", "TypeScript", "PostgreSQL", "Docker"],
    },
    {
        techStack: ["Next.js", "TypeScript", "MapLibre", "Vitest", "Playwright"],
    },
    {
        techStack: ["HTML", "CSS", "JavaScript"],
        liveUrl: "https://nut-phitsavath.github.io/typing-practice/",
        githubUrl: "https://github.com/Nut-Phitsavath/typing-practice",
    },
];

export default function Projects() {
    const { t } = useLanguage();
    const projects = t.projects.items.map((item, i) => ({ ...item, ...projectMeta[i], number: i + 1 }));
    const groups = t.projects.groups
        .map((group) => ({ ...group, projects: projects.filter((project) => project.group === group.id) }));

    return (
        <section id="projects" className="py-24 md:py-32 px-6 bg-muted/40">
            <div className="max-w-6xl mx-auto">
                <SheetHeader index="03" total="06" label={t.projects.eyebrow} />

                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-12 max-w-2xl"
                >
                    <h2 className="font-display uppercase text-4xl md:text-5xl tracking-tight mb-4">
                        {t.projects.heading}
                    </h2>
                    <p className="text-lg text-muted-foreground">
                        {t.projects.subheading}
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-6 gap-y-14">
                    {groups.map((group) => (
                        <div key={group.id} className={group.projects.length > 1 ? 'lg:col-span-2' : ''}>
                            <h3 className={`group-title mb-5 ${group.id === 'shipped' ? 'text-signal' : 'text-alert'}`}>
                                {group.title}
                            </h3>

                            <div className={`grid grid-cols-1 gap-6 ${group.projects.length > 1 ? 'lg:grid-cols-2' : ''}`}>
                                {group.projects.map((project, index) => (
                                    <motion.article
                                        key={project.title}
                                        initial={{ opacity: 0, y: 24 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.5, delay: index * 0.1 }}
                                        className="panel p-8 flex flex-col"
                                    >
                                        <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-3">
                                            <span className="text-alert">{String(project.number).padStart(2, '0')}</span>{' // '}{project.status}
                                        </p>

                                        <h4 className="font-display font-bold uppercase text-2xl tracking-tight mb-3">
                                            {project.title}
                                        </h4>

                                        <p className="text-muted-foreground mb-6 leading-relaxed">
                                            {project.description}
                                        </p>

                                        <div className="mb-6">
                                            <h5 className="font-mono text-xs uppercase tracking-widest text-alert mb-3">
                                                {t.projects.keyFeatures}
                                            </h5>
                                            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                                {project.features.map((feature) => (
                                                    <li key={feature} className="text-sm text-muted-foreground flex items-start">
                                                        <span className="mr-2 text-accent">-</span>
                                                        {feature}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        <div className="mb-6 flex flex-wrap gap-x-4 gap-y-2">
                                            {project.techStack.map((tech) => (
                                                <span key={tech} className="spec-tag">
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>

                                        {(project.liveUrl || project.githubUrl) && (
                                            <div className="flex gap-3 mt-auto pt-2">
                                                {project.liveUrl && (
                                                    <a
                                                        href={project.liveUrl}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="btn-primary gap-2 px-5 py-2.5"
                                                    >
                                                        <ExternalLink size={14} />
                                                        {t.projects.liveDemo}
                                                    </a>
                                                )}
                                                {project.githubUrl && (
                                                    <a
                                                        href={project.githubUrl}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="btn-secondary gap-2 px-5 py-2.5"
                                                    >
                                                        <Github size={14} />
                                                        {t.projects.viewCode}
                                                    </a>
                                                )}
                                            </div>
                                        )}
                                    </motion.article>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
