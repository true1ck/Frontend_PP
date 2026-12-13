import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { renderMarkdown, type TocItem } from './blog-markdown';
import { BLOG, CATEGORIES, TAG_INDEX_MIN, getCategory, type BlogCategory } from './blog-config';

/**
 * Blog data layer. Reads content/blog/*.md at build time.
 *
 * Publishing rule (the whole point of the daily rebuild):
 *   a post is public when `draft` is not true AND its `date` is not in the
 *   future at build time. Run the build once a day and the next dated post
 *   appears by itself.
 *
 * Preview: set BLOG_PREVIEW=1 to include drafts and future posts (pages are
 * marked noindex and carry a banner). Set BLOG_NOW=2026-12-20 to pretend it is
 * another day when testing the schedule. Neither is set in production.
 */

const CONTENT_DIR = path.join(process.cwd(), 'content', 'blog');

export const SITE_URL = 'https://pandapath.in';
/** Same @id the rest of the site uses for the organisation node (see lib/seo.ts). */
export const ORG_ID = `${SITE_URL}/#organization`;

export const isPreview = () => process.env.BLOG_PREVIEW === '1';

const now = (): Date => {
    const override = process.env.BLOG_NOW;
    return override ? parseDate(override) : new Date();
};

export interface FaqItem {
    q: string;
    a: string;
}

export interface SourceItem {
    title: string;
    url: string;
    publisher?: string;
}

export interface PostMeta {
    slug: string;
    title: string;
    seoTitle?: string;
    description: string;
    /** ISO date, YYYY-MM-DD (or a full ISO timestamp), as written in the front matter. */
    date: string;
    updated?: string;
    /** Parsed instant the post goes live. */
    publishAt: Date;
    author: string;
    /** True when the byline is a named person rather than the team. */
    namedAuthor: boolean;
    tags: string[];
    category: BlogCategory;
    draft: boolean;
    /** Public path or absolute URL of the social/cover image, if any. */
    cover?: string;
    faq: FaqItem[];
    sources: SourceItem[];
    /** Date the facts, prices and links in the post were last checked. */
    factChecked?: string;
    /** Service slug (lib/content.ts) the end-of-post CTA points to. Defaults to the category's service. */
    service: string;
    /** Slugs to show first under "Keep reading". */
    related: string[];
    /** True when the post would not be public in a normal production build. */
    unpublished: boolean;
    wordCount: number;
    readingMinutes: number;
}

export interface Post extends PostMeta {
    html: string;
    toc: TocItem[];
}

/* ── Parsing ───────────────────────────────────────────────────── */

/** `2026-12-14` means 00:00 IST that day; anything with a time part is taken as written. */
export function parseDate(value: string): Date {
    const v = value.trim();
    return /^\d{4}-\d{2}-\d{2}$/.test(v) ? new Date(`${v}T00:00:00${BLOG.publishOffset}`) : new Date(v);
}

/** YAML turns an unquoted 2026-12-14 into a Date at UTC midnight; turn it back into the string that was typed. */
function dateString(value: unknown): string | undefined {
    if (value === undefined || value === null || value === '') return undefined;
    if (value instanceof Date) return value.toISOString().slice(0, 10);
    return String(value);
}

const asString = (v: unknown, fallback = ''): string => (typeof v === 'string' ? v.trim() : fallback);

function asStringArray(v: unknown): string[] {
    return Array.isArray(v) ? v.map((x) => String(x).trim()).filter(Boolean) : [];
}

export const tagSlug = (tag: string) =>
    tag
        .toLowerCase()
        .replace(/&/g, ' and ')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');

interface Raw {
    meta: PostMeta;
    body: string;
}

function readPostFile(file: string): Raw | null {
    const source = fs.readFileSync(path.join(CONTENT_DIR, file), 'utf8');
    const { data, content } = matter(source);
    const slug = asString(data.slug) || file.replace(/\.md$/, '');
    const category = getCategory(asString(data.category));
    if (!category) {
        throw new Error(
            `content/blog/${file}: unknown category "${data.category}". Use one of: ${CATEGORIES.map((c) => c.slug).join(', ')}`,
        );
    }
    const date = dateString(data.date);
    if (!date) throw new Error(`content/blog/${file}: front matter needs a "date".`);

    const publishAt = parseDate(date);
    if (Number.isNaN(publishAt.getTime())) throw new Error(`content/blog/${file}: "date" is not a valid date (${date}).`);

    const draft = data.draft === true;
    const author = asString(data.author) || BLOG.defaultAuthor;
    const wordCount = content.split(/\s+/).filter(Boolean).length;

    const faq: FaqItem[] = Array.isArray(data.faq)
        ? data.faq
              .map((f: { q?: unknown; a?: unknown; question?: unknown; answer?: unknown }) => ({
                  q: asString(f.q ?? f.question),
                  a: asString(f.a ?? f.answer),
              }))
              .filter((f: FaqItem) => f.q && f.a)
        : [];

    const sources: SourceItem[] = Array.isArray(data.sources)
        ? data.sources
              .map((s: { title?: unknown; url?: unknown; publisher?: unknown }) => ({
                  title: asString(s.title),
                  url: asString(s.url),
                  publisher: asString(s.publisher) || undefined,
              }))
              .filter((s: SourceItem) => s.title && s.url)
        : [];

    const meta: PostMeta = {
        slug,
        title: asString(data.title),
        seoTitle: asString(data.seoTitle) || undefined,
        description: asString(data.description),
        date,
        updated: dateString(data.updated),
        publishAt,
        author,
        namedAuthor: author !== BLOG.defaultAuthor,
        tags: asStringArray(data.tags),
        category,
        draft,
        cover: asString(data.cover) || undefined,
        faq,
        sources,
        factChecked: dateString(data.factChecked),
        service: asString(data.service) || category.service,
        related: asStringArray(data.related),
        unpublished: draft || publishAt.getTime() > now().getTime(),
        wordCount,
        readingMinutes: Math.max(1, Math.round(wordCount / BLOG.wordsPerMinute)),
    };

    if (!meta.title || !meta.description) {
        throw new Error(`content/blog/${file}: front matter needs "title" and "description".`);
    }
    return { meta, body: content };
}

/* ── Loading ───────────────────────────────────────────────────── */

let rawCache: Raw[] | null = null;

function loadRaw(): Raw[] {
    if (rawCache) return rawCache;
    if (!fs.existsSync(CONTENT_DIR)) return (rawCache = []);

    const files = fs.readdirSync(CONTENT_DIR).filter((f) => f.endsWith('.md') && !f.startsWith('_'));
    const all = files.map(readPostFile).filter((p): p is Raw => p !== null);

    const seen = new Map<string, string>();
    for (const p of all) {
        if (seen.has(p.meta.slug)) throw new Error(`Duplicate blog slug "${p.meta.slug}".`);
        seen.set(p.meta.slug, p.meta.slug);
    }

    // Newest first; slug as a stable tie-break so the order never flaps between builds.
    all.sort((a, b) => b.meta.publishAt.getTime() - a.meta.publishAt.getTime() || a.meta.slug.localeCompare(b.meta.slug));
    return (rawCache = all);
}

/** Posts visible in this build: published, or everything when BLOG_PREVIEW=1. */
export function getPosts(): PostMeta[] {
    return loadRaw()
        .map((r) => r.meta)
        .filter((m) => isPreview() || !m.unpublished);
}

const postCache = new Map<string, Post>();

export async function getPost(slug: string): Promise<Post | undefined> {
    const hit = postCache.get(slug);
    if (hit) return hit;
    const raw = loadRaw().find((r) => r.meta.slug === slug);
    if (!raw || (!isPreview() && raw.meta.unpublished)) return undefined;
    const { html, toc, text } = await renderMarkdown(raw.body);
    const wordCount = text.split(/\s+/).filter(Boolean).length;
    const post: Post = {
        ...raw.meta,
        html,
        toc,
        wordCount,
        readingMinutes: Math.max(1, Math.round(wordCount / BLOG.wordsPerMinute)),
    };
    postCache.set(slug, post);
    return post;
}

export const getPostMeta = (slug: string): PostMeta | undefined => getPosts().find((p) => p.slug === slug);

/* ── Taxonomy ──────────────────────────────────────────────────── */

export interface TagSummary {
    slug: string;
    label: string;
    count: number;
}

export function getTags(): TagSummary[] {
    const map = new Map<string, TagSummary>();
    for (const post of getPosts()) {
        for (const tag of post.tags) {
            const slug = tagSlug(tag);
            if (!slug) continue;
            const cur = map.get(slug);
            if (cur) cur.count += 1;
            else map.set(slug, { slug, label: tag, count: 1 });
        }
    }
    return [...map.values()].sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));
}

export const getPostsByTag = (slug: string): PostMeta[] =>
    getPosts().filter((p) => p.tags.some((t) => tagSlug(t) === slug));

export const getPostsByCategory = (slug: string): PostMeta[] =>
    getPosts().filter((p) => p.category.slug === slug);

export function getCategoriesInUse(): (BlogCategory & { count: number })[] {
    const posts = getPosts();
    return CATEGORIES.map((c) => ({ ...c, count: posts.filter((p) => p.category.slug === c.slug).length })).filter(
        (c) => c.count > 0,
    );
}

/* ── Related posts ─────────────────────────────────────────────── */

/**
 * Hand-picked `related:` slugs first, then by shared tags (2 points each) and
 * same category (1 point). Newer wins a tie, because the list is already newest first.
 */
export function getRelated(post: PostMeta, limit = 3): PostMeta[] {
    const all = getPosts().filter((p) => p.slug !== post.slug);
    const picked = post.related
        .map((slug) => all.find((p) => p.slug === slug))
        .filter((p): p is PostMeta => Boolean(p));

    const tagSet = new Set(post.tags.map(tagSlug));
    const scored = all
        .filter((p) => !picked.includes(p))
        .map((p) => ({
            p,
            score: p.tags.filter((t) => tagSet.has(tagSlug(t))).length * 2 + (p.category.slug === post.category.slug ? 1 : 0),
        }))
        .filter((x) => x.score > 0)
        .sort((a, b) => b.score - a.score);

    return [...picked, ...scored.map((s) => s.p)].slice(0, limit);
}

/* ── Formatting helpers ────────────────────────────────────────── */

const dateFormat = new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'Asia/Kolkata',
});

export const formatDate = (iso: string): string => dateFormat.format(parseDate(iso));

/** Absolute URL of the post's share image: its own cover, else the site-wide one. */
export function postImageUrl(post: PostMeta): string {
    const cover = post.cover;
    if (!cover) return `${SITE_URL}/images/og-cover.png`;
    return /^https?:\/\//.test(cover) ? cover : `${SITE_URL}${cover.startsWith('/') ? '' : '/'}${cover}`;
}

export const postPath = (slug: string) => `${BLOG.path}/${slug}`;
export const tagPath = (slug: string) => `${BLOG.path}/tag/${slug}`;
export const categoryPath = (slug: string) => `${BLOG.path}/category/${slug}`;

/** Entries for app/sitemap.ts. Empty when nothing is published, so an empty blog is not advertised. */
export function getBlogSitemapEntries(): { path: string; lastModified: Date; priority: number; changeFrequency: 'daily' | 'weekly' | 'monthly' }[] {
    const posts = getPosts();
    if (posts.length === 0) return [];

    const newest = posts.reduce((a, b) => (a.publishAt > b.publishAt ? a : b));
    const entries: ReturnType<typeof getBlogSitemapEntries> = [
        { path: BLOG.path, lastModified: parseDate(newest.updated ?? newest.date), priority: 0.8, changeFrequency: 'daily' },
    ];
    for (const post of posts) {
        entries.push({
            path: postPath(post.slug),
            lastModified: parseDate(post.updated ?? post.date),
            priority: 0.7,
            changeFrequency: 'monthly',
        });
    }
    for (const tag of getTags().filter((t) => t.count >= TAG_INDEX_MIN)) {
        entries.push({ path: tagPath(tag.slug), lastModified: parseDate(newest.date), priority: 0.4, changeFrequency: 'weekly' });
    }
    for (const cat of getCategoriesInUse()) {
        entries.push({ path: categoryPath(cat.slug), lastModified: parseDate(newest.date), priority: 0.5, changeFrequency: 'weekly' });
    }
    return entries;
}
