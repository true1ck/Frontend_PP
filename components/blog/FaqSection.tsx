import type { FaqItem } from '@/lib/blog';

/** Visible FAQ. The same items feed the FAQPage JSON-LD, so what Google reads is what people read. */
export default function FaqSection({ items }: { items: FaqItem[] }) {
    if (items.length === 0) return null;
    return (
        <section aria-labelledby="faq-heading">
            <h2 id="faq-heading" className="font-display text-title font-bold text-body">
                Frequently asked questions
            </h2>
            <dl className="mt-6 space-y-6">
                {items.map((f) => (
                    <div key={f.q} className="glass rounded-card p-5 sm:p-6">
                        <dt className="font-display text-subtitle font-semibold text-body">{f.q}</dt>
                        <dd className="mt-2 text-[1.0125rem] leading-relaxed text-muted">{f.a}</dd>
                    </div>
                ))}
            </dl>
        </section>
    );
}
