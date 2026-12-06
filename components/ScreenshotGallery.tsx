'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import type { Product } from '@/lib/products';

export default function ScreenshotGallery({ shots, frame }: Pick<Product, 'shots' | 'frame'>) {
    const { theme } = useTheme();
    const [activeIndex, setActiveIndex] = useState<number | null>(null);
    const [mounted, setMounted] = useState(false);
    const touchStartX = useRef<number | null>(null);

    const grid = frame === 'phone'
        ? 'grid grid-cols-2 items-stretch gap-4 sm:grid-cols-3 lg:grid-cols-4'
        : 'grid items-stretch gap-6 lg:grid-cols-2';

    const close = useCallback(() => setActiveIndex(null), []);

    const goPrev = useCallback(() => {
        setActiveIndex((cur) => (cur === null ? null : (cur - 1 + shots.length) % shots.length));
    }, [shots.length]);

    const goNext = useCallback(() => {
        setActiveIndex((cur) => (cur === null ? null : (cur + 1) % shots.length));
    }, [shots.length]);

    useEffect(() => {
        setMounted(true);
    }, []);

    useEffect(() => {
        if (activeIndex === null) return;
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';

        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') close();
            else if (e.key === 'ArrowLeft') goPrev();
            else if (e.key === 'ArrowRight') goNext();
        };

        window.addEventListener('keydown', onKeyDown);
        return () => {
            document.body.style.overflow = prevOverflow;
            window.removeEventListener('keydown', onKeyDown);
        };
    }, [activeIndex, close, goPrev, goNext]);

    const activeShot = activeIndex !== null ? shots[activeIndex] : null;
    const isLight = theme === 'light';
    const modalSrc = activeShot
        ? isLight && activeShot.srcLight
            ? activeShot.srcLight
            : activeShot.src
        : '';

    const controlStyle = isLight
        ? { backgroundColor: '#ffffff', color: '#0f172a', borderColor: 'rgba(15, 23, 42, 0.16)' }
        : { backgroundColor: 'rgba(15, 23, 42, 0.88)', color: '#f8fafc', borderColor: 'rgba(255, 255, 255, 0.22)' };

    return (
        <>
            <ul className={grid}>
                {shots.map((shot, idx) => {
                    const renderCard = (src: string, eager: boolean) => (
                        <button
                            type="button"
                            onClick={() => setActiveIndex(idx)}
                            aria-label={`Inspect screenshot ${idx + 1} of ${shots.length}: ${shot.alt}`}
                            className="group glass card-interactive flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-card text-left"
                        >
                            <div className="w-full overflow-hidden bg-[var(--bg-subtle)]">
                                <Image
                                    src={src}
                                    alt={shot.alt}
                                    width={shot.width}
                                    height={shot.height}
                                    loading={eager ? 'eager' : undefined}
                                    className="h-auto w-full transition-transform duration-500 ease-out-expo group-hover:scale-[1.02]"
                                />
                            </div>
                            <p className="w-full flex-1 border-t border-[rgb(var(--border))] px-4 py-3 text-xs leading-relaxed text-muted">
                                {shot.alt}
                            </p>
                        </button>
                    );

                    return (
                        <li key={shot.src} className="flex">
                            {shot.srcLight ? (
                                <>
                                    <div className="theme-dark-only w-full">{renderCard(shot.src, true)}</div>
                                    <div className="theme-light-only w-full">{renderCard(shot.srcLight, true)}</div>
                                </>
                            ) : (
                                renderCard(shot.src, false)
                            )}
                        </li>
                    );
                })}
            </ul>

            {mounted && activeShot && activeIndex !== null && createPortal(
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label="Screenshot gallery viewer"
                    style={{
                        backgroundColor: isLight ? 'rgba(241, 245, 249, 0.94)' : 'rgba(4, 8, 18, 0.92)',
                        color: isLight ? '#0f172a' : '#f8fafc',
                    }}
                    onClick={(e) => {
                        if (e.target === e.currentTarget) close();
                    }}
                    onTouchStart={(e) => {
                        touchStartX.current = e.changedTouches[0]?.clientX ?? null;
                    }}
                    onTouchEnd={(e) => {
                        if (touchStartX.current === null || shots.length <= 1) return;
                        const delta = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
                        if (delta > 45) goPrev();
                        else if (delta < -45) goNext();
                        touchStartX.current = null;
                    }}
                    className="fixed inset-0 z-50 flex flex-col justify-between p-3 backdrop-blur-md sm:p-6"
                >
                    {/* Top Bar */}
                    <div className="flex items-center justify-between gap-4">
                        <div className="flex min-w-0 items-center gap-3">
                            <span
                                style={controlStyle}
                                className="shrink-0 rounded-full border px-3 py-1 font-mono text-xs font-semibold shadow-sm"
                            >
                                {activeIndex + 1} / {shots.length}
                            </span>
                            <p
                                style={{ color: isLight ? '#334155' : '#cbd5e1' }}
                                className="hidden truncate text-sm sm:block"
                            >
                                {activeShot.caption || activeShot.alt}
                            </p>
                        </div>
                        <button
                            type="button"
                            onClick={close}
                            style={controlStyle}
                            aria-label="Close screenshot viewer"
                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border shadow-sm transition hover:scale-105"
                        >
                            <X className="h-5 w-5" aria-hidden="true" />
                        </button>
                    </div>

                    {/* Center Stage with Left / Right Scroll Arrows */}
                    <div
                        onClick={(e) => {
                            if (e.target === e.currentTarget) close();
                        }}
                        className="relative my-2 flex flex-1 items-center justify-center gap-2 overflow-hidden sm:gap-5"
                    >
                        {shots.length > 1 && (
                            <button
                                type="button"
                                onClick={goPrev}
                                style={controlStyle}
                                aria-label="Previous screenshot"
                                className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full border shadow-lg transition hover:scale-105 sm:flex"
                            >
                                <ChevronLeft className="h-6 w-6" aria-hidden="true" />
                            </button>
                        )}

                        <div
                            style={{
                                borderColor: isLight ? 'rgba(15, 23, 42, 0.14)' : 'rgba(255, 255, 255, 0.14)',
                                backgroundColor: isLight ? '#ffffff' : 'rgba(9, 13, 22, 0.65)',
                            }}
                            className="flex max-h-[74vh] max-w-6xl items-center justify-center overflow-hidden rounded-xl border shadow-2xl"
                        >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src={modalSrc}
                                alt={activeShot.alt}
                                className="max-h-[74vh] max-w-full object-contain select-none"
                            />
                        </div>

                        {shots.length > 1 && (
                            <button
                                type="button"
                                onClick={goNext}
                                style={controlStyle}
                                aria-label="Next screenshot"
                                className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full border shadow-lg transition hover:scale-105 sm:flex"
                            >
                                <ChevronRight className="h-6 w-6" aria-hidden="true" />
                            </button>
                        )}
                    </div>

                    {/* Bottom Caption + Mobile Prev/Next + Dots */}
                    <div className="flex flex-col items-center gap-3 text-center">
                        <p
                            style={{ color: isLight ? '#334155' : '#cbd5e1' }}
                            className="max-w-3xl text-xs leading-relaxed sm:text-sm"
                        >
                            {activeShot.caption || activeShot.alt}
                        </p>
                        {shots.length > 1 && (
                            <div className="flex items-center gap-3">
                                <button
                                    type="button"
                                    onClick={goPrev}
                                    style={controlStyle}
                                    aria-label="Previous screenshot"
                                    className="flex h-9 w-9 items-center justify-center rounded-full border shadow-sm sm:hidden"
                                >
                                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                                </button>
                                <div className="flex items-center gap-1.5">
                                    {shots.map((s, idx) => (
                                        <button
                                            key={s.src}
                                            type="button"
                                            onClick={() => setActiveIndex(idx)}
                                            aria-label={`View screenshot ${idx + 1}`}
                                            style={{
                                                backgroundColor: idx === activeIndex
                                                    ? (isLight ? '#0284c7' : '#22d3ee')
                                                    : (isLight ? 'rgba(15, 23, 42, 0.22)' : 'rgba(255, 255, 255, 0.30)'),
                                            }}
                                            className={`h-2 rounded-full transition-all ${idx === activeIndex ? 'w-6' : 'w-2'}`}
                                        />
                                    ))}
                                </div>
                                <button
                                    type="button"
                                    onClick={goNext}
                                    style={controlStyle}
                                    aria-label="Next screenshot"
                                    className="flex h-9 w-9 items-center justify-center rounded-full border shadow-sm sm:hidden"
                                >
                                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                                </button>
                            </div>
                        )}
                    </div>
                </div>,
                document.body
            )}
        </>
    );
}
