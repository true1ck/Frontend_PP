export type HeroBackdropVariant = 'default' | 'co-founder' | 'home-light' | 'none';

/** See-through B+C transparent PNG elements (`pointer-events-none`, `z-0`):
 *  isometric frosted AI/App planes + peripheral telemetry traces confined strictly
 *  to outer flanking margins so central copy always sits on an open, clean stage. */
export default function HeroBackdrop({ variant = 'default' }: { variant?: HeroBackdropVariant }) {
    if (variant === 'none') return null;

    if (variant === 'home-light') {
        return (
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[2] overflow-hidden select-none">
                <img
                    src="/images/hero-elements/tech-left-light.png"
                    alt=""
                    width={420}
                    height={760}
                    loading="eager"
                    className="hero-el-slow hidden lg:block absolute left-0 top-16 h-auto w-[280px] xl:w-[350px] 2xl:w-[400px] opacity-90"
                />
                <img
                    src="/images/hero-elements/tech-right-light.png"
                    alt=""
                    width={420}
                    height={760}
                    loading="eager"
                    className="hero-el hidden lg:block absolute right-0 top-16 h-auto w-[280px] xl:w-[350px] 2xl:w-[400px] opacity-90"
                />
            </div>
        );
    }

    const prefix = variant === 'co-founder' ? 'cofounder' : 'tech';

    return (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 hidden overflow-hidden select-none md:block">
            {/* Dark-mode flanking elements */}
            <img
                src={`/images/hero-elements/${prefix}-left-dark.png`}
                alt=""
                width={420}
                height={760}
                loading="eager"
                className="theme-dark-only hero-el-slow absolute left-0 top-10 h-auto w-[210px] lg:w-[290px] xl:w-[355px] opacity-85"
            />
            <img
                src={`/images/hero-elements/${prefix}-right-dark.png`}
                alt=""
                width={420}
                height={760}
                loading="eager"
                className="theme-dark-only hero-el absolute right-0 top-10 h-auto w-[210px] lg:w-[290px] xl:w-[355px] opacity-85"
            />

            {/* Light-mode flanking elements */}
            <img
                src={`/images/hero-elements/${prefix}-left-light.png`}
                alt=""
                width={420}
                height={760}
                loading="eager"
                className="theme-light-only hero-el-slow absolute left-0 top-10 h-auto w-[210px] lg:w-[290px] xl:w-[355px] opacity-85"
            />
            <img
                src={`/images/hero-elements/${prefix}-right-light.png`}
                alt=""
                width={420}
                height={760}
                loading="eager"
                className="theme-light-only hero-el absolute right-0 top-10 h-auto w-[210px] lg:w-[290px] xl:w-[355px] opacity-85"
            />
        </div>
    );
}
