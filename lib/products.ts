import data from './products.data.json';

export type ProductStatus = 'Live' | 'Closed testing' | 'In development' | 'Prototype' | 'Demo';

export interface Shot {
    src: string;
    srcLight?: string;
    alt: string;
    caption?: string;
    width: number;
    height: number;
}

export interface ArchitectureBlock {
    area: string;
    summary: string;
}

export interface Product {
    slug: string;
    kind: 'product' | 'website';
    name: string;
    tagline: string;
    summary: string;
    overview?: string[];
    status: ProductStatus;
    platforms: string[];
    plannedPlatforms?: string[];
    tech: string[];
    features: string[];
    architecture?: ArchitectureBlock[];
    frame: 'phone' | 'desktop';
    cover: Shot | null;
    coverLight?: Shot | null;
    heroImage?: Shot | null;
    heroImageLight?: Shot | null;
    shots: Shot[];
    links: { label: string; href: string }[];
    note: string;
    basedOn?: string;
    internalSystem?: boolean;
    published: boolean;
    featured: boolean;
}

/** Only published products reach pages, the sitemap and structured data.
 *  Import this from server components only, or hidden entries ship to the browser. */
export const products = (data as unknown as Product[]).filter((p) => p.published);
export const featuredProducts = products.filter((p) => p.featured);
export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
