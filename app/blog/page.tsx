import type { Metadata } from 'next';
import BlogListing from '@/components/blog/BlogListing';
import { BLOG } from '@/lib/blog-config';
import { getPosts } from '@/lib/blog';
import { SITE } from '@/lib/content';
import { OG_DEFAULTS, OG_IMAGE } from '@/lib/seo';

export const dynamic = 'force-static';

export function generateMetadata(): Metadata {
    const empty = getPosts().length === 0;
    return {
        title: 'Blog: WhatsApp automation, RAG, system design and growth',
        description: BLOG.description,
        alternates: {
            canonical: BLOG.path,
            types: { 'application/rss+xml': `${BLOG.path}/rss.xml` },
        },
        // An empty blog is not worth indexing; it starts counting once the first post is live.
        robots: empty ? { index: false, follow: true } : undefined,
        openGraph: {
            ...OG_DEFAULTS,
            title: BLOG.title,
            description: BLOG.description,
            url: `${SITE.url}${BLOG.path}`,
            images: [OG_IMAGE],
        },
        twitter: { images: [OG_IMAGE.url] },
    };
}

export default function BlogIndexPage() {
    return <BlogListing page={1} />;
}
