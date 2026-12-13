import type { Metadata } from 'next';
import { ArrowRight, BarChart3, CalendarCheck2, ShieldCheck } from 'lucide-react';
import Section from '@/components/Section';
import SectionHeading from '@/components/SectionHeading';
import ScrollReveal from '@/components/ScrollReveal';
import Button from '@/components/Button';
import JsonLd from '@/components/JsonLd';
import Price from '@/components/Price';
import ServicesCatalog from '@/components/ServicesCatalog';
import FAQ from '@/components/FAQ';
import { WhatsAppIcon } from '@/components/icons/BrandIcons';
import { effortCadence, services, SITE } from '@/lib/content';
import { servicesSchema, breadcrumbSchema, faqPageSchema, OG_IMAGE, OG_DEFAULTS } from '@/lib/seo';
import { servicesIndexFaqs } from '@/lib/service-pages';

export const metadata: Metadata = {
    title: 'WhatsApp Bot, RAG & AI App Development Services',
    description:
        'Fixed-price WhatsApp AI chatbots, RAG assistants, AI automation, websites and full-stack AI apps from a Bangalore studio. Priced in your currency.',
    alternates: { canonical: '/services' },
    openGraph: {
        ...OG_DEFAULTS,
        title: 'WhatsApp Bot, RAG & AI App Development Services | PandaPath',
        description:
            'Websites, frontend-to-backend apps, AI agents, RAG systems, and CI/CD or media pipelines. Global currencies, fixed quotes, weekly effort updates.',
        url: `${SITE.url}/services`,
        images: [OG_IMAGE],
    },
    twitter: { images: [OG_IMAGE.url] },
};

const effortIcons = [BarChart3, CalendarCheck2, ShieldCheck] as const;

export default function ServicesPage() {
    const auditService = services.find((s) => s.slug === 'ai-business-audit') ?? services[services.length - 1];

    return (
        <>
            <JsonLd data={servicesSchema} />
            <JsonLd data={breadcrumbSchema([{ name: 'Services', path: '/services' }])} />
            <JsonLd data={faqPageSchema(servicesIndexFaqs)} />

            <Section size="hero" aura>
                <div className="mx-auto max-w-4xl text-center">
                    <ScrollReveal variant="fadeIn">
                        <p className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-brand">
                            Services &amp; Global Pricing
                        </p>
                        <h1 className="text-display-xl font-bold font-display text-balance">
                            <span className="text-gradient">Web, full-stack, AI &amp; pipelines,</span>{' '}
                            <span className="text-body">priced before we start</span>
                        </h1>
                    </ScrollReveal>
                    <ScrollReveal delay={0.15}>
                        <p className="mx-auto mt-6 max-w-2xl text-lead text-muted text-pretty">
                            Seven fixed-scope engagements spanning website design, frontend-to-backend
                            platforms, AI apps, and automated CI/CD or data pipelines — priced in your
                            local currency with clear engineering effort and weekly delivery updates.
                        </p>
                    </ScrollReveal>
                </div>
            </Section>

            <Section size="sm">
                <ServicesCatalog />
            </Section>

            {/* Effort & weekly engineering updates */}
            <Section size="sm">
                <SectionHeading
                    eyebrow="Effort & Cadence"
                    title="Clear engineering effort &amp; weekly updates"
                    description="You never wonder how many hours remain or what shipped this week. Every engagement follows the same transparent reporting rhythm."
                />
                <div className="mt-10 grid gap-6 md:grid-cols-3">
                    {effortCadence.map((item, idx) => {
                        const Icon = effortIcons[idx];
                        return (
                            <ScrollReveal key={item.title} delay={idx * 0.06} variant="slideUp">
                                <div className="glass h-full rounded-card p-6 sm:p-7">
                                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[rgb(var(--border))] bg-[rgb(var(--surface))] text-brand">
                                        <Icon className="h-5 w-5" aria-hidden="true" />
                                    </span>
                                    <h3 className="mt-4 text-subtitle font-semibold font-display text-body">
                                        {item.title}
                                    </h3>
                                    <p className="mt-2 text-sm leading-relaxed text-muted">
                                        {item.detail}
                                    </p>
                                </div>
                            </ScrollReveal>
                        );
                    })}
                </div>
            </Section>

            <FAQ
                items={servicesIndexFaqs}
                eyebrow="Choosing a service"
                title="Questions before you pick"
                description="Where to start, what is fixed, and what you receive at the end."
            />

            {/* Not-sure CTA — dynamic Price instead of hardcoded currency */}
            <Section>
                <ScrollReveal variant="scale">
                    <div className="mx-auto max-w-3xl rounded-[1.75rem] border border-[rgb(var(--border-strong))] bg-[rgb(var(--surface))] p-8 text-center backdrop-blur-xl sm:p-12">
                        <SectionHeading
                            title="Not sure where to start?"
                            description={
                                <>
                                    Start with the{' '}
                                    <Price value={auditService.priceFrom} className="font-mono font-semibold text-body" />{' '}
                                    AI &amp; Architecture Audit. Two hours with a senior engineer, a written report covering effort and ROI on your top opportunities, and the fee comes off your first project.
                                </>
                            }
                        />
                        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
                            <Button href="/contact" variant="primary" size="lg" trailingIcon={<ArrowRight className="h-4 w-4" />}>
                                Book a free 20-min call
                            </Button>
                            <Button
                                href={SITE.whatsapp}
                                variant="outline"
                                size="lg"
                                icon={<WhatsAppIcon size={16} />}
                            >
                                Ask on WhatsApp
                            </Button>
                        </div>
                    </div>
                </ScrollReveal>
            </Section>
        </>
    );
}
