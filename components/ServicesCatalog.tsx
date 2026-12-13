'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
    Layout,
    Layers,
    Rocket,
    MessagesSquare,
    BrainCircuit,
    Workflow,
    Compass,
    Check,
    ArrowRight,
    Clock,
} from 'lucide-react';
import Price from './Price';
import RegionCopy from './RegionCopy';
import CurrencySwitcher from './CurrencySwitcher';
import TechIcon from './icons/TechIcon';
import { services, type ServiceCategory } from '@/lib/content';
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
    cyan: 'from-cyan-400/18 to-sky-400/8 text-cyan-400',
    emerald: 'from-emerald-400/16 to-teal-400/8 text-emerald-400',
    purple: 'from-purple-400/16 to-fuchsia-400/8 text-purple-400',
    blue: 'from-blue-400/16 to-cyan-400/8 text-blue-400',
    amber: 'from-amber-400/16 to-orange-400/8 text-amber-500',
} as const;

const categories: ('All' | ServiceCategory)[] = [
    'All',
    'Web & Product',
    'AI Applications',
    'Pipelines & Automation',
    'Advisory',
];

export default function ServicesCatalog() {
    const [selectedCategory, setSelectedCategory] = useState<'All' | ServiceCategory>('All');

    const filtered = selectedCategory === 'All'
        ? services
        : services.filter((s) => s.category === selectedCategory);

    return (
        <div className="space-y-8">
            <CurrencySwitcher />

            {/* Category Filter Bar */}
            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter services by discipline">
                {categories.map((cat) => {
                    const active = selectedCategory === cat;
                    const count = cat === 'All' ? services.length : services.filter((s) => s.category === cat).length;
                    return (
                        <button
                            key={cat}
                            type="button"
                            role="tab"
                            aria-selected={active}
                            onClick={() => setSelectedCategory(cat)}
                            className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-medium transition sm:text-sm ${
                                active
                                    ? 'border-[var(--brand)] bg-[var(--brand)]/15 text-brand'
                                    : 'border-[rgb(var(--border))] bg-[rgb(var(--surface))] text-muted hover:text-body'
                            }`}
                        >
                            {cat} <span className="ml-1 font-mono text-[0.7rem] opacity-75">({count})</span>
                        </button>
                    );
                })}
            </div>

            {/* Service Cards */}
            <div className="space-y-8">
                {filtered.map((service) => {
                    const Icon = icons[service.icon];

                    return (
                        <article
                            key={service.slug}
                            id={service.slug}
                            className="glass card-interactive scroll-mt-28 rounded-card p-6 sm:p-8 lg:p-10"
                        >
                            <div className="grid gap-8 lg:grid-cols-12">
                                <div className="lg:col-span-7">
                                    <div className="flex items-start gap-4">
                                        <span
                                            className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[rgb(var(--border))] bg-gradient-to-br ${accents[service.accent]}`}
                                        >
                                            <Icon className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
                                        </span>
                                        <div>
                                            <span className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-subtle">
                                                {service.category}
                                            </span>
                                            <h2 className="mt-0.5 text-title font-bold font-display text-body">
                                                {service.foreignTitle ? (
                                                    <RegionCopy in={service.title} foreign={service.foreignTitle} />
                                                ) : (
                                                    service.title
                                                )}
                                            </h2>
                                            <p className="mt-1 text-sm font-medium text-brand">
                                                {service.foreignSummary ? (
                                                    <RegionCopy in={service.summary} foreign={service.foreignSummary} />
                                                ) : (
                                                    service.summary
                                                )}
                                            </p>
                                        </div>
                                    </div>

                                    <p className="mt-5 max-w-prose text-[0.95rem] leading-relaxed text-muted">
                                        {service.foreignDescription ? (
                                            <RegionCopy in={service.description} foreign={service.foreignDescription} />
                                        ) : (
                                            service.description
                                        )}
                                    </p>

                                    {SERVICE_DETAIL_PATH[service.slug] && (
                                        <Link
                                            href={SERVICE_DETAIL_PATH[service.slug]}
                                            className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-body transition-colors hover:text-brand"
                                        >
                                            Read the full guide, FAQs and pricing
                                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                                        </Link>
                                    )}

                                    <div className="mt-6">
                                        <h3 className="text-xs font-semibold uppercase tracking-wider text-subtle">
                                            What&apos;s included
                                        </h3>
                                        <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                                            {service.features.map((feature, featureIndex) => (
                                                <li key={feature} className="flex items-start gap-2.5 text-sm text-muted">
                                                    <Check
                                                        className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                                                        strokeWidth={2.5}
                                                        aria-hidden="true"
                                                    />
                                                    <span>
                                                        {service.foreignFeatures?.[featureIndex] ? (
                                                            <RegionCopy in={feature} foreign={service.foreignFeatures[featureIndex]} />
                                                        ) : (
                                                            feature
                                                        )}
                                                    </span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>

                                {/* Pricing & Effort rail */}
                                <aside className="lg:col-span-5">
                                    <div className="rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--surface))] p-6">
                                        <div className="flex items-baseline justify-between gap-2">
                                            <span className="text-xs uppercase tracking-wider text-subtle">
                                                Starting at
                                            </span>
                                            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted">
                                                <Clock className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                                                {service.effort}
                                            </span>
                                        </div>

                                        <div className="mt-1 font-mono text-3xl font-medium text-body tabular">
                                            <Price value={service.priceFrom} />
                                        </div>

                                        <div className="mt-2 flex items-center gap-2 text-sm text-muted">
                                            <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand)]" />
                                            Delivered in {service.timeline}
                                        </div>

                                        {/* Effort split indicator */}
                                        <div className="mt-4 rounded-xl border border-[rgb(var(--border))] bg-[var(--bg-subtle)] p-3">
                                            <div className="mb-2 text-[0.68rem] font-semibold uppercase tracking-wider text-subtle">
                                                Typical effort allocation
                                            </div>
                                            <div className="grid grid-cols-3 gap-2">
                                                {service.effortBreakdown.map((eb) => (
                                                    <div key={eb.phase} className="min-w-0">
                                                        <div className="font-mono text-xs font-semibold text-body">{eb.share}</div>
                                                        <div className="truncate text-[0.7rem] text-muted" title={eb.phase}>{eb.phase}</div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="my-5 hairline" />

                                        <h3 className="text-xs font-semibold uppercase tracking-wider text-subtle">
                                            Built with
                                        </h3>
                                        <ul className="mt-3 flex flex-wrap gap-2">
                                            {service.technologies.map((tech) => (
                                                <li
                                                    key={tech}
                                                    className="rounded-pill border border-[rgb(var(--border))] px-2.5 py-1 font-mono text-[0.7rem] text-muted"
                                                >
                                                    {tech}
                                                </li>
                                            ))}
                                        </ul>

                                        <ul className="mt-4 flex items-center gap-3 text-subtle" aria-hidden="true">
                                            {service.stack.map((tech) => (
                                                <li key={tech}>
                                                    <TechIcon name={tech} size={18} />
                                                </li>
                                            ))}
                                        </ul>

                                        <Link
                                            href="/contact"
                                            className="group mt-6 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[linear-gradient(100deg,#2563eb,#0891b2_55%,#7c3aed)] px-5 font-semibold text-white shadow-[0_8px_24px_-10px_rgb(37_99_235/0.7)] transition-transform active:scale-[0.98]"
                                        >
                                            Get a fixed quote
                                            <ArrowRight
                                                className="h-4 w-4 transition-transform duration-300 ease-out-expo group-hover:translate-x-0.5"
                                                aria-hidden="true"
                                            />
                                        </Link>
                                    </div>
                                </aside>
                            </div>
                        </article>
                    );
                })}
            </div>
        </div>
    );
}
