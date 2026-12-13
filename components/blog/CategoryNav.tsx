import Link from 'next/link';
import { categoryPath, getCategoriesInUse } from '@/lib/blog';
import { BLOG } from '@/lib/blog-config';

/** Category chips shown above listings. `current` is the active category slug, or undefined on the index. */
export default function CategoryNav({ current }: { current?: string }) {
    const categories = getCategoriesInUse();
    if (categories.length === 0) return null;

    const chip = (active: boolean) =>
        `inline-flex min-h-[40px] items-center rounded-pill border px-4 text-sm font-medium transition-colors ${
            active
                ? 'border-[var(--brand)] bg-[rgb(var(--surface-hover))] text-brand'
                : 'border-[rgb(var(--border-strong))] bg-[rgb(var(--surface))] text-muted hover:border-[var(--brand)] hover:text-brand'
        }`;

    return (
        <nav aria-label="Blog categories">
            <ul className="flex flex-wrap gap-2.5">
                <li>
                    <Link href={BLOG.path} className={chip(!current)} aria-current={!current ? 'page' : undefined}>
                        All posts
                    </Link>
                </li>
                {categories.map((c) => (
                    <li key={c.slug}>
                        <Link
                            href={categoryPath(c.slug)}
                            className={chip(current === c.slug)}
                            aria-current={current === c.slug ? 'page' : undefined}
                        >
                            {c.label}
                        </Link>
                    </li>
                ))}
            </ul>
        </nav>
    );
}
