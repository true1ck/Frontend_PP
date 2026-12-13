import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { BLOG } from '@/lib/blog-config';

interface PaginationProps {
    page: number;
    totalPages: number;
}

const hrefFor = (page: number) => (page <= 1 ? BLOG.path : `${BLOG.path}/page/${page}`);

export default function Pagination({ page, totalPages }: PaginationProps) {
    if (totalPages <= 1) return null;
    const link =
        'inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[rgb(var(--border-strong))] bg-[rgb(var(--surface))] px-5 text-sm font-semibold text-body transition-colors hover:border-[var(--brand)] hover:text-brand';
    return (
        <nav aria-label="Blog pages" className="mt-12 flex items-center justify-between gap-4">
            {page > 1 ? (
                <Link href={hrefFor(page - 1)} rel="prev" className={link}>
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Newer posts
                </Link>
            ) : (
                <span />
            )}
            <p className="text-sm text-subtle">
                Page {page} of {totalPages}
            </p>
            {page < totalPages ? (
                <Link href={hrefFor(page + 1)} rel="next" className={link}>
                    Older posts <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
            ) : (
                <span />
            )}
        </nav>
    );
}
