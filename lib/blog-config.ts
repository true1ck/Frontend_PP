/**
 * Blog configuration: categories, publishing rules and site-wide constants.
 *
 * Posts live in content/blog/*.md. Everything that is a decision (which
 * categories exist, which service each category sells, how many posts per
 * page) is here so adding a post never means touching code.
 */

export const BLOG = {
    /** URL prefix. Keep in step with app/blog. */
    path: '/blog',
    title: 'The PandaPath Blog',
    /** Shown in the index meta description and the RSS channel. */
    description:
        'Practical writing from a Bangalore AI studio: WhatsApp automation, RAG over company documents, system design, small-business marketing and what it really costs to build with AI.',
    postsPerPage: 12,
    /** Default byline. A post can set `author:` to a person's name. */
    defaultAuthor: 'PandaPath team',
    /** Words per minute used for the reading-time estimate. */
    wordsPerMinute: 200,
    /**
     * Publishing timezone. A post dated 2026-12-14 goes live at 00:00 IST that
     * day, so the daily 06:00 IST rebuild publishes it. IST has no daylight
     * saving, so a fixed offset is safe.
     */
    publishOffset: '+05:30',
} as const;

/** A tag page is indexable (and in the sitemap) only once it lists at least this many posts. */
export const TAG_INDEX_MIN = 3;

export type CategorySlug =
    | 'whatsapp-automation'
    | 'ai-for-business'
    | 'ai-engineering'
    | 'system-design'
    | 'marketing-growth'
    | 'hiring-and-buying';

export interface BlogCategory {
    slug: CategorySlug;
    label: string;
    description: string;
    /** Slug of the service in lib/content.ts that this category's CTA points to. */
    service: string;
}

export const CATEGORIES: BlogCategory[] = [
    {
        slug: 'whatsapp-automation',
        label: 'WhatsApp & chat automation',
        description:
            'Costs, policies and design of WhatsApp assistants for Indian businesses, checked against Meta’s own documentation.',
        service: 'whatsapp-ai-bot',
    },
    {
        slug: 'ai-for-business',
        label: 'AI for business',
        description:
            'Where AI pays off in a real business: documents, support, clinics and D2C, with worked examples and honest limits.',
        service: 'rag-knowledge-system',
    },
    {
        slug: 'ai-engineering',
        label: 'AI engineering',
        description:
            'Practical engineering notes from building AI systems: retrieval, evaluation, prompts, cost control and failure modes.',
        service: 'full-ai-product-build',
    },
    {
        slug: 'system-design',
        label: 'System design',
        description:
            'How to design software that stays up and stays affordable: queues, caching, idempotency, data and deployment.',
        service: 'full-stack-web-backend',
    },
    {
        slug: 'marketing-growth',
        label: 'Marketing for small businesses',
        description:
            'Plain-spoken marketing and SEO for small teams: what to publish, how to measure it, and what to skip.',
        service: 'website-web-design',
    },
    {
        slug: 'hiring-and-buying',
        label: 'Hiring & buying software',
        description:
            'How to hire an AI developer, compare quotes and choose between fixed-price and hourly work.',
        service: 'ai-business-audit',
    },
];

export const getCategory = (slug: string): BlogCategory | undefined =>
    CATEGORIES.find((c) => c.slug === slug);

export const isCategorySlug = (slug: string): slug is CategorySlug =>
    CATEGORIES.some((c) => c.slug === slug);

/** `?utm_source=blog&utm_medium=post&utm_campaign=<slug>` for /contact links. */
export const contactUrl = (postSlug: string) =>
    `/contact?utm_source=blog&utm_medium=post&utm_campaign=${encodeURIComponent(postSlug)}`;
