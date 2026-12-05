import Image from 'next/image';
import type { Product } from '@/lib/products';

export default function ScreenshotGallery({ shots, frame }: Pick<Product, 'shots' | 'frame'>) {
    const grid = frame === 'phone'
        ? 'grid grid-cols-2 items-stretch gap-4 sm:grid-cols-3 lg:grid-cols-4'
        : 'grid items-stretch gap-6 lg:grid-cols-2';

    return (
        <ul className={grid}>
            {shots.map((shot) => (
                <li key={shot.src} className="flex">
                    <a
                        href={shot.src}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open full-size screenshot: ${shot.alt}`}
                        className="group glass card-interactive flex w-full flex-col overflow-hidden rounded-card"
                    >
                        <div className="overflow-hidden bg-[var(--bg-subtle)]">
                            <Image
                                src={shot.src}
                                alt={shot.alt}
                                width={shot.width}
                                height={shot.height}
                                className="h-auto w-full transition-transform duration-500 ease-out-expo group-hover:scale-[1.02]"
                            />
                        </div>
                        <p className="flex-1 border-t border-[rgb(var(--border))] px-4 py-3 text-xs leading-relaxed text-muted">
                            {shot.alt}
                        </p>
                    </a>
                </li>
            ))}
        </ul>
    );
}
