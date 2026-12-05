import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import Section from '@/components/Section';
import ScrollReveal from '@/components/ScrollReveal';
import CaseStudiesGrid from '@/components/CaseStudiesGrid';
import Button from '@/components/Button';
import JsonLd from '@/components/JsonLd';
import { caseStudiesSchema, breadcrumbSchema, OG_IMAGE, OG_DEFAULTS } from '@/lib/seo';
import { SITE } from '@/lib/content';

export const metadata: Metadata = {
    title: 'Sample Builds — What We Can Build',
    description:
        'Examples of AI systems we build: chat assistants, document search, dashboards and more. Samples, not client projects.',
    alternates: { canonical: '/case-studies' },
    openGraph: {
        ...OG_DEFAULTS,
        title: 'PandaPath Sample Builds',
        description: 'Examples of the AI systems we build. Samples, not client projects.',
        url: `${SITE.url}/case-studies`,
        images: [OG_IMAGE],
    },
    twitter: { images: [OG_IMAGE.url] },
};

export default function CaseStudiesPage() {
    return (
        <>
            <JsonLd data={caseStudiesSchema} />
            <JsonLd data={breadcrumbSchema([{ name: 'Sample Builds', path: '/case-studies' }])} />

            <Section size="hero" aura>
                <div className="mx-auto max-w-3xl text-center">
                    <ScrollReveal variant="fadeIn">
                        <p className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-brand">
                            Sample builds
                        </p>
                        <h1 className="text-display-xl font-bold font-display text-balance">
                            <span className="text-gradient">What we</span>
                            <span className="text-body">&apos;ll build for you</span>
                        </h1>
                    </ScrollReveal>
                    <ScrollReveal delay={0.15}>
                        <p className="mx-auto mt-6 max-w-2xl text-lead text-muted text-pretty">
                            These are examples of the systems we build. They are not past client
                            projects. To see software we have made ourselves, visit our products
                            page.
                        </p>
                    </ScrollReveal>
                </div>
            </Section>

            <Section size="sm">
                <CaseStudiesGrid />
            </Section>

            <Section>
                <ScrollReveal variant="scale">
                    <div className="mx-auto max-w-3xl rounded-[1.75rem] border border-[rgb(var(--border-strong))] bg-[rgb(var(--surface))] p-8 text-center backdrop-blur-xl sm:p-12">
                        <h2 className="text-display font-bold font-display">
                            <span className="text-gradient">Have something similar in mind?</span>
                        </h2>
                        <p className="mx-auto mt-5 max-w-xl text-lead text-muted text-pretty">
                            Tell us the problem in twenty minutes and we&apos;ll tell you what it
                            takes to solve — scope, price and delivery date.
                        </p>
                        <div className="mt-8 flex justify-center">
                            <Button href="/contact" variant="primary" size="lg" trailingIcon={<ArrowRight className="h-4 w-4" />}>
                                Start your project
                            </Button>
                        </div>
                    </div>
                </ScrollReveal>
            </Section>
        </>
    );
}
