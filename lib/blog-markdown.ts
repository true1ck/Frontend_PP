import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkRehype from 'remark-rehype';
import rehypeRaw from 'rehype-raw';
import rehypeSlug from 'rehype-slug';
import rehypeHighlight from 'rehype-highlight';
import rehypeExternalLinks from 'rehype-external-links';
import rehypeStringify from 'rehype-stringify';
import { visit } from 'unist-util-visit';
import { toString } from 'hast-util-to-string';
import type { Element, ElementContent, Root } from 'hast';

/**
 * Markdown to HTML for blog posts, run once at build time (static export), so
 * the article body ships as plain HTML with no client JavaScript.
 *
 * Content is repo-owned and reviewed, so raw HTML (for inline SVG diagrams) is
 * allowed. Never feed this user-submitted text.
 */

export interface TocItem {
    id: string;
    text: string;
    level: 2 | 3;
}

export interface RenderedMarkdown {
    html: string;
    toc: TocItem[];
    /** Plain text of the rendered article, used for word count and reading time. */
    text: string;
}

const CALLOUTS: Record<string, string> = {
    NOTE: 'Note',
    TIP: 'Tip',
    WARNING: 'Warning',
    EXAMPLE: 'Worked example',
    CHECKED: 'Checked against the source',
};

const el = (
    tagName: string,
    properties: Element['properties'],
    children: ElementContent[] = [],
): Element => ({ type: 'element', tagName, properties, children });

/** Structure and accessibility pass over the HTML tree. */
function rehypeArticle(toc: TocItem[]) {
    return (tree: Root) => {
        // Table of contents and heading anchors.
        visit(tree, 'element', (node: Element) => {
            if ((node.tagName === 'h2' || node.tagName === 'h3') && typeof node.properties?.id === 'string') {
                const text = toString(node);
                toc.push({ id: node.properties.id, text, level: node.tagName === 'h2' ? 2 : 3 });
                node.children.push(
                    el(
                        'a',
                        {
                            className: ['heading-anchor'],
                            href: `#${node.properties.id}`,
                            ariaLabel: `Link to this section: ${text}`,
                        },
                        [{ type: 'text', value: '#' }],
                    ),
                );
            }
        });

        // Callouts (`> [!NOTE]`), tables, code blocks and images.
        visit(tree, 'element', (node: Element, index, parent) => {
            if (!parent || index === undefined) return;

            if (node.tagName === 'blockquote') {
                const firstP = node.children.find(
                    (c): c is Element => c.type === 'element' && c.tagName === 'p',
                );
                const firstText = firstP?.children[0];
                if (firstP && firstText?.type === 'text') {
                    const m = firstText.value.match(/^\s*\[!(NOTE|TIP|WARNING|EXAMPLE|CHECKED)\]\s*/i);
                    if (m) {
                        const kind = m[1].toUpperCase();
                        firstText.value = firstText.value.slice(m[0].length);
                        node.tagName = 'aside';
                        node.properties = {
                            className: ['callout', `callout-${kind.toLowerCase()}`],
                            ariaLabel: CALLOUTS[kind],
                        };
                        node.children.unshift(
                            el('p', { className: ['callout-title'] }, [{ type: 'text', value: CALLOUTS[kind] }]),
                        );
                    }
                }
            }

            if (node.tagName === 'table') {
                parent.children[index] = el(
                    'div',
                    { className: ['table-wrap'], role: 'region', tabIndex: 0, ariaLabel: 'Table, scrolls sideways on small screens' },
                    [node],
                );
                return 'skip';
            }

            if (node.tagName === 'pre') {
                const code = node.children.find(
                    (c): c is Element => c.type === 'element' && c.tagName === 'code',
                );
                const classes = (code?.properties?.className as string[] | undefined) ?? [];
                const lang = classes.find((c) => c.startsWith('language-'))?.slice('language-'.length);
                node.properties = { ...node.properties, tabIndex: 0 };
                parent.children[index] = el(
                    'div',
                    { className: ['code-block'], ...(lang ? { dataLang: lang } : {}) },
                    [node],
                );
                return 'skip';
            }

            if (node.tagName === 'img') {
                node.properties = { ...node.properties, loading: 'lazy', decoding: 'async' };
                const title = node.properties.title;
                if (typeof title === 'string' && title && parent.type === 'element' && parent.tagName === 'p' && parent.children.length === 1) {
                    const { title: _t, ...rest } = node.properties;
                    void _t;
                    node.properties = rest;
                    (parent as Element).tagName = 'figure';
                    (parent as Element).children = [node, el('figcaption', {}, [{ type: 'text', value: title }])];
                }
            }
        });
    };
}

export async function renderMarkdown(markdown: string): Promise<RenderedMarkdown> {
    const toc: TocItem[] = [];

    const file = await unified()
        .use(remarkParse)
        .use(remarkGfm)
        .use(remarkRehype, { allowDangerousHtml: true })
        .use(rehypeRaw)
        .use(rehypeSlug)
        .use(rehypeArticle, toc)
        .use(rehypeHighlight, { detect: false, ignoreMissing: true, plainText: ['text', 'txt', 'ascii'] })
        .use(rehypeExternalLinks, {
            // Citations are editorial links: keep them followable, open them in
            // a new tab, and never leak the referrer's window handle.
            target: '_blank',
            rel: ['noopener', 'noreferrer'],
            protocols: ['http', 'https'],
        })
        .use(rehypeStringify)
        .process(markdown);

    const html = String(file);
    const text = html
        .replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ')
        .replace(/<pre[\s\S]*?<\/pre>/g, ' ') // code is skimmed, not read: leave it out of reading time
        .replace(/<[^>]+>/g, ' ')
        .replace(/&[a-z#0-9]+;/gi, ' ')
        .replace(/\s+/g, ' ')
        .trim();

    return { html, toc, text };
}
