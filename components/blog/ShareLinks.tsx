import { LinkedInIcon, WhatsAppIcon } from '@/components/icons/BrandIcons';

/** Plain share links. No third-party scripts, no tracking pixels. */
export default function ShareLinks({ url, title }: { url: string; title: string }) {
    const u = encodeURIComponent(url);
    const t = encodeURIComponent(title);
    const link =
        'inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[rgb(var(--border-strong))] bg-[rgb(var(--surface))] px-4 text-sm font-medium text-muted transition-colors hover:border-[var(--brand)] hover:text-brand';
    return (
        <div className="flex flex-wrap items-center gap-3" aria-label="Share this post" role="group">
            <span className="text-sm text-subtle">Share</span>
            <a
                className={link}
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${u}`}
                target="_blank"
                rel="noopener noreferrer"
            >
                <LinkedInIcon size={16} /> LinkedIn
            </a>
            <a
                className={link}
                href={`https://wa.me/?text=${t}%20${u}`}
                target="_blank"
                rel="noopener noreferrer"
            >
                <WhatsAppIcon size={16} /> WhatsApp
            </a>
        </div>
    );
}
