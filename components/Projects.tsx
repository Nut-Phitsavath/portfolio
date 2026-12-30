'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ExternalLink, Github, Square } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';
import SheetHeader from './SheetHeader';
import Decrypt from './Decrypt';
import ProjectClip from './ProjectClip';

const projectMeta = [
    {
        techStack: ["Next.js", "TypeScript", "TanStack Query", "FastAPI", "OpenCV", "PaddleOCR", "Docker"],
    },
    {
        techStack: ["Next.js", "TypeScript", "Prisma", "SQLite"],
    },
    {
        // No live link while the company name is held back
        techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    },
    {
        techStack: ["Next.js", "TypeScript", "Prisma", "SQLite"],
    },
    {
        techStack: ["Next.js", "TypeScript", "Prisma", "SQLite"],
    },
    {
        techStack: ["HTML", "CSS", "JavaScript", "Cloudflare Pages"],
        clip: "vendieforyou",
        liveUrl: "https://vendieforyou.pages.dev",
    },
    {
        techStack: ["React", "TypeScript", "Three.js", "Vite", "Blender", "Cloudflare"],
        clip: "heart-bead",
        liveUrl: "https://heart-bead.n-phitsavath.workers.dev",
    },
    {
        techStack: ["React", "TypeScript", "Three.js", "Motion", "Vite", "Blender", "Cloudflare"],
        clip: "gachapon",
        liveUrl: "https://gachapon.n-phitsavath.workers.dev",
    },
    {
        techStack: ["JavaScript", "Node.js", "VS Code API", "React", "Source maps", "Chrome DevTools Protocol"],
        clip: "touchup",
        // The Marketplace id keeps the old name, Element to Claude
        liveUrl: "https://marketplace.visualstudio.com/items?itemName=nut-phitsavath.element-to-claude",
        githubUrl: "https://github.com/Nut-Phitsavath/touchup",
    },
    {
        techStack: ["HTML", "CSS", "JavaScript"],
        clip: "typing-practice",
        liveUrl: "https://nut-phitsavath.github.io/typing-practice/",
        githubUrl: "https://github.com/Nut-Phitsavath/typing-practice",
    },
    {
        techStack: ["Vite", "TypeScript", "Three.js", "Google Apps Script", "GitHub Actions", "Cloudflare Pages"],
        clip: "sketch-wall",
        liveUrl: "https://sketch-wall.pages.dev",
        githubUrl: "https://github.com/Nut-Phitsavath/sketch-wall",
    },
];

// Game journal labels, shown beside the plain translated title in every language.
const groupTags: Record<string, string> = {
    shipped: 'Completed jobs',
    building: 'Active gig',
    personal: 'Side job',
};

export default function Projects() {
    const { t } = useLanguage();
    const [selected, setSelected] = useState(1);

    const projects = t.projects.items.map((item, i) => ({ ...item, ...projectMeta[i], number: i + 1 }));
    const groups = t.projects.groups
        .map((group) => ({ ...group, projects: projects.filter((project) => project.group === group.id) }));

    const renderDetail = (project: (typeof projects)[number]) => (
        <article className="panel p-6 md:p-8 flex flex-col h-full">
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-3">
                <span className="text-alert">{String(project.number).padStart(2, '0')}</span>{' // '}{project.status}
            </p>

            <h4 className="font-display font-bold uppercase text-3xl md:text-4xl tracking-tight mb-4 text-accent">
                {project.title}
            </h4>

            {project.clip && <ProjectClip name={project.clip} label={project.title} />}

            <p className="text-muted-foreground mb-6 leading-relaxed">
                {project.description}
            </p>

            <div className="mb-6">
                <h5 className="font-mono text-xs uppercase tracking-widest text-alert mb-3">
                    {t.projects.keyFeatures}
                </h5>
                <ul className="flex flex-col gap-2">
                    {project.features.map((feature) => (
                        <li key={feature} className="text-sm flex items-start gap-2.5">
                            {/* Projects still in progress keep their features unticked */}
                            {project.group === 'building'
                                ? <Square size={14} className="mt-1 shrink-0 text-alert" aria-hidden="true" />
                                : <Check size={14} className="mt-1 shrink-0 text-signal" aria-hidden="true" />}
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
                <div className="flex flex-wrap gap-3 mt-auto pt-2">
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
        </article>
    );

    const renderGroupTitle = (group: (typeof groups)[number]) => (
        <h3 className={`group-title mb-3 ${group.id === 'shipped' ? 'text-signal' : 'text-alert'}`}>
            {group.title}
            <span className="text-muted-foreground text-xs">{'// '}{groupTags[group.id]}</span>
        </h3>
    );

    const open = projects.find((project) => project.number === selected) ?? projects[0];

    return (
        <section id="projects" className="relative overflow-x-clip py-24 md:py-32 px-6">
            <div className="max-w-6xl mx-auto">
                <SheetHeader index="03" total="06" label={t.projects.eyebrow} ghost="Journal" />

                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4 }}
                    className="mb-12 max-w-2xl"
                >
                    <h2 className="font-display uppercase text-4xl md:text-6xl tracking-tight mb-4">
                        <Decrypt text={t.projects.heading} />
                    </h2>
                    <p className="text-lg text-muted-foreground">
                        {t.projects.subheading}
                    </p>
                </motion.div>

                {/* Phone: every job stays open, so nothing shifts under the reader */}
                <div className="md:hidden flex flex-col gap-10">
                    {groups.map((group) => (
                        <div key={group.id}>
                            {renderGroupTitle(group)}
                            <div className="flex flex-col gap-5">
                                {group.projects.map((project) => (
                                    <div key={project.number}>{renderDetail(project)}</div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Tablet and up: the journal, a job list beside the open job */}
                <div className="hidden md:grid md:grid-cols-[17rem_1fr] lg:grid-cols-[23rem_1fr] gap-6 items-start md:min-h-[42rem]">
                    <div className="flex flex-col gap-6">
                        {groups.map((group) => (
                            <div key={group.id}>
                                {renderGroupTitle(group)}
                                <div className="flex flex-col gap-1.5">
                                    {group.projects.map((project) => (
                                        <button
                                            key={project.number}
                                            type="button"
                                            aria-pressed={project.number === selected}
                                            onClick={() => setSelected(project.number)}
                                            className={`journal-row ${project.number === selected ? 'is-active' : ''}`}
                                        >
                                            <span className="font-mono text-xs pt-1">
                                                {String(project.number).padStart(2, '0')}
                                            </span>
                                            <span className="font-display font-semibold uppercase leading-snug">
                                                {project.title}
                                            </span>
                                            <span className="journal-row-status font-mono text-xs mt-1">
                                                {project.status}
                                            </span>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="glow-accent sticky top-24">
                        <AnimatePresence mode="wait" initial={false}>
                            <motion.div
                                key={open.number}
                                initial={{ opacity: 0, x: 10, skewX: -2 }}
                                animate={{ opacity: 1, x: 0, skewX: 0 }}
                                exit={{ opacity: 0, x: -6 }}
                                transition={{ duration: 0.12 }}
                            >
                                {renderDetail(open)}
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </section>
    );
}
