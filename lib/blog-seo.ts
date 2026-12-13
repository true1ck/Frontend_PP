import { breadcrumbSchema } from './seo';
import { BLOG } from './blog-config';
import { ORG_ID, SITE_URL, postImageUrl, postPath, type Post, type PostMeta } from './blog';

/**
 * Structured data for the blog. Kept apart from lib/seo.ts on purpose: that file
 * holds the site-wide schema, this one only the blog's, so the two never collide
 * in a merge. Everything here describes content that is visible on the page.
 */

const BLOG_ID = `${SITE_URL}${BLOG.path}#blog`;

/** `2026-12-14` becomes `2026-12-14T00:00:00+05:30`, the instant the post goes live. */
export const isoWithOffset = (value: string): string =>
    /^\d{4}-\d{2}-\d{2}$/.test(value) ? `${value}T00:00:00${BLOG.publishOffset}` : value;

const orgNode = {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: 'PandaPath',
    url: SITE_URL,
    logo: { '@type': 'ImageObject', url: `${SITE_URL}/images/logo.png`, width: 256, height: 246 },
};

export function blogPostingSchema(post: Post) {
    const url = `${SITE_URL}${postPath(post.slug)}`;
    return {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        '@id': `${url}#article`,
        mainEntityOfPage: { '@type': 'WebPage', '@id': url },
        url,
        headline: post.title.slice(0, 110),
        description: post.description,
        image: [postImageUrl(post)],
        datePublished: isoWithOffset(post.date),
        dateModified: isoWithOffset(post.updated ?? post.date),
        author: post.namedAuthor
            ? { '@type': 'Person', name: post.author }
            : { '@type': 'Organization', '@id': ORG_ID, name: 'PandaPath', url: SITE_URL },
        publisher: orgNode,
        isPartOf: { '@type': 'Blog', '@id': BLOG_ID, name: BLOG.title, url: `${SITE_URL}${BLOG.path}` },
        articleSection: post.category.label,
        keywords: post.tags.join(', '),
        wordCount: post.wordCount,
        timeRequired: `PT${post.readingMinutes}M`,
        inLanguage: 'en-IN',
    };
}

export function postBreadcrumbSchema(post: PostMeta) {
    return breadcrumbSchema([
        { name: 'Blog', path: BLOG.path },
        { name: post.category.label, path: `${BLOG.path}/category/${post.category.slug}` },
        { name: post.title, path: postPath(post.slug) },
    ]);
}

/** Only emitted when the post shows the same questions and answers on the page. */
export function faqSchemaFor(post: PostMeta) {
    if (post.faq.length === 0) return null;
    return {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: post.faq.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
    };
}

export function blogIndexSchema(posts: PostMeta[]) {
    return {
        '@context': 'https://schema.org',
        '@type': 'Blog',
        '@id': BLOG_ID,
        name: BLOG.title,
        description: BLOG.description,
        url: `${SITE_URL}${BLOG.path}`,
        inLanguage: 'en-IN',
        publisher: orgNode,
        blogPost: posts.slice(0, 20).map((p) => ({
            '@type': 'BlogPosting',
            headline: p.title.slice(0, 110),
            url: `${SITE_URL}${postPath(p.slug)}`,
            datePublished: isoWithOffset(p.date),
        })),
    };
}
