import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Layers, Cpu } from 'lucide-react';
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

    const darkHero = product.heroImage;
    const lightHero = product.heroImageLight ?? product.heroImage;

    return (
        <>
            <JsonLd
                data={breadcrumbSchema([
                    { name: 'Products', path: '/products' },
                    { name: product.name, path: `/products/${product.slug}` },
                ])}
            />
            <Section size="hero" aura backdrop="none">
                <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
                    <div className="text-center lg:col-span-6 lg:text-left">
                        <h1 className="text-display-xl font-bold font-display text-gradient pb-1">
                            {product.name}
                        </h1>
                        <p className="mt-4 text-subtitle font-medium text-body text-pretty">
                            {product.tagline}
                        </p>
                        <p className="mx-auto mt-4 max-w-prose text-lead text-muted text-pretty lg:mx-0">
                            {product.summary}
                        </p>

                        <ul
                            className="mt-6 flex flex-wrap items-center justify-center gap-2 lg:justify-start"
                            aria-label="Supported platforms"
                        >
                            {product.platforms.map((platform) => (
                                <li
                                    key={platform}
                                    className="rounded-pill border border-[rgb(var(--border-strong))] bg-[rgb(var(--surface))] px-3.5 py-1 font-mono text-xs text-body"
                                >
                                    {platform}
                                </li>
                            ))}
                            {product.plannedPlatforms && product.plannedPlatforms.length > 0 && (
                                <li className="rounded-pill border border-dashed border-[rgb(var(--border-strong))] bg-[rgb(var(--surface))] px-3.5 py-1 font-mono text-xs text-subtle">
                                    Planned: {product.plannedPlatforms.join(' · ')}
                                </li>
                            )}
                        </ul>

                        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5 lg:justify-start">
                            <Button
                                href="/contact"
                                variant="primary"
                                size="lg"
                                trailingIcon={<ArrowRight className="h-4 w-4" />}
                            >
                                Build something like this
                            </Button>
                            <Button
                                href="#screens"
                                variant="outline"
                                size="lg"
                                trailingIcon={<ArrowDown className="h-4 w-4" />}
                            >
                                Explore screens
                            </Button>
                        </div>

                        {product.links.length > 0 && (
                            <div className="mt-6 flex flex-wrap justify-center gap-4 lg:justify-start">
                                {product.links.map((link) => (
                                    <a
                                        key={link.href}
                                        href={link.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1.5 text-sm font-medium text-brand transition-opacity hover:opacity-80"
                                    >
                                        {link.label} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                                    </a>
                                ))}
                            </div>
                        )}
                    </div>

                    {darkHero && lightHero && (
                        <div className="relative mx-auto w-full max-w-2xl lg:col-span-6 lg:max-w-none">
                            <Image
                                src={darkHero.src}
                                alt={darkHero.alt}
                                width={darkHero.width}
                                height={darkHero.height}
                                priority
                                className="theme-dark-only h-auto w-full select-none"
                            />
                            <Image
                                src={lightHero.src}
                                alt={lightHero.alt}
                                width={lightHero.width}
                                height={lightHero.height}
                                priority
                                className="theme-light-only h-auto w-full select-none"
                            />
                        </div>
                    )}
                </div>
            </Section>

            <Section id="screens" size="sm">
                <SectionHeading
                    eyebrow="Inside the build"
                    title={product.internalSystem ? 'System architecture & views' : 'Product screens'}
                    description={
                        product.internalSystem
                            ? 'Architectural dashboard previews illustrated for this internal system. Click any screen to view it full size.'
                            : 'Real captures from the product. Click any screen to view it full size.'
                    }
                />
                <div className="mt-10">
                    <ScreenshotGallery shots={product.shots} frame={product.frame} />
                </div>
            </Section>

            <Section size="sm">
                <div className="grid gap-6 lg:grid-cols-12">
                    <div className="glass rounded-card p-7 sm:p-10 lg:col-span-7">
                        <p className="font-mono text-xs uppercase tracking-[0.16em] text-brand">Overview</p>
                        <h2 className="mt-2 text-title font-bold font-display text-body">What it does</h2>

                        {product.overview && product.overview.length > 0 && (
                            <div className="mt-5 space-y-4 text-base leading-relaxed text-muted text-pretty">
                                {product.overview.map((paragraph) => (
                                    <p key={paragraph}>{paragraph}</p>
                                ))}
                            </div>
                        )}

                        <h3 className="mt-8 font-mono text-xs uppercase tracking-[0.14em] text-subtle">
                            Key capabilities
                        </h3>
                        <ul className="mt-4 space-y-3">
                            {product.features.map((feature) => (
                                <li key={feature} className="flex gap-3 text-sm leading-relaxed text-muted sm:text-base">
                                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
                                    <span>{feature}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="flex flex-col gap-6 lg:col-span-5">
                        {product.architecture && product.architecture.length > 0 && (
                            <div className="glass rounded-card p-7 sm:p-8">
                                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-brand">
                                    <Layers className="h-4 w-4" aria-hidden="true" />
                                    <span>Engineering</span>
                                </div>
                                <h2 className="mt-2 text-title font-bold font-display text-body">How it&apos;s built</h2>
                                <dl className="mt-5 space-y-4">
                                    {product.architecture.map((block) => (
                                        <div
                                            key={block.area}
                                            className="border-b border-[rgb(var(--border))] pb-4 last:border-b-0 last:pb-0"
                                        >
                                            <dt className="font-mono text-xs uppercase tracking-[0.12em] text-brand">
                                                {block.area}
                                            </dt>
                                            <dd className="mt-1.5 text-sm leading-relaxed text-muted">
                                                {block.summary}
                                            </dd>
                                        </div>
                                    ))}
                                </dl>
                            </div>
                        )}

                        <div className="glass rounded-card p-7 sm:p-8">
                            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-brand">
                                <Cpu className="h-4 w-4" aria-hidden="true" />
                                <span>Tech stack</span>
                            </div>
                            <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies used">
                                {product.tech.map((item) => (
                                    <li
                                        key={item}
                                        className="rounded-pill border border-[rgb(var(--border-strong))] bg-[rgb(var(--surface))] px-3 py-1 font-mono text-xs text-body"
                                    >
                                        {item}
                                    </li>
                                ))}
                            </ul>
                            <p className="mt-5 border-t border-[rgb(var(--border))] pt-4 font-mono text-xs text-subtle">
                                Targets: {product.platforms.join(' · ')}
                                {product.plannedPlatforms && product.plannedPlatforms.length > 0
                                    ? ` (Planned: ${product.plannedPlatforms.join(' · ')})`
                                    : ''}
                            </p>
                            {product.note && <p className="mt-3 text-sm text-subtle">{product.note}</p>}
                        </div>
                    </div>
                </div>
            </Section>

            <Section size="sm" width="narrow">
                <div className="glass-strong rounded-card p-7 text-center sm:p-10">
                    <h2 className="text-title font-bold font-display text-gradient">
                        Need an end-to-end system like this?
                    </h2>
                    <p className="mx-auto mt-3 max-w-prose text-sm leading-relaxed text-muted sm:text-base">
                        From mobile apps and private on-device AI to real-time dashboards and operations consoles, we build complete products ready for users.
                    </p>
                    <div className="mt-7 flex flex-wrap justify-center gap-4">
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
                </div>
            </Section>
        </>
    );
}
