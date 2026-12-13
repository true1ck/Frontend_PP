import { BLOG } from '@/lib/blog-config';
import { SITE_URL, getPosts, parseDate, postPath } from '@/lib/blog';

/**
 * RSS 2.0 feed at /blog/rss.xml, generated at build time (static export).
 * Items carry the summary only; the full post lives on the site.
 */
export const dynamic = 'force-static';

const esc = (s: string) =>
    s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');

export function GET() {
    const posts = getPosts().slice(0, 50);
    const channelUrl = `${SITE_URL}${BLOG.path}`;
    const built = posts.length ? parseDate(posts[0].updated ?? posts[0].date) : new Date();

    const items = posts
        .map((p) => {
            const link = `${SITE_URL}${postPath(p.slug)}`;
            return `    <item>
      <title>${esc(p.title)}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <pubDate>${p.publishAt.toUTCString()}</pubDate>
      <dc:creator>${esc(p.author)}</dc:creator>
      <category>${esc(p.category.label)}</category>
${p.tags.map((t) => `      <category>${esc(t)}</category>`).join('\n')}
      <description>${esc(p.description)}</description>
    </item>`;
        })
        .join('\n');

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>${esc(BLOG.title)}</title>
    <link>${channelUrl}</link>
    <atom:link href="${channelUrl}/rss.xml" rel="self" type="application/rss+xml" />
    <description>${esc(BLOG.description)}</description>
    <language>en-in</language>
    <lastBuildDate>${built.toUTCString()}</lastBuildDate>
${items}
  </channel>
</rss>
`;

    return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
