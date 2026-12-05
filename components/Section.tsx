'use client';

import { ReactNode } from 'react';
import HeroBackdrop, { type HeroBackdropVariant } from './HeroBackdrop';

interface SectionProps {
    children: ReactNode;
    className?: string;
    id?: string;
    /** Vertical rhythm tier. `hero` adds clearance for the fixed navbar. */
    size?: 'sm' | 'md' | 'hero' | 'none';
    /** Soft radial brand wash behind the content. */
    aura?: boolean;
    /** Optional override for the see-through PNG elements shown when `aura` is enabled. */
    backdrop?: HeroBackdropVariant;
    as?: 'section' | 'div';
    /** Narrower measure for reading-heavy sections. */
    width?: 'default' | 'narrow' | 'wide';
}

const sizes = {
    none: '',
    sm: 'py-[clamp(2.5rem,5vw,4.5rem)]',
    md: 'py-[clamp(3.5rem,7vw,7rem)]',
    hero: 'pt-[clamp(7rem,14vw,11rem)] pb-[clamp(3rem,6vw,6rem)]',
};

const widths = {
    narrow: 'max-w-3xl',
    default: 'max-w-7xl',
    wide: 'max-w-[88rem]',
};

const Section = ({
    children,
    className = '',
    id,
    size = 'md',
    aura = false,
    backdrop,
    as: Tag = 'section',
    width = 'default',
}: SectionProps) => {
    const resolvedBackdrop: HeroBackdropVariant =
        backdrop ?? (aura && size === 'hero' ? 'default' : 'none');

    return (
        <Tag
            id={id}
            className={`relative px-4 sm:px-6 lg:px-8 ${sizes[size]} ${aura ? 'aura overflow-hidden' : ''} ${className}`}
        >
            <HeroBackdrop variant={resolvedBackdrop} />
            <div className={`relative z-[1] container mx-auto ${widths[width]}`}>{children}</div>
        </Tag>
    );
};

export default Section;
