import Link from 'next/link';
import { Rss } from 'lucide-react';
import Section from '@/components/Section';
import SectionHeading from '@/components/SectionHeading';
import Button from '@/components/Button';
import JsonLd from '@/components/JsonLd';
import { breadcrumbSchema } from '@/lib/seo';
import { BLOG } from '@/lib/blog-config';
import { getPosts, isPreview, type PostMeta } from '@/lib/blog';
import { blogIndexSchema } from '@/lib/blog-seo';
import CategoryNav from './CategoryNav';
import PostCard from './PostCard';
import Pagination from './Pagination';
import PreviewBanner from './PreviewBanner';

export const totalPagesFor = (count: number) => Math.max(1, Math.ceil(count / BLOG.postsPerPage));

/** Shared by /blog and /blog/page/[n]. */
export default function BlogListing({ page }: { page: number }) {
    const all = getPosts();
    const totalPages = totalPagesFor(all.length);
    const slice: PostMeta[] = all.slice((page - 1) * BLOG.postsPerPage, page * BLOG.postsPerPage);
    const featured = page === 1 ? slice[0] : undefined;
    const rest = featured ? slice.slice(1) : slice;

    return (
        <>
            {all.length > 0 && <JsonLd data={blogIndexSchema(all)} />}
            <JsonLd data={breadcrumbSchema([{ name: 'Blog', path: BLOG.path }])} />
            {isPreview() && <PreviewBanner />}

            <Section size="hero" aura backdrop="none">
                <SectionHeading
                    as="h1"
                    eyebrow="Blog"
                    title="Practical notes on AI, systems and growth"
                    description={BLOG.description}
                />
                <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                    <Button href="/contact?utm_source=blog&utm_medium=index&utm_campaign=blog-index" variant="outline" size="sm">
                        Talk to the team
                    </Button>
                    <a
                        href={`${BLOG.path}/rss.xml`}
                        className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-brand"
                    >
                        <Rss className="h-4 w-4" aria-hidden="true" /> RSS feed
                    </a>
                </div>
            </Section>

            <Section size="sm">
                <CategoryNav />

                {all.length === 0 ? (
                    <div className="glass mx-auto mt-10 max-w-2xl rounded-card p-8 text-center">
                        <h2 className="font-display text-title font-bold text-body">The first posts are on their way</h2>
                        <p className="mt-3 text-lead text-muted text-pretty">
                            We are writing about WhatsApp automation, working with company documents, system design and what
                            AI projects really cost. Until then, see what we build.
                        </p>
                        <div className="mt-6 flex flex-wrap justify-center gap-3">
                            <Button href="/services" variant="primary">
                                Services and pricing
                            </Button>
                            <Button href="/products" variant="outline">
                                Our products
                            </Button>
                        </div>
                    </div>
                ) : (
                    <>
                        {featured && (
                            <div className="mt-10">
                                <PostCard post={featured} featured />
                            </div>
                        )}
                        {rest.length > 0 && (
                            <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                                {rest.map((p) => (
                                    <li key={p.slug}>
                                        <PostCard post={p} />
                                    </li>
                                ))}
                            </ul>
                        )}
                        <Pagination page={page} totalPages={totalPages} />
                    </>
                )}
            </Section>

            <Section size="sm" width="narrow">
                <div className="glass rounded-card p-6 sm:p-8">
                    <h2 className="font-display text-subtitle font-bold text-body">How we write these posts</h2>
                    <ul className="mt-4 list-disc space-y-2 pl-5 text-[0.98rem] leading-relaxed text-muted marker:text-brand">
                        <li>The PandaPath team writes these posts, drawing on how we build WhatsApp assistants, document search and full products.</li>
                        <li>Every price, statistic and policy links to the page it came from, and we show the date we last checked it.</li>
                        <li>Examples that are illustrative say so. We do not publish invented clients, quotes or results.</li>
                        <li>We update a post when its facts change and show the updated date. Spotted a mistake? Tell us on <Link href="/contact?utm_source=blog&utm_medium=index&utm_campaign=correction" className="text-brand underline underline-offset-4">the contact page</Link>.</li>
                    </ul>
                </div>
            </Section>
        </>
    );
}
