import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Section from '@/components/Section';
import SectionHeading from '@/components/SectionHeading';
import JsonLd from '@/components/JsonLd';
import Breadcrumbs from '@/components/blog/Breadcrumbs';
import CategoryNav from '@/components/blog/CategoryNav';
import PostCard from '@/components/blog/PostCard';
import { BLOG, CATEGORIES, getCategory } from '@/lib/blog-config';
import { SITE_URL, categoryPath, getPostsByCategory } from '@/lib/blog';
import { breadcrumbSchema, OG_DEFAULTS, OG_IMAGE } from '@/lib/seo';

type Props = { params: Promise<{ category: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
    // Every configured category gets a route (export mode needs at least one);
    // a category with no published posts renders a 404 page.
    return CATEGORIES.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const category = getCategory((await params).category);
    if (!category) return {};
    return {
        title: `${category.label}: PandaPath blog`,
        description: category.description,
        alternates: { canonical: categoryPath(category.slug) },
        // A category with no published posts yet exists as a page but stays out of the index.
        robots: getPostsByCategory(category.slug).length === 0 ? { index: false, follow: true } : undefined,
        openGraph: {
            ...OG_DEFAULTS,
            title: `${category.label} | PandaPath blog`,
            description: category.description,
            url: `${SITE_URL}${categoryPath(category.slug)}`,
            images: [OG_IMAGE],
        },
        twitter: { images: [OG_IMAGE.url] },
    };
}

export default async function CategoryPage({ params }: Props) {
    const category = getCategory((await params).category);
    if (!category) notFound();
    const posts = getPostsByCategory(category.slug);

    return (
        <>
            <JsonLd
                data={breadcrumbSchema([
                    { name: 'Blog', path: BLOG.path },
                    { name: category.label, path: categoryPath(category.slug) },
                ])}
            />
            <Section size="hero" aura backdrop="none">
                <div className="mb-8 flex justify-center">
                    <Breadcrumbs trail={[{ name: 'Blog', href: BLOG.path }, { name: category.label }]} />
                </div>
                <SectionHeading as="h1" eyebrow="Category" title={category.label} description={category.description} />
            </Section>
            <Section size="sm">
                <CategoryNav current={category.slug} />
                {posts.length === 0 ? (
                    <p className="mt-10 text-center text-lead text-muted">No posts in this category yet. Check back soon.</p>
                ) : (
                    <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {posts.map((p) => (
                            <li key={p.slug}>
                                <PostCard post={p} />
                            </li>
                        ))}
                    </ul>
                )}
            </Section>
        </>
    );
}
