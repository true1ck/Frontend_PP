import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import JsonLd from '@/components/JsonLd';
import ServiceDetail from '@/components/ServiceDetail';
import { SITE } from '@/lib/content';
import { servicePages, getServicePage } from '@/lib/service-pages';
import { breadcrumbSchema, faqPageSchema, serviceDetailSchema, OG_IMAGE, OG_DEFAULTS } from '@/lib/seo';

type Props = { params: Promise<{ slug: string }> };

// Only the pages listed in lib/service-pages.ts exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
    return servicePages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const page = getServicePage((await params).slug);
    if (!page) return {};
    const path = `/services/${page.slug}`;
    return {
        title: page.metaTitle,
        description: page.metaDescription,
        alternates: { canonical: path },
        openGraph: {
            ...OG_DEFAULTS,
            title: `${page.metaTitle} | PandaPath`,
            description: page.metaDescription,
            url: `${SITE.url}${path}`,
            images: [OG_IMAGE],
        },
        twitter: { images: [OG_IMAGE.url] },
    };
}

export default async function ServicePageRoute({ params }: Props) {
    const page = getServicePage((await params).slug);
    if (!page) notFound();

    return (
        <>
            <JsonLd data={serviceDetailSchema(page)} />
            <JsonLd data={faqPageSchema(page.faqs)} />
            <JsonLd
                data={breadcrumbSchema([
                    { name: 'Services', path: '/services' },
                    { name: page.eyebrow, path: `/services/${page.slug}` },
                ])}
            />
            <ServiceDetail page={page} />
        </>
    );
}
