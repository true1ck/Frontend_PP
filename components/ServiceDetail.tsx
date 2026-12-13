import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Check, ChevronRight, MessageCircle, Plus, X } from 'lucide-react';
import Section from './Section';
import SectionHeading from './SectionHeading';
import ScrollReveal from './ScrollReveal';
import Button from './Button';
import Price from './Price';
import FAQ from './FAQ';
import CallToAction from './CallToAction';
import { services, SITE } from '@/lib/content';
import {
    SERVICE_PAGES_REVIEWED,
    SERVICE_PAGES_REVIEWED_LABEL,
    getServicePage,
    type ServicePage,
    type ServicePageSection,
} from '@/lib/service-pages';

/**
 * Renders one page from lib/service-pages.ts. Server component: everything a
 * crawler needs (answer, tables, FAQ text) is in the static HTML.
 */

const priceFor = (slug: string) => {
    const s = services.find((x) => x.slug === slug);
    if (!s) throw new Error(`ServiceDetail: unknown service "${slug}"`);
    return s.priceFrom;
};

const Bullets = ({ items }: { items: string[] }) => (
    <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
        {items.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-muted">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" strokeWidth={2.5} aria-hidden="true" />
                <span>{item}</span>
            </li>
        ))}
    </ul>
);

function Block({ section }: { section: ServicePageSection }) {
    switch (section.type) {
        case 'prose':
            return (
                <Section size="sm" id={section.id}>
                    <div className="mx-auto max-w-5xl">
                        <SectionHeading as="h2" align="left" title={section.heading} />
                        <div className="mt-6 max-w-prose space-y-4">
                            {section.paragraphs.map((p) => (
                                <p key={p} className="text-[0.95rem] leading-relaxed text-muted">
                                    {p}
                                </p>
                            ))}
                        </div>
                        {section.bullets && <Bullets items={section.bullets} />}
                    </div>
                </Section>
            );

        case 'fit':
            return (
                <Section size="sm" id={section.id}>
                    <div className="mx-auto max-w-5xl">
                        <SectionHeading as="h2" align="left" title={section.heading} />
                        <div className="mt-8 grid gap-6 md:grid-cols-2">
                            <div className="glass h-full rounded-card p-6 sm:p-7">
                                <h3 className="text-subtitle font-semibold font-display text-body">A good fit if</h3>
                                <ul className="mt-4 space-y-3">
                                    {section.goodFor.map((item) => (
                                        <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-muted">
                                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" strokeWidth={2.5} aria-hidden="true" />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="glass h-full rounded-card p-6 sm:p-7">
                                <h3 className="text-subtitle font-semibold font-display text-body">Probably not, if</h3>
                                <ul className="mt-4 space-y-3">
                                    {section.notFor.map((item) => (
                                        <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-muted">
                                            <X className="mt-0.5 h-4 w-4 shrink-0 text-subtle" strokeWidth={2.5} aria-hidden="true" />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </Section>
            );

        case 'steps':
            return (
                <Section size="sm" id={section.id}>
                    <div className="mx-auto max-w-5xl">
                        <SectionHeading as="h2" align="left" title={section.heading} description={section.intro} />
                        <ol className="mt-8 space-y-4">
                            {section.steps.map((step, i) => (
                                <li key={step.title} className="glass rounded-card p-5 sm:p-6">
                                    <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                                        <span className="font-mono text-sm text-brand tabular">{String(i + 1).padStart(2, '0')}</span>
                                        <h3 className="text-subtitle font-semibold font-display text-body">{step.title}</h3>
                                        <span className="rounded-pill border border-[rgb(var(--border))] px-2.5 py-0.5 font-mono text-[0.7rem] text-muted">
                                            {step.duration}
                                        </span>
                                    </div>
                                    <p className="mt-2 max-w-prose text-sm leading-relaxed text-muted">{step.text}</p>
                                </li>
                            ))}
                        </ol>
                    </div>
                </Section>
            );

        case 'table':
            return (
                <Section size="sm" id={section.id}>
                    <div className="mx-auto max-w-5xl">
                        <SectionHeading as="h2" align="left" title={section.heading} description={section.intro} />
                        <div className="glass mt-8 overflow-x-auto rounded-card">
                            <table className="w-full min-w-[40rem] text-left text-sm">
                                <caption className="sr-only">{section.heading}</caption>
                                <thead>
                                    <tr className="border-b border-[rgb(var(--border))]">
                                        {section.head.map((h) => (
                                            <th
                                                key={h}
                                                scope="col"
                                                className="px-4 py-3 font-mono text-[0.7rem] font-medium uppercase tracking-wider text-subtle sm:px-5"
                                            >
                                                {h}
                                            </th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-[rgb(var(--border))]">
                                    {section.rows.map((row) => (
                                        <tr key={String(row[0])}>
                                            {row.map((cell, ci) => {
                                                const key = `${String(row[0])}-${ci}`;
                                                if (ci === 0) {
                                                    return (
                                                        <th key={key} scope="row" className="px-4 py-4 align-top font-medium text-body sm:px-5">
                                                            {String(cell)}
                                                        </th>
                                                    );
                                                }
                                                return (
                                                    <td key={key} className={`px-4 py-4 align-top text-muted sm:px-5 ${ci >= 2 ? 'whitespace-nowrap' : ''}`}>
                                                        {typeof cell === 'string' ? (
                                                            cell
                                                        ) : (
                                                            <Price
                                                                value={priceFor(cell.price)}
                                                                className="font-mono font-medium text-body tabular"
                                                            />
                                                        )}
                                                    </td>
                                                );
                                            })}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </Section>
            );

        case 'cost':
            return (
                <Section size="sm" id={section.id}>
                    <div className="mx-auto max-w-5xl">
                        <SectionHeading as="h2" align="left" title={section.heading} />
                        <div className="mt-6 max-w-prose space-y-4">
                            {section.paragraphs.map((p) => (
                                <p key={p} className="text-[0.95rem] leading-relaxed text-muted">
                                    {p}
                                </p>
                            ))}
                        </div>
                        <div className={`mt-8 grid gap-6 ${section.excludes ? 'md:grid-cols-2' : ''}`}>
                            <div className="glass h-full rounded-card p-6 sm:p-7">
                                <h3 className="text-subtitle font-semibold font-display text-body">Included in the fixed price</h3>
                                <ul className="mt-4 space-y-3">
                                    {section.includes.map((item) => (
                                        <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-muted">
                                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" strokeWidth={2.5} aria-hidden="true" />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            {section.excludes && (
                                <div className="glass h-full rounded-card p-6 sm:p-7">
                                    <h3 className="text-subtitle font-semibold font-display text-body">Billed to you separately</h3>
                                    <ul className="mt-4 space-y-3">
                                        {section.excludes.map((item) => (
                                            <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-muted">
                                                <Plus className="mt-0.5 h-4 w-4 shrink-0 text-subtle" strokeWidth={2.5} aria-hidden="true" />
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>
                    </div>
                </Section>
            );

        case 'proof':
            return (
                <Section size="sm" id={section.id}>
                    <div className="mx-auto max-w-5xl">
                        <SectionHeading as="h2" align="left" title={section.heading} description={section.intro} />
                        <div className="mt-8 grid gap-6 md:grid-cols-2">
                            {section.items.map((item) => (
                                <article key={item.title} className="glass card-interactive flex h-full flex-col rounded-card p-6 sm:p-7">
                                    <span className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-subtle">{item.label}</span>
                                    <h3 className="mt-2 text-subtitle font-semibold font-display text-body">{item.title}</h3>
                                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{item.text}</p>
                                    {item.tags && (
                                        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies used">
                                            {item.tags.map((tag) => (
                                                <li key={tag} className="rounded-pill border border-[rgb(var(--border))] px-2.5 py-1 font-mono text-[0.7rem] text-muted">
                                                    {tag}
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                    <Link
                                        href={item.href}
                                        className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-body transition-colors hover:text-brand"
                                    >
                                        {item.hrefLabel}
                                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                                    </Link>
                                </article>
                            ))}
                        </div>
                    </div>
                </Section>
            );
    }
}

export default function ServiceDetail({ page }: { page: ServicePage }) {
    const service = services.find((s) => s.slug === page.serviceSlug);
    if (!service) throw new Error(`ServiceDetail: unknown service "${page.serviceSlug}"`);

    const facts =
        page.heroFacts ??
        [
            { label: 'Starting at', value: { price: page.serviceSlug } },
            { label: 'Delivered in', value: service.timeline },
            { label: 'Effort', value: service.effort },
            { label: 'You own', value: 'Source code and cloud accounts' },
        ];

    const related = page.related
        .map((slug) => getServicePage(slug))
        .filter((p): p is ServicePage => Boolean(p));

    return (
        <>
            <Section size="hero" aura>
                <div className="mx-auto max-w-5xl">
                    <ScrollReveal variant="fadeIn">
                        <nav aria-label="Breadcrumb" className="mb-6">
                            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-subtle">
                                <li>
                                    <Link href="/" className="transition-colors hover:text-brand">Home</Link>
                                </li>
                                <li aria-hidden="true"><ChevronRight className="h-3 w-3" /></li>
                                <li>
                                    <Link href="/services" className="transition-colors hover:text-brand">Services</Link>
                                </li>
                                <li aria-hidden="true"><ChevronRight className="h-3 w-3" /></li>
                                <li aria-current="page" className="text-muted">{page.eyebrow}</li>
                            </ol>
                        </nav>
                        <p className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-brand">{page.eyebrow}</p>
                        <h1 className="max-w-4xl text-display-xl font-bold font-display text-gradient pb-1 text-balance">
                            {page.h1}
                        </h1>
                    </ScrollReveal>
                    <ScrollReveal delay={0.12}>
                        <p className="mt-6 max-w-3xl text-lead text-muted text-pretty">{page.answer}</p>

                        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
                            <Button href="/contact" variant="primary" size="lg" trailingIcon={<ArrowRight className="h-4 w-4" />}>
                                Book a free 20-min call
                            </Button>
                            <Button href={SITE.whatsapp} variant="outline" size="lg" icon={<MessageCircle className="h-4 w-4" />}>
                                Ask on WhatsApp
                            </Button>
                        </div>

                        <dl className="glass mt-10 grid gap-x-6 gap-y-5 rounded-card p-6 sm:grid-cols-2 lg:grid-cols-4">
                            {facts.map((fact) => (
                                <div key={fact.label}>
                                    <dt className="text-xs uppercase tracking-wider text-subtle">{fact.label}</dt>
                                    <dd className="mt-1 text-sm font-medium text-body">
                                        {typeof fact.value === 'string' ? (
                                            fact.value
                                        ) : (
                                            <Price value={priceFor(fact.value.price)} className="font-mono text-xl tabular" />
                                        )}
                                    </dd>
                                </div>
                            ))}
                        </dl>

                        <p className="mt-4 text-xs text-subtle">
                            Last reviewed <time dateTime={SERVICE_PAGES_REVIEWED}>{SERVICE_PAGES_REVIEWED_LABEL}</time>
                        </p>
                    </ScrollReveal>
                </div>
            </Section>

            {page.sections.map((section) => (
                <Block key={section.id} section={section} />
            ))}

            <FAQ items={page.faqs} eyebrow="Questions" title={page.faqHeading} description="Straight answers, using the same prices and timelines as the rest of the site." />

            {page.sources && (
                <Section size="none" className="pb-10">
                    <div className="mx-auto max-w-3xl">
                        <h2 className="text-xs font-semibold uppercase tracking-wider text-subtle">Sources for third-party facts on this page</h2>
                        <ul className="mt-3 space-y-2">
                            {page.sources.map((s) => (
                                <li key={s.href}>
                                    <a
                                        href={s.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-start gap-1.5 text-sm text-muted transition-colors hover:text-brand"
                                    >
                                        {s.label}
                                        <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </Section>
            )}

            {related.length > 0 && (
                <Section size="sm">
                    <div className="mx-auto max-w-5xl">
                        <SectionHeading as="h2" align="left" title="Related services" />
                        <ul className="mt-8 grid gap-6 md:grid-cols-3">
                            {related.map((r) => (
                                <li key={r.slug}>
                                    <Link
                                        href={`/services/${r.slug}`}
                                        className="glass card-interactive group flex h-full flex-col rounded-card p-6"
                                    >
                                        <span className="text-subtitle font-semibold font-display text-body">{r.eyebrow}</span>
                                        <span className="mt-2 flex-1 text-sm leading-relaxed text-muted">{r.blurb}</span>
                                        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-body group-hover:text-brand">
                                            Read more
                                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                                        </span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                        <p className="mt-6 text-sm text-muted">
                            Or see{' '}
                            <Link href="/services" className="font-semibold text-body underline-offset-4 hover:text-brand hover:underline">
                                every service with its price and timeline
                            </Link>
                            .
                        </p>
                    </div>
                </Section>
            )}

            <CallToAction />
        </>
    );
}
