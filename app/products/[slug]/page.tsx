import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import Section from '@/components/Section';
import SectionHeading from '@/components/SectionHeading';
import ScreenshotGallery from '@/components/ScreenshotGallery';
import Button from '@/components/Button';
import JsonLd from '@/components/JsonLd';
import { breadcrumbSchema, OG_IMAGE, OG_DEFAULTS } from '@/lib/seo';
import { SITE } from '@/lib/content';
import { products, getProduct } from '@/lib/products';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
    return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const product = getProduct((await params).slug);
    if (!product) return {};
    const path = `/products/${product.slug}`;
    return {
        title: product.name,
        description: product.summary,
        alternates: { canonical: path },
        openGraph: {
            ...OG_DEFAULTS,
            title: `${product.name} by PandaPath`,
            description: product.summary,
            url: `${SITE.url}${path}`,
            images: [OG_IMAGE],
        },
        twitter: { images: [OG_IMAGE.url] },
    };
}

export default async function ProductPage({ params }: Props) {
    const product = getProduct((await params).slug);
    if (!product) notFound();

    return (
        <>
            <JsonLd
                data={breadcrumbSchema([
                    { name: 'Products', path: '/products' },
                    { name: product.name, path: `/products/${product.slug}` },
                ])}
            />
            <Section size="hero" aura>
                <SectionHeading as="h1" eyebrow={product.status} title={product.name} description={product.tagline} />
                <p className="mx-auto mt-6 max-w-prose text-center text-lead text-muted text-pretty">{product.summary}</p>
                {product.links.length > 0 && (
                    <div className="mt-8 flex flex-wrap justify-center gap-4">
                        {product.links.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-brand transition-opacity hover:opacity-80"
                            >
                                {link.label} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                            </a>
                        ))}
                    </div>
                )}
            </Section>

            <Section size="sm">
                <h2 className="sr-only">Screenshots</h2>
                <ScreenshotGallery shots={product.shots} frame={product.frame} />
            </Section>

            <Section size="sm" width="narrow">
                <div className="glass rounded-card p-7 sm:p-10">
                    <h2 className="text-title font-bold font-display text-body">What it does</h2>
                    <ul className="mt-5 space-y-3">
                        {product.features.map((feature) => (
                            <li key={feature} className="flex gap-3 text-muted">
                                <Check className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
                                {feature}
                            </li>
                        ))}
                    </ul>
                    <p className="mt-6 font-mono text-xs text-subtle">
                        {[...product.platforms, ...product.tech].join(' · ')}
                    </p>
                    {product.note && <p className="mt-4 text-sm text-subtle">{product.note}</p>}
                </div>
                <div className="mt-10 flex flex-wrap justify-center gap-4">
                    <Button
                        href="/contact"
                        variant="primary"
                        size="lg"
                        trailingIcon={<ArrowRight className="h-4 w-4" />}
                    >
                        Build something like this
                    </Button>
                    <Button href="/products" variant="outline" size="lg">
                        All products
                    </Button>
                </div>
            </Section>
        </>
    );
}
