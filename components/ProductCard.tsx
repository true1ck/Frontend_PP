import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import type { Product } from '@/lib/products';

export default function ProductCard({ product }: { product: Product }) {
    return (
        <Link
            href={`/products/${product.slug}`}
            className="group glass card-interactive flex h-full flex-col overflow-hidden rounded-card"
        >
            {product.cover && (
                <div className="relative aspect-[16/9] overflow-hidden bg-[var(--bg-subtle)]">
                    <Image
                        src={product.cover.src}
                        alt={product.cover.alt}
                        fill
                        loading="eager"
                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        className="theme-dark-only object-cover object-center transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]"
                    />
                    <Image
                        src={(product.coverLight ?? product.cover).src}
                        alt={(product.coverLight ?? product.cover).alt}
                        fill
                        loading="eager"
                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        className="theme-light-only object-cover object-center transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]"
                    />
                </div>
            )}
            <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg font-bold font-display text-body transition-colors group-hover:text-brand">
                        {product.name}
                    </h3>
                    <ArrowRight
                        className="h-4 w-4 shrink-0 text-subtle transition-all duration-300 ease-out-expo group-hover:translate-x-0.5 group-hover:text-brand"
                        aria-hidden="true"
                    />
                </div>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted">
                    {product.tagline}
                </p>
                <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Platforms">
                    {product.platforms.map((platform) => (
                        <li
                            key={platform}
                            className="rounded-pill border border-[rgb(var(--border))] px-2.5 py-1 font-mono text-[0.65rem] text-subtle"
                        >
                            {platform}
                        </li>
                    ))}
                    {product.plannedPlatforms && product.plannedPlatforms.length > 0 && (
                        <li className="rounded-pill border border-dashed border-[rgb(var(--border))] px-2.5 py-1 font-mono text-[0.65rem] text-subtle">
                            +{product.plannedPlatforms.join('/')} planned
                        </li>
                    )}
                </ul>
            </div>
        </Link>
    );
}
