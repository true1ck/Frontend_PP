import Image from 'next/image';
import type { Product } from '@/lib/products';

export default function ScreenshotGallery({ shots, frame }: Pick<Product, 'shots' | 'frame'>) {
    const grid = frame === 'phone'
        ? 'grid grid-cols-2 items-start gap-4 sm:grid-cols-3 lg:grid-cols-4'
        : 'grid items-start gap-6 lg:grid-cols-2';

    return (
        <ul className={grid}>
            {shots.map((shot) => (
                <li key={shot.src}>
                    <a
                        href={shot.src}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open full-size screenshot: ${shot.alt}`}
                        className="group glass card-interactive block overflow-hidden rounded-card"
                    >
                        <Image
                            src={shot.src}
                            alt={shot.alt}
                            width={shot.width}
                            height={shot.height}
                            className="h-auto w-full transition-transform duration-500 ease-out-expo group-hover:scale-[1.02]"
                        />
                    </a>
                </li>
            ))}
        </ul>
    );
}
