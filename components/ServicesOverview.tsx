'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
    Layout,
    Layers,
    Rocket,
    MessagesSquare,
    BrainCircuit,
    Workflow,
    Compass,
    ArrowRight,
} from 'lucide-react';
import Section from './Section';
import SectionHeading from './SectionHeading';
import Price from './Price';
import RegionCopy from './RegionCopy';
import TechIcon from './icons/TechIcon';
import { services } from '@/lib/content';
import { SERVICE_DETAIL_PATH } from '@/lib/service-links';

const icons = {
    layout: Layout,
    layers: Layers,
    rocket: Rocket,
    chat: MessagesSquare,
    brain: BrainCircuit,
    workflow: Workflow,
    compass: Compass,
} as const;

const accents = {
    cyan: { ring: 'group-hover:border-cyan-400/50', chip: 'from-cyan-400/18 to-sky-400/10 text-cyan-400' },
    emerald: { ring: 'group-hover:border-emerald-400/50', chip: 'from-emerald-400/18 to-teal-400/10 text-emerald-400' },
    purple: { ring: 'group-hover:border-purple-400/50', chip: 'from-purple-400/18 to-fuchsia-400/10 text-purple-400' },
    blue: { ring: 'group-hover:border-blue-400/50', chip: 'from-blue-400/18 to-cyan-400/10 text-blue-400' },
    amber: { ring: 'group-hover:border-amber-400/50', chip: 'from-amber-400/18 to-orange-400/10 text-amber-500' },
} as const;

const ease = [0.22, 1, 0.36, 1] as const;

// Show the 6 primary build engagements on Home; /services includes the Audit & currency switcher.
const featuredServices = services.filter((s) => s.slug !== 'ai-business-audit');

const ServicesOverview = () => (
    <Section id="services">
        <SectionHeading
            eyebrow="What we build"
            title="Websites, full-stack systems, AI & pipelines"
            description="Every engagement is fixed-price, fixed-scope, and priced automatically in your local currency — with weekly working builds and clear effort tracking."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredServices.map((service, index) => {
                const Icon = icons[service.icon];
                const accent = accents[service.accent];

                return (
                    <motion.article
                        key={service.slug}
                        initial={{ opacity: 0, y: 28 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-60px' }}
                        transition={{ delay: index * 0.06, duration: 0.55, ease }}
                        className={`group glass card-interactive flex flex-col rounded-card p-6 sm:p-7 ${accent.ring}`}
                    >
                        <div className="flex items-start justify-between gap-4">
                            <span
                                className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[rgb(var(--border))] bg-gradient-to-br ${accent.chip}`}
                            >
                                <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                            </span>

                            <div className="text-right">
                                <div className="font-mono text-base font-medium text-body tabular">
                                    from <Price value={service.priceFrom} />
                                </div>
                                <div className="mt-0.5 text-xs text-subtle">
                                    {service.timeline} · {service.effort}
                                </div>
                            </div>
                        </div>

                        <h3 className="mt-5 text-subtitle font-semibold font-display text-body">
                            {service.foreignTitle ? (
                                <RegionCopy in={service.title} foreign={service.foreignTitle} />
                            ) : (
                                service.title
                            )}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-brand">
                            {service.foreignSummary ? (
                                <RegionCopy in={service.summary} foreign={service.foreignSummary} />
                            ) : (
                                service.summary
                            )}
                        </p>

                        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                            {service.foreignDescription ? (
                                <RegionCopy in={service.description} foreign={service.foreignDescription} />
                            ) : (
                                service.description
                            )}
                        </p>

                        <div className="mt-6 flex items-center justify-between gap-4 border-t border-[rgb(var(--border))] pt-4">
                            <ul className="flex items-center gap-2.5 text-subtle" aria-label="Technologies used">
                                {service.stack.map((tech) => (
                                    <li key={tech} className="transition-colors duration-200 group-hover:text-muted">
                                        <TechIcon name={tech} size={17} />
                                    </li>
                                ))}
                            </ul>

                            <Link
                                href={SERVICE_DETAIL_PATH[service.slug] ?? `/services#${service.slug}`}
                                className="inline-flex items-center gap-1.5 text-sm font-semibold text-body transition-colors hover:text-brand"
                            >
                                Details
                                <ArrowRight
                                    className="h-4 w-4 transition-transform duration-300 ease-out-expo group-hover:translate-x-1"
                                    aria-hidden="true"
                                />
                            </Link>
                        </div>
                    </motion.article>
                );
            })}
        </div>

        <div className="mt-10 flex justify-center">
            <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-full border border-[rgb(var(--border-strong))] bg-[rgb(var(--surface))] px-5 py-2.5 text-sm font-medium text-body transition hover:border-[var(--brand)] hover:text-brand"
            >
                Explore all services, effort breakdown &amp; world currencies
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
        </div>
    </Section>
);

export default ServicesOverview;
