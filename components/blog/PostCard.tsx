import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import Card from '@/components/Card';
import { formatDate, postPath, type PostMeta } from '@/lib/blog';

interface PostCardProps {
    post: PostMeta;
    /** Larger layout for the newest post at the top of the index. */
    featured?: boolean;
}

/** One post in a listing. The whole card is clickable through the title link. */
export default function PostCard({ post, featured = false }: PostCardProps) {
    return (
        <Card as="article" className={`relative flex h-full flex-col ${featured ? 'sm:p-9' : ''}`}>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs">
                <span className="rounded-pill border border-[rgb(var(--border-strong))] bg-[rgb(var(--surface))] px-3 py-1 font-mono uppercase tracking-[0.12em] text-brand">
                    {post.category.label}
                </span>
                {post.unpublished && (
                    <span className="rounded-pill bg-[rgb(217_119_6/0.16)] px-3 py-1 font-mono uppercase tracking-[0.12em] text-body">
                        {post.draft ? 'Draft' : 'Scheduled'}
                    </span>
                )}
            </div>

            <h3
                className={`mt-4 font-display font-bold text-body text-balance ${
                    featured ? 'text-title' : 'text-subtitle'
                }`}
            >
                <Link href={postPath(post.slug)} className="post-card-link">
                    {post.title}
                </Link>
            </h3>

            <p className={`mt-3 text-muted text-pretty ${featured ? 'text-lead' : 'text-[0.95rem] leading-relaxed'}`}>
                {post.description}
            </p>

            <div className="mt-auto flex items-center justify-between gap-3 pt-5 text-sm text-subtle">
                <p>
                    <time dateTime={post.date}>{formatDate(post.date)}</time>
                    <span aria-hidden="true"> · </span>
                    {post.readingMinutes} min read
                </p>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
            </div>
        </Card>
    );
}
