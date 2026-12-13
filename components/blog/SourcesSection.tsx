import type { SourceItem } from '@/lib/blog';

/** Every price, statistic and policy claim in a post links to one of these. */
export default function SourcesSection({ items, checked }: { items: SourceItem[]; checked?: string }) {
    if (items.length === 0) return null;
    return (
        <section aria-labelledby="sources-heading">
            <h2 id="sources-heading" className="font-display text-title font-bold text-body">
                Sources
            </h2>
            {checked && <p className="mt-2 text-sm text-subtle">Prices, policies and links checked on {checked}.</p>}
            <ol className="mt-4 list-decimal space-y-2.5 pl-6 text-[0.95rem] leading-relaxed text-muted marker:text-brand">
                {items.map((s) => (
                    <li key={s.url}>
                        <a
                            href={s.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-brand underline underline-offset-4"
                        >
                            {s.title}
                        </a>
                        {s.publisher && <span className="text-subtle"> ({s.publisher})</span>}
                    </li>
                ))}
            </ol>
        </section>
    );
}
