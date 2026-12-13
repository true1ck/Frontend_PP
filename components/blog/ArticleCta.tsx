import { ArrowRight } from 'lucide-react';
import Button from '@/components/Button';
import Price from '@/components/Price';
import { services } from '@/lib/content';
import { contactUrl } from '@/lib/blog-config';
import type { PostMeta } from '@/lib/blog';

const COPY: Record<string, { heading: string; text: string }> = {
    'whatsapp-ai-bot': {
        heading: 'Want an assistant like this on your WhatsApp number?',
        text: 'Tell us what your customers ask most. We scope it on a 20-minute call and quote a fixed price before any work starts.',
    },
    'rag-knowledge-system': {
        heading: 'Want your team to search your own documents in plain English?',
        text: 'Bring a few of the documents people hunt through today. We will tell you honestly whether retrieval will work on them and what it would cost.',
    },
    'full-ai-product-build': {
        heading: 'Building something with AI in it?',
        text: 'Talk to the engineer who would build it. You get a fixed quote and a delivery date, not a proposal deck.',
    },
    'full-stack-web-backend': {
        heading: 'Need a backend that holds up under real traffic?',
        text: 'Describe what you are building and where it hurts today. We will review the design with you on a short call.',
    },
    'website-web-design': {
        heading: 'Want a website that search engines and people both understand?',
        text: 'Share your current site or idea. We will tell you what to fix first and what to leave alone.',
    },
    'ai-business-audit': {
        heading: 'Not sure where AI would actually pay off for you?',
        text: 'The AI & Architecture Audit is a two-hour working session that ends with a written, costed list of what to build first. The fee is credited against your first build with us.',
    },
};

/** End-of-post call to action. Links to /contact with the post's slug as the UTM campaign. */
export default function ArticleCta({ post }: { post: PostMeta }) {
    const service = services.find((s) => s.slug === post.service);
    const copy = COPY[post.service] ?? COPY['ai-business-audit'];
    return (
        <aside aria-labelledby="cta-heading" className="glass-strong rounded-card p-7 sm:p-9">
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-brand">Work with PandaPath</p>
            <h2 id="cta-heading" className="mt-3 font-display text-title font-bold text-body text-balance">
                {copy.heading}
            </h2>
            <p className="mt-3 max-w-prose text-lead text-muted text-pretty">{copy.text}</p>
            {service && (
                <p className="mt-4 text-sm text-subtle">
                    {service.title}: from <Price value={service.priceFrom} className="font-semibold text-body tabular" />
                    <span aria-hidden="true"> · </span>
                    {service.timeline}
                </p>
            )}
            <div className="mt-6 flex flex-wrap items-center gap-3">
                <Button href={contactUrl(post.slug)} size="lg" trailingIcon={<ArrowRight className="h-4 w-4" />}>
                    Book a free 20-minute call
                </Button>
                {service && (
                    <Button href={`/services#${service.slug}`} variant="outline" size="lg">
                        See the service
                    </Button>
                )}
            </div>
        </aside>
    );
}
