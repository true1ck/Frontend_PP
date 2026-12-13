import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

interface Crumb {
    name: string;
    href?: string;
}

/** Visible breadcrumb trail. Mirrors the BreadcrumbList JSON-LD emitted by the page. */
export default function Breadcrumbs({ trail }: { trail: Crumb[] }) {
    return (
        <nav aria-label="Breadcrumb" className="text-sm text-subtle">
            <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
                {[{ name: 'Home', href: '/' }, ...trail].map((c, i, all) => (
                    <li key={c.name} className="flex items-center gap-1.5">
                        {c.href && i < all.length - 1 ? (
                            <Link href={c.href} className="transition-colors hover:text-brand">
                                {c.name}
                            </Link>
                        ) : (
                            <span aria-current="page" className="text-muted">
                                {c.name}
                            </span>
                        )}
                        {i < all.length - 1 && <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />}
                    </li>
                ))}
            </ol>
        </nav>
    );
}
