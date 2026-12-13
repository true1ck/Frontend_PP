import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Section from '@/components/Section';
import JsonLd from '@/components/JsonLd';
import ArticleCta from '@/components/blog/ArticleCta';
import Breadcrumbs from '@/components/blog/Breadcrumbs';
import FaqSection from '@/components/blog/FaqSection';
import PostCard from '@/components/blog/PostCard';
import PreviewBanner from '@/components/blog/PreviewBanner';
import ShareLinks from '@/components/blog/ShareLinks';
import SourcesSection from '@/components/blog/SourcesSection';
import TableOfContents from '@/components/blog/TableOfContents';
import { BLOG } from '@/lib/blog-config';
import {
    SITE_URL,
    categoryPath,
    formatDate,
    getPost,
    getPosts,
    getRelated,
    postImageUrl,
    postPath,
    tagPath,
    tagSlug,
} from '@/lib/blog';
import { blogPostingSchema, faqSchemaFor, isoWithOffset, postBreadcrumbSchema } from '@/lib/blog-seo';
import { OG_DEFAULTS } from '@/lib/seo';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
    // Static export rejects a dynamic route with no params, so an empty blog
    // (nothing published yet) gets one placeholder that renders a 404 page.
    const params = getPosts().map((p) => ({ slug: p.slug }));
    return params.length > 0 ? params : [{ slug: '_' }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const post = await getPost((await params).slug);
    if (!post) return {};
    const path = postPath(post.slug);
    const image = postImageUrl(post);
    return {
        title: post.seoTitle ?? post.title,
        description: post.description,
        alternates: { canonical: path },
        authors: [{ name: post.author }],
        keywords: post.tags,
        // A draft or scheduled post that is only visible in a preview build must never be indexed.
        robots: post.unpublished ? { index: false, follow: false } : undefined,
        openGraph: {
            ...OG_DEFAULTS,
            type: 'article',
            title: post.title,
            description: post.description,
            url: `${SITE_URL}${path}`,
            publishedTime: isoWithOffset(post.date),
            modifiedTime: isoWithOffset(post.updated ?? post.date),
            authors: [post.author],
            section: post.category.label,
            tags: post.tags,
            images: [{ url: image, width: 1200, height: 630, alt: post.title }],
        },
        twitter: { card: 'summary_large_image', title: post.title, description: post.description, images: [image] },
    };
}

export default async function BlogPostPage({ params }: Props) {
    const post = await getPost((await params).slug);
    if (!post) notFound();

    const url = `${SITE_URL}${postPath(post.slug)}`;
    const related = getRelated(post);
    const faq = faqSchemaFor(post);
    const showUpdated = post.updated && post.updated !== post.date;

    return (
        <>
            <JsonLd data={blogPostingSchema(post)} />
            <JsonLd data={postBreadcrumbSchema(post)} />
            {faq && <JsonLd data={faq} />}
            {post.unpublished && (
                <PreviewBanner
                    detail={post.draft ? 'Marked draft in the front matter.' : `Scheduled for ${formatDate(post.date)}.`}
                />
            )}

            <Section size="hero" backdrop="none">
                <div className="lg:grid lg:grid-cols-[minmax(0,46rem)_16rem] lg:justify-center lg:gap-16">
                    <article>
                        <header>
                            <Breadcrumbs
                                trail={[
                                    { name: 'Blog', href: BLOG.path },
                                    { name: post.category.label, href: categoryPath(post.category.slug) },
                                    { name: post.title },
                                ]}
                            />
                            <h1 className="mt-6 font-display text-[clamp(1.85rem,1.2rem+2.4vw,2.9rem)] font-bold leading-[1.1] tracking-tight text-body text-balance">
                                {post.title}
                            </h1>
                            <p className="mt-5 text-lead text-muted text-pretty">{post.description}</p>
                            <p className="mt-6 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-subtle">
                                <span>
                                    By <span className="font-medium text-muted">{post.author}</span>
                                </span>
                                <span aria-hidden="true">·</span>
                                <span>
                                    Published <time dateTime={post.date}>{formatDate(post.date)}</time>
                                </span>
                                {showUpdated && (
                                    <>
                                        <span aria-hidden="true">·</span>
                                        <span>
                                            Updated <time dateTime={post.updated}>{formatDate(post.updated!)}</time>
                                        </span>
                                    </>
                                )}
                                <span aria-hidden="true">·</span>
                                <span>{post.readingMinutes} min read</span>
                            </p>
                            {post.factChecked && (
                                <p className="mt-2 text-sm text-subtle">
                                    Prices, policies and links checked on {formatDate(post.factChecked)}.
                                </p>
                            )}
                        </header>

                        <div className="mt-8 lg:hidden">
                            <TableOfContents items={post.toc} variant="mobile" />
                        </div>

                        <div className="blog-prose mt-10" dangerouslySetInnerHTML={{ __html: post.html }} />

                        <div className="mt-14 space-y-14">
                            <FaqSection items={post.faq} />
                            <SourcesSection items={post.sources} />

                            {post.tags.length > 0 && (
                                <nav aria-label="Topics">
                                    <ul className="flex flex-wrap gap-2">
                                        {post.tags.map((t) => (
                                            <li key={t}>
                                                <Link
                                                    href={tagPath(tagSlug(t))}
                                                    className="inline-flex min-h-[36px] items-center rounded-pill border border-[rgb(var(--border-strong))] bg-[rgb(var(--surface))] px-3.5 text-xs font-medium text-muted transition-colors hover:border-[var(--brand)] hover:text-brand"
                                                >
                                                    #{t}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </nav>
                            )}

                            <ShareLinks url={url} title={post.title} />
                            <ArticleCta post={post} />
                        </div>
                    </article>

                    <aside className="hidden lg:block" aria-label="Table of contents">
                        <div className="blog-toc-sticky sticky top-28">
                            <TableOfContents items={post.toc} variant="sidebar" />
                        </div>
                    </aside>
                </div>

                {related.length > 0 && (
                    <section aria-labelledby="related-heading" className="mt-20">
                        <h2 id="related-heading" className="font-display text-title font-bold text-body">
                            Keep reading
                        </h2>
                        <ul className="mt-6 grid gap-6 md:grid-cols-3">
                            {related.map((p) => (
                                <li key={p.slug}>
                                    <PostCard post={p} />
                                </li>
                            ))}
                        </ul>
                    </section>
                )}
            </Section>
        </>
    );
}
