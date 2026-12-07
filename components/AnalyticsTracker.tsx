'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY } from '@/lib/config';
import { GEO_CACHE_KEY, GEO_DETAILS_KEY, GEO_REGIONS, GEO_EVENT_NAME } from '@/components/GeoPricing';

function getOrCreateVisitorId(): { visitorId: string; isNew: boolean } {
    try {
        const existing = localStorage.getItem('pp_visitor_id');
        if (existing) return { visitorId: existing, isNew: false };
        const id = `vis_${Date.now()}_${Math.random().toString(36).slice(2, 11)}`;
        localStorage.setItem('pp_visitor_id', id);
        return { visitorId: id, isNew: true };
    } catch {
        return { visitorId: `vis_${Date.now()}`, isNew: false };
    }
}

function getOrCreateSessionId(): string {
    try {
        let sid = sessionStorage.getItem('sessionId');
        if (!sid) {
            sid = `session_${Date.now()}_${Math.random().toString(36).slice(2, 11)}`;
            sessionStorage.setItem('sessionId', sid);
        }
        return sid;
    } catch {
        return `session_${Date.now()}`;
    }
}

function detectDevice(ua: string): string {
    if (/tablet|ipad|playbook|silk/i.test(ua)) return 'tablet';
    if (/mobile|iphone|ipod|android|blackberry|opera|mini|windows\sce|palm|smartphone|iemobile/i.test(ua)) {
        return 'mobile';
    }
    return 'desktop';
}

function detectBrowser(ua: string): string {
    if (ua.includes('Edg/')) return 'Edge';
    if (ua.includes('Chrome/')) return 'Chrome';
    if (ua.includes('Firefox/')) return 'Firefox';
    if (ua.includes('Safari/') && !ua.includes('Chrome/')) return 'Safari';
    return 'Other';
}

function detectOS(ua: string): string {
    if (ua.includes('Windows')) return 'Windows';
    if (ua.includes('Android')) return 'Android';
    if (ua.includes('iPhone') || ua.includes('iPad') || ua.includes('iOS')) return 'iOS';
    if (ua.includes('Mac OS')) return 'macOS';
    if (ua.includes('Linux')) return 'Linux';
    return 'Other';
}

/**
 * First-party visitor analytics tracker.
 * Records page views, sessions, device/OS/browser, referrer/UTMs, and resolved geo bucket
 * directly to Supabase `page_views` without blocking navigation or setting tracking cookies.
 */
export default function AnalyticsTracker() {
    const pathname = usePathname();
    const lastTrackedRef = useRef<string>('');
    const sentInitialGeoWait = useRef<boolean>(false);

    useEffect(() => {
        if (typeof window === 'undefined' || !pathname) return;

        // Avoid polluting production stats from local dev unless explicitly requested
        const host = window.location.hostname;
        if ((host === 'localhost' || host === '127.0.0.1') && !window.location.search.includes('track=1')) {
            return;
        }

        const key = `${pathname}${window.location.search}`;
        if (lastTrackedRef.current === key) return;
        lastTrackedRef.current = key;

        const sendPageView = () => {
            const { visitorId, isNew } = getOrCreateVisitorId();
            const sessionId = getOrCreateSessionId();
            const ua = navigator.userAgent || '';
            const params = new URLSearchParams(window.location.search);

            let refHost: string | null = null;
            const ref = document.referrer || null;
            if (ref) {
                try {
                    refHost = new URL(ref).hostname || null;
                } catch {
                    refHost = null;
                }
            }

            let geoBucket = 'IN';
            let geoDetails: {
                country_code?: string;
                country?: string | null;
                region?: string | null;
                city?: string | null;
            } = {};
            try {
                geoBucket = sessionStorage.getItem(GEO_CACHE_KEY) || 'IN';
                const raw = sessionStorage.getItem(GEO_DETAILS_KEY);
                if (raw) geoDetails = JSON.parse(raw);
            } catch {
                // ignore
            }
            const regionMeta = GEO_REGIONS.find((r) => r.bucket === geoBucket);

            const payload = {
                visitor_id: visitorId,
                session_id: sessionId,
                path: pathname.slice(0, 500),
                page_title: (document.title || '').slice(0, 300) || null,
                referrer: ref,
                referrer_host: refHost,
                utm_source: params.get('utm_source')?.slice(0, 100) || null,
                utm_medium: params.get('utm_medium')?.slice(0, 100) || null,
                utm_campaign: params.get('utm_campaign')?.slice(0, 100) || null,
                device_type: detectDevice(ua),
                browser: detectBrowser(ua),
                os: detectOS(ua),
                screen_resolution: `${window.screen.width}x${window.screen.height}`.slice(0, 30),
                language: (navigator.language || '').slice(0, 20) || null,
                timezone: Intl.DateTimeFormat().resolvedOptions().timeZone?.slice(0, 60) || null,
                country_code: (geoDetails.country_code || (geoBucket !== 'default' ? geoBucket : null))?.slice(0, 10) || null,
                country: geoDetails.country || null,
                region: geoDetails.region || null,
                city: geoDetails.city || null,
                geo_bucket: geoBucket,
                currency: regionMeta?.currency || 'USD',
                is_new_visitor: isNew,
            };

            const headers: Record<string, string> = {
                'Content-Type': 'application/json',
                apikey: SUPABASE_PUBLISHABLE_KEY,
                Prefer: 'return=minimal',
            };
            if (!SUPABASE_PUBLISHABLE_KEY.startsWith('sb_publishable_')) {
                headers.Authorization = `Bearer ${SUPABASE_PUBLISHABLE_KEY}`;
            }

            fetch(`${SUPABASE_URL}/rest/v1/page_views`, {
                method: 'POST',
                headers,
                body: JSON.stringify(payload),
                keepalive: true,
            }).catch(() => {
                // silent — analytics must never affect UX
            });
        };

        // On very first visit, wait briefly if geo lookup hasn't settled yet so country/city are populated
        let geoCached = false;
        try {
            geoCached = Boolean(sessionStorage.getItem(GEO_DETAILS_KEY));
        } catch {
            // ignore
        }

        if (!sentInitialGeoWait.current && !geoCached) {
            sentInitialGeoWait.current = true;
            let flushed = false;
            const flush = () => {
                if (flushed) return;
                flushed = true;
                window.removeEventListener(GEO_EVENT_NAME, flush);
                sendPageView();
            };
            window.addEventListener(GEO_EVENT_NAME, flush, { once: true });
            const timer = setTimeout(flush, 1200);
            return () => {
                clearTimeout(timer);
                window.removeEventListener(GEO_EVENT_NAME, flush);
            };
        }

        sendPageView();
    }, [pathname]);

    return null;
}
