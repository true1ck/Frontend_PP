export type HeroBackdropVariant = 'default' | 'co-founder' | 'home-light' | 'none';

/** See-through transparent PNG elements (`pointer-events-none`, `z-0`) that frame
 *  hero sections in dark mode while letting `FluidBackground` show straight through
 *  them in light mode without blocking pointer events. */
export default function HeroBackdrop({ variant = 'default' }: { variant?: HeroBackdropVariant }) {
    if (variant === 'none') return null;

    if (variant === 'home-light') {
        return (
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[2] overflow-hidden select-none">
                <img
                    src="/images/hero-elements/orb-ring-left.png"
                    alt=""
                    width={960}
                    height={960}
                    loading="eager"
                    className="hero-el-slow hero-el-light-soft absolute -left-24 top-16 h-64 w-64 opacity-70 sm:-left-16 sm:h-80 sm:w-80 lg:left-2 lg:top-20 lg:h-[26rem] lg:w-[26rem]"
                />
                <img
                    src="/images/hero-elements/prism-cluster-right.png"
                    alt=""
                    width={960}
                    height={960}
                    loading="eager"
                    className="hero-el hero-el-light-soft absolute -right-24 bottom-10 h-64 w-64 opacity-70 sm:-right-14 sm:h-80 sm:w-80 lg:right-4 lg:top-24 lg:h-[26rem] lg:w-[26rem]"
                />
            </div>
        );
    }

    return (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none">
            <img
                src="/images/hero-elements/grid-crown.png"
                alt=""
                width={1440}
                height={560}
                loading="eager"
                className="hero-el-crown absolute left-1/2 top-4 w-[1100px] max-w-none -translate-x-1/2 opacity-80 sm:top-6 lg:w-[1380px]"
            />

            {variant === 'co-founder' && (
                <div className="absolute left-1/2 top-16 w-[820px] -translate-x-1/2 sm:top-14 sm:w-[1060px] lg:top-12 lg:w-[1260px]">
                    <img
                        src="/images/hero-elements/cofounder-rings.png"
                        alt=""
                        width={1440}
                        height={720}
                        loading="eager"
                        className="hero-el-slow h-auto w-full opacity-85"
                    />
                </div>
            )}

            <img
                src="/images/hero-elements/orb-ring-left.png"
                alt=""
                width={960}
                height={960}
                loading="eager"
                className="hero-el-slow hidden md:block absolute -left-28 top-14 h-72 w-72 opacity-65 lg:-left-16 lg:h-[24rem] lg:w-[24rem]"
            />
            <img
                src="/images/hero-elements/prism-cluster-right.png"
                alt=""
                width={960}
                height={960}
                loading="eager"
                className="hero-el hidden md:block absolute -right-28 top-12 h-72 w-72 opacity-65 lg:-right-16 lg:h-[24rem] lg:w-[24rem]"
            />
        </div>
    );
}
