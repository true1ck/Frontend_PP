'use client';

import { useEffect, useState } from 'react';
import { Globe } from 'lucide-react';
import {
    GEO_EVENT_NAME,
    GEO_REGIONS,
    getSavedBucket,
    setGeoBucket,
    type Bucket,
} from './GeoPricing';

export default function CurrencySwitcher() {
    const [active, setActive] = useState<Bucket>('IN');
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        const saved = getSavedBucket();
        if (saved) setActive(saved);

        const onGeoChange = (e: Event) => {
            const next = (e as CustomEvent<Bucket>).detail;
            if (next) setActive(next);
        };
        window.addEventListener(GEO_EVENT_NAME, onGeoChange);
        return () => window.removeEventListener(GEO_EVENT_NAME, onGeoChange);
    }, []);

    const currentRegion = GEO_REGIONS.find((r) => r.bucket === active) ?? GEO_REGIONS[0];

    return (
        <div className="glass rounded-2xl p-4 sm:p-5">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex items-center gap-2.5 text-xs sm:text-sm text-muted">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[rgb(var(--border))] bg-[rgb(var(--surface))] text-brand">
                        <Globe className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                        <span className="font-medium text-body">
                            Global pricing ({mounted ? currentRegion.label : 'INR (₹)'})
                        </span>
                        <span className="hidden sm:inline text-subtle">
                            {' '}— auto-detected by location ({mounted ? currentRegion.countryHint : 'India'}), or pick any currency:
                        </span>
                    </div>
                </div>

                <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Select display currency">
                    {GEO_REGIONS.map((region) => {
                        const selected = mounted ? active === region.bucket : region.bucket === 'IN';
                        return (
                            <button
                                key={region.bucket}
                                type="button"
                                onClick={() => {
                                    setActive(region.bucket);
                                    setGeoBucket(region.bucket);
                                }}
                                aria-pressed={selected}
                                className={`cursor-pointer rounded-full border px-3 py-1 font-mono text-xs transition ${
                                    selected
                                        ? 'border-[var(--brand)] bg-[var(--brand)]/15 font-semibold text-brand'
                                        : 'border-[rgb(var(--border))] bg-[rgb(var(--surface))] text-muted hover:border-[rgb(var(--border-strong))] hover:text-body'
                                }`}
                            >
                                {region.label}
                            </button>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
