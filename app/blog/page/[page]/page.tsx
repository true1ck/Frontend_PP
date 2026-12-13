import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import BlogListing, { totalPagesFor } from '@/components/blog/BlogListing';
import { BLOG } from '@/lib/blog-config';
import { getPosts } from '@/lib/blog';
import { SITE } from '@/lib/content';
import { OG_DEFAULTS, OG_IMAGE } from '@/lib/seo';

type Props = { params: Promise<{ page: string }> };

export const dynamicParams = false;

/** Pages 2..N. Page 1 is /blog itself. */
export function generateStaticParams() {
    const total = totalPagesFor(getPosts().length);
    const params = Array.from({ length: Math.max(0, total - 1) }, (_, i) => ({ page: String(i + 2) }));
    // Export mode needs at least one param; "1" is not a real page, so it renders a 404 page.
    return params.length > 0 ? params : [{ page: '1' }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const page = Number((await params).page);
    const path = `${BLOG.path}/page/${page}`;
    return {
        title: `Blog, page ${page}`,
        description: BLOG.description,
        alternates: { canonical: path },
        openGraph: {
            ...OG_DEFAULTS,
            title: `${BLOG.title}, page ${page}`,
            description: BLOG.description,
            url: `${SITE.url}${path}`,
            images: [OG_IMAGE],
        },
        twitter: { images: [OG_IMAGE.url] },
    };
}

export default async function BlogPageN({ params }: Props) {
    const page = Number((await params).page);
    if (!Number.isInteger(page) || page < 2 || page > totalPagesFor(getPosts().length)) notFound();
    return <BlogListing page={page} />;
}
