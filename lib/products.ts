import data from './products.data.json';

export type ProductStatus = 'Live' | 'Closed testing' | 'In development' | 'Prototype' | 'Demo';

export interface Shot {
    src: string;
    alt: string;
    width: number;
    height: number;
}

export interface Product {
    slug: string;
    kind: 'product' | 'website';
    name: string;
    tagline: string;
    summary: string;
    status: ProductStatus;
    platforms: string[];
    tech: string[];
    features: string[];
    frame: 'phone' | 'desktop';
    cover: Shot | null;
    shots: Shot[];
    links: { label: string; href: string }[];
    note: string;
    basedOn?: string;
    published: boolean;
    featured: boolean;
}

/** Only published products reach pages, the sitemap and structured data.
 *  Import this from server components only, or hidden entries ship to the browser. */
export const products = (data as unknown as Product[]).filter((p) => p.published);
export const featuredProducts = products.filter((p) => p.featured);
export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
