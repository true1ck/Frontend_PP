'use client';

import { useEffect } from 'react';

/**
 * Client-side counterpart to cloudflare/geo-pricing-worker.js — same bucket
 * logic, same data-prices contract, running via public geo-IP lookup and
 * supporting interactive currency switching on /services and /contact.
 *
 * `IN` stays the static SSR fallback before client geo resolution completes.
 */
const FOREIGN_DOMAIN = /(^|\.)pandapath\.site$/;

const EU_COUNTRIES = new Set([
    'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IE',
    'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE',
]);

const AU_COUNTRIES = new Set(['AU', 'NZ']);
const AE_COUNTRIES = new Set(['AE', 'SA', 'QA', 'KW', 'BH', 'OM']);

export type Bucket = 'IN' | 'US' | 'GB' | 'EU' | 'CA' | 'AU' | 'SG' | 'AE' | 'JP' | 'CH' | 'default';

export interface GeoRegionInfo {
    bucket: Bucket;
    currency: string;
    symbol: string;
    label: string;
    countryHint: string;
}

export const GEO_REGIONS: GeoRegionInfo[] = [
    { bucket: 'IN', currency: 'INR', symbol: '₹', label: 'INR (₹)', countryHint: 'India' },
    { bucket: 'US', currency: 'USD', symbol: '$', label: 'USD ($)', countryHint: 'United States' },
    { bucket: 'GB', currency: 'GBP', symbol: '£', label: 'GBP (£)', countryHint: 'United Kingdom' },
    { bucket: 'EU', currency: 'EUR', symbol: '€', label: 'EUR (€)', countryHint: 'Europe' },
    { bucket: 'CA', currency: 'CAD', symbol: 'CA$', label: 'CAD (CA$)', countryHint: 'Canada' },
    { bucket: 'AU', currency: 'AUD', symbol: 'A$', label: 'AUD (A$)', countryHint: 'Australia / NZ' },
    { bucket: 'SG', currency: 'SGD', symbol: 'S$', label: 'SGD (S$)', countryHint: 'Singapore' },
    { bucket: 'AE', currency: 'AED', symbol: 'AED', label: 'AED', countryHint: 'UAE & Gulf' },
    { bucket: 'JP', currency: 'JPY', symbol: '¥', label: 'JPY (¥)', countryHint: 'Japan' },
    { bucket: 'CH', currency: 'CHF', symbol: 'CHF', label: 'CHF', countryHint: 'Switzerland' },
    { bucket: 'default', currency: 'USD', symbol: '$', label: 'Global ($ USD)', countryHint: 'Rest of World' },
];

export const GEO_CACHE_KEY = 'pp_geo_bucket';
export const GEO_DETAILS_KEY = 'pp_geo_details';
export const GEO_EVENT_NAME = 'pp-geo-change';

export function bucketFor(country: string): Bucket {
    const code = (country || '').toUpperCase();
    if (code === 'IN') return 'IN';
    if (code === 'US') return 'US';
    if (code === 'GB') return 'GB';
    if (code === 'CA') return 'CA';
    if (code === 'SG') return 'SG';
    if (code === 'JP') return 'JP';
    if (code === 'CH') return 'CH';
    if (AU_COUNTRIES.has(code)) return 'AU';
    if (AE_COUNTRIES.has(code)) return 'AE';
    if (EU_COUNTRIES.has(code)) return 'EU';
    return 'default';
}

export function applySwap(bucket: Bucket) {
    document.querySelectorAll<HTMLElement>('[data-prices]').forEach((el) => {
        try {
            const prices = JSON.parse(el.getAttribute('data-prices') || '{}');
            el.textContent = prices[bucket] ?? prices.default ?? prices.IN;
        } catch {
            // malformed attribute — leave the fallback text untouched
        }
    });

    document.querySelectorAll<HTMLElement>('[data-region-copy]').forEach((el) => {
        try {
            const copy = JSON.parse(el.getAttribute('data-region-copy') || '{}');
            el.textContent = bucket === 'IN' ? copy.in : (copy.foreign ?? copy.in);
        } catch {
            // malformed attribute — leave the fallback text untouched
        }
    });
}

export function setGeoBucket(bucket: Bucket) {
    try {
        sessionStorage.setItem(GEO_CACHE_KEY, bucket);
    } catch {
        // privacy mode fallback
    }
    applySwap(bucket);
    window.dispatchEvent(new CustomEvent<Bucket>(GEO_EVENT_NAME, { detail: bucket }));
}

export function getSavedBucket(): Bucket | null {
    try {
        const val = sessionStorage.getItem(GEO_CACHE_KEY);
        if (val && GEO_REGIONS.some((r) => r.bucket === val)) {
            return val as Bucket;
        }
    } catch {
        // ignore storage errors
    }
    return null;
}

export default function GeoPricing() {
    useEffect(() => {
        let cancelled = false;

        const cached = getSavedBucket();
        if (cached) {
            applySwap(cached);
            window.dispatchEvent(new CustomEvent<Bucket>(GEO_EVENT_NAME, { detail: cached }));
            return;
        }

        if (FOREIGN_DOMAIN.test(window.location.hostname)) {
            applySwap('default');
            window.dispatchEvent(new CustomEvent<Bucket>(GEO_EVENT_NAME, { detail: 'default' }));
        }

        fetch('https://ipapi.co/json/')
            .then((res) => res.json())
            .then((data: { country_code?: string; country_name?: string; region?: string; city?: string }) => {
                if (cancelled || !data.country_code) return;
                const bucket = bucketFor(data.country_code);
                try {
                    sessionStorage.setItem(GEO_CACHE_KEY, bucket);
                    sessionStorage.setItem(
                        GEO_DETAILS_KEY,
                        JSON.stringify({
                            country_code: data.country_code,
                            country: data.country_name || null,
                            region: data.region || null,
                            city: data.city || null,
                        })
                    );
                } catch {
                    // ignore
                }
                applySwap(bucket);
                window.dispatchEvent(new CustomEvent<Bucket>(GEO_EVENT_NAME, { detail: bucket }));
            })
            .catch(() => {
                // geo lookup unavailable — India fallback stays active
            });

        return () => {
            cancelled = true;
        };
    }, []);

    return null;
}
