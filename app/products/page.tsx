import type { Metadata } from 'next';
import Section from '@/components/Section';
import SectionHeading from '@/components/SectionHeading';
import ProductCard from '@/components/ProductCard';
import CallToAction from '@/components/CallToAction';
import JsonLd from '@/components/JsonLd';
import { productsSchema, breadcrumbSchema, OG_IMAGE, OG_DEFAULTS } from '@/lib/seo';
import { SITE } from '@/lib/content';
import { products, type Product } from '@/lib/products';

export const metadata: Metadata = {
    title: 'Our Products',
    description:
        'Products built by PandaPath in Bangalore: PandaPay, Flockivo, Chain Room, PandaPal, QuantBoard and internal AI engineering systems, each at its real stage.',
    alternates: { canonical: '/products' },
    openGraph: { ...OG_DEFAULTS, title: 'PandaPath Products', url: `${SITE.url}/products`, images: [OG_IMAGE] },
    twitter: { images: [OG_IMAGE.url] },
};

const Grid = ({ items }: { items: Product[] }) => (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((product) => <ProductCard key={product.slug} product={product} />)}
    </div>
);

export default function ProductsPage() {
    const own = products.filter((p) => p.kind === 'product');
    const sites = products.filter((p) => p.kind === 'website');

    return (
        <>
            <JsonLd data={productsSchema} />
            <JsonLd data={breadcrumbSchema([{ name: 'Products', path: '/products' }])} />
            <Section size="hero" aura>
                <SectionHeading
                    as="h1"
                    eyebrow="Products"
                    title="Built in our own workshop"
                    description="Apps, AI products, internal engineering systems, and a game built end to end."
                />
            </Section>
            <Section size="sm"><Grid items={own} /></Section>
            {sites.length > 0 && (
                <Section size="sm">
                    <SectionHeading eyebrow="Websites" title="Websites we have designed" />
                    <div className="mt-10"><Grid items={sites} /></div>
                </Section>
            )}
            <CallToAction />
        </>
    );
}
