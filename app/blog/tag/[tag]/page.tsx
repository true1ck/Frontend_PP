import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Section from '@/components/Section';
import SectionHeading from '@/components/SectionHeading';
import JsonLd from '@/components/JsonLd';
import Breadcrumbs from '@/components/blog/Breadcrumbs';
import CategoryNav from '@/components/blog/CategoryNav';
import PostCard from '@/components/blog/PostCard';
import { BLOG, TAG_INDEX_MIN } from '@/lib/blog-config';
import { getPostsByTag, getTags, SITE_URL, tagPath } from '@/lib/blog';
import { breadcrumbSchema, OG_DEFAULTS, OG_IMAGE } from '@/lib/seo';

type Props = { params: Promise<{ tag: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
    // See app/blog/[slug]/page.tsx: export mode needs at least one param.
    const params = getTags().map((t) => ({ tag: t.slug }));
    return params.length > 0 ? params : [{ tag: '_' }];
}

const labelFor = (slug: string) => getTags().find((t) => t.slug === slug)?.label ?? slug;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const slug = (await params).tag;
    const label = labelFor(slug);
    const count = getPostsByTag(slug).length;
    const description = `Posts tagged ${label} on the PandaPath blog: ${count} ${count === 1 ? 'article' : 'articles'} on practical AI, systems and growth.`;
    return {
        title: `${label}: posts on the PandaPath blog`,
        description,
        alternates: { canonical: tagPath(slug) },
        // A tag page with a couple of posts is a thin duplicate of the posts themselves: keep it out of the index until it has real depth.
        robots: count < TAG_INDEX_MIN ? { index: false, follow: true } : undefined,
        openGraph: {
            ...OG_DEFAULTS,
            title: `${label} | PandaPath blog`,
            description,
            url: `${SITE_URL}${tagPath(slug)}`,
            images: [OG_IMAGE],
        },
        twitter: { images: [OG_IMAGE.url] },
    };
}

export default async function TagPage({ params }: Props) {
    const slug = (await params).tag;
    const posts = getPostsByTag(slug);
    if (posts.length === 0) notFound();
    const label = labelFor(slug);

    return (
        <>
            <JsonLd
                data={breadcrumbSchema([
                    { name: 'Blog', path: BLOG.path },
                    { name: `Tag: ${label}`, path: tagPath(slug) },
                ])}
            />
            <Section size="hero" aura backdrop="none">
                <div className="mb-8 flex justify-center">
                    <Breadcrumbs trail={[{ name: 'Blog', href: BLOG.path }, { name: `Tag: ${label}` }]} />
                </div>
                <SectionHeading
                    as="h1"
                    eyebrow="Tag"
                    title={label}
                    description={`${posts.length} ${posts.length === 1 ? 'post' : 'posts'} tagged ${label}.`}
                />
            </Section>
            <Section size="sm">
                <CategoryNav />
                <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {posts.map((p) => (
                        <li key={p.slug}>
                            <PostCard post={p} />
                        </li>
                    ))}
                </ul>
            </Section>
        </>
    );
}
