import type { TocItem } from '@/lib/blog-markdown';

/**
 * "On this page" list. Rendered twice by the article page: a collapsible block
 * for small screens and a sticky sidebar for large ones, both plain HTML.
 */
export default function TableOfContents({ items, variant }: { items: TocItem[]; variant: 'mobile' | 'sidebar' }) {
    if (items.length < 3) return null;

    const list = (
        <ul className="toc">
            {items.map((item) => (
                <li key={item.id} className={item.level === 3 ? 'toc-l3' : undefined}>
                    <a href={`#${item.id}`}>{item.text}</a>
                </li>
            ))}
        </ul>
    );

    if (variant === 'mobile') {
        return (
            <details className="glass rounded-card px-5 py-4 lg:hidden">
                <summary className="cursor-pointer text-sm font-semibold text-body">On this page</summary>
                <nav aria-label="On this page" className="mt-3">
                    {list}
                </nav>
            </details>
        );
    }

    return (
        <nav aria-label="On this page" className="hidden lg:block">
            <p className="mb-3 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-subtle">On this page</p>
            {list}
        </nav>
    );
}
