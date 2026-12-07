'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY } from '@/lib/config';
import { GEO_CACHE_KEY, GEO_DETAILS_KEY, GEO_REGIONS, GEO_EVENT_NAME } from '@/components/GeoPricing';

interface GeoDetails {
    ip?: string | null;
    country_code?: string | null;
    country?: string | null;
    region?: string | null;
    city?: string | null;
}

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

function supabaseHeaders(): Record<string, string> {
    const h: Record<string, string> = {
        'Content-Type': 'application/json',
        apikey: SUPABASE_PUBLISHABLE_KEY,
        Prefer: 'return=minimal',
    };
    if (!SUPABASE_PUBLISHABLE_KEY.startsWith('sb_publishable_')) {
        h.Authorization = `Bearer ${SUPABASE_PUBLISHABLE_KEY}`;
    }
    return h;
}

function readGeo(): { bucket: string; details: GeoDetails } {
    let bucket = 'IN';
    let details: GeoDetails = {};
    try {
        bucket = sessionStorage.getItem(GEO_CACHE_KEY) || 'IN';
        const raw = sessionStorage.getItem(GEO_DETAILS_KEY);
        if (raw) details = JSON.parse(raw);
    } catch {
        // ignore
    }
    return { bucket, details };
}

function postSupabase(table: 'page_views' | 'visitor_events', payload: Record<string, unknown>) {
    fetch(`${SUPABASE_URL}/rest/v1/${table}`, {
        method: 'POST',
        headers: supabaseHeaders(),
        body: JSON.stringify(payload),
        keepalive: true,
    }).catch(() => {
        // silent — analytics must never degrade UX
    });
}

function shouldTrackHost(): boolean {
    if (typeof window === 'undefined') return false;
    const host = window.location.hostname;
    if ((host === 'localhost' || host === '127.0.0.1') && !window.location.search.includes('track=1')) {
        return false;
    }
    return true;
}

function classifyClick(el: HTMLElement): { eventType: string; label: string; target: string | null } {
    const anchor = el.closest('a');
    const href = anchor?.getAttribute('href') || el.getAttribute('href') || null;
    const rawLabel = (
        el.getAttribute('aria-label') ||
        el.innerText ||
        el.textContent ||
        el.getAttribute('title') ||
        ''
    )
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, 120);

    const label = rawLabel || href || el.tagName.toLowerCase();
    let eventType = 'click';

    if (href) {
        if (href.includes('wa.me') || href.includes('whatsapp')) eventType = 'whatsapp_click';
        else if (href.includes('linkedin.com')) eventType = 'linkedin_click';
        else if (href.startsWith('mailto:') || href.startsWith('tel:')) eventType = 'contact_link_click';
        else if (href.startsWith('http') && !href.includes(window.location.hostname)) eventType = 'external_click';
        else if (href.startsWith('/products/')) eventType = 'product_click';
        else if (href === '/contact' || href.startsWith('/contact?')) eventType = 'cta_click';
        else if (el.closest('header, nav, footer')) eventType = 'nav_click';
    } else if (el.closest('form')) {
        eventType = el.getAttribute('type') === 'submit' ? 'form_submit_click' : 'form_button_click';
    } else if (/book|start|get in touch|send message|pricing|currency|preview/i.test(label)) {
        eventType = 'cta_click';
    }

    return { eventType, label, target: href ? href.slice(0, 500) : null };
}

/**
 * First-party visitor analytics tracker.
 * Records page views, client IP & geo, button/link clicks, scroll milestones,
 * and contact form engagement (even before submission) directly into Supabase.
 */
export default function AnalyticsTracker() {
    const pathname = usePathname();
    const lastTrackedRef = useRef<string>('');
    const sentInitialGeoWait = useRef<boolean>(false);
    const currentPathRef = useRef<string>('');
    const formStartedRef = useRef<boolean>(false);
    const formSubmittedRef = useRef<boolean>(false);
    const touchedFieldsRef = useRef<Set<string>>(new Set());

    // 1. Track page views per navigation
    useEffect(() => {
        if (!pathname || !shouldTrackHost()) return;
        currentPathRef.current = pathname;

        const key = `${pathname}${window.location.search}`;
        if (lastTrackedRef.current === key) return;
        lastTrackedRef.current = key;

        // Fire IP fallback if GeoPricing hasn't stored IP yet
        const ensureIpFallback = async () => {
            const { details } = readGeo();
            if (details.ip) return;
            try {
                const res = await fetch('https://api.ipify.org?format=json');
                if (!res.ok) return;
                const d = (await res.json()) as { ip?: string };
                if (d.ip) {
                    const prev = readGeo().details;
                    sessionStorage.setItem(GEO_DETAILS_KEY, JSON.stringify({ ...prev, ip: d.ip }));
                }
            } catch {
                // ignore
            }
        };

        const sendPageView = async () => {
            if (!readGeo().details.ip) {
                await ensureIpFallback();
            }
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

            const { bucket: geoBucket, details: geoDetails } = readGeo();
            const regionMeta = GEO_REGIONS.find((r) => r.bucket === geoBucket);

            postSupabase('page_views', {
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
                ip_address: geoDetails.ip || null,
                country_code: (geoDetails.country_code || (geoBucket !== 'default' ? geoBucket : null))?.slice(0, 10) || null,
                country: geoDetails.country || null,
                region: geoDetails.region || null,
                city: geoDetails.city || null,
                geo_bucket: geoBucket,
                currency: regionMeta?.currency || 'USD',
                is_new_visitor: isNew,
            });
        };

        const { details } = readGeo();
        if (!sentInitialGeoWait.current && !details.ip) {
            sentInitialGeoWait.current = true;
            let flushed = false;
            const flush = () => {
                if (flushed) return;
                flushed = true;
                window.removeEventListener(GEO_EVENT_NAME, flush);
                void sendPageView();
            };
            window.addEventListener(GEO_EVENT_NAME, flush, { once: true });
            const timer = setTimeout(flush, 600);
            return () => {
                clearTimeout(timer);
                window.removeEventListener(GEO_EVENT_NAME, flush);
            };
        }

        const t = setTimeout(() => void sendPageView(), 60);
        return () => clearTimeout(t);
    }, [pathname]);

    // 2. Global click, form-engagement, and scroll milestone listeners
    useEffect(() => {
        if (!shouldTrackHost()) return;

        const emitEvent = (
            eventType: string,
            label: string,
            target: string | null = null,
            metadata: Record<string, unknown> | null = null
        ) => {
            const { visitorId } = getOrCreateVisitorId();
            const sessionId = getOrCreateSessionId();
            const { details } = readGeo();
            postSupabase('visitor_events', {
                visitor_id: visitorId,
                session_id: sessionId,
                path: (currentPathRef.current || window.location.pathname).slice(0, 500),
                event_type: eventType.slice(0, 50),
                label: label.slice(0, 200),
                target,
                metadata,
                ip_address: details.ip || null,
                country: details.country || details.country_code || null,
                city: details.city || null,
                device_type: detectDevice(navigator.userAgent || ''),
            });
        };

        const trackFormField = (el: HTMLElement | null) => {
            if (!el) return;
            const form = el.closest('form');
            if (!form) return;

            if (!formStartedRef.current) {
                formStartedRef.current = true;
                emitEvent('form_start', 'Started contact form', currentPathRef.current || window.location.pathname);
            }
            const fieldName = el.getAttribute('name') || el.getAttribute('id');
            if (fieldName && !touchedFieldsRef.current.has(fieldName)) {
                touchedFieldsRef.current.add(fieldName);
                emitEvent('form_field', `Focused ${fieldName}`, fieldName);
            }
        };

        const onClick = (e: MouseEvent) => {
            const targetEl = e.target as HTMLElement | null;
            if (!targetEl) return;
            const formField = targetEl.closest('form input, form textarea, form select') as HTMLElement | null;
            if (formField) {
                trackFormField(formField);
                return;
            }
            const interactive = targetEl.closest('a, button, [role="button"]') as HTMLElement | null;
            if (!interactive) return;
            const { eventType, label, target } = classifyClick(interactive);
            emitEvent(eventType, label, target);
        };

        const onFocusIn = (e: FocusEvent) => {
            trackFormField(e.target as HTMLElement | null);
        };

        const onInput = (e: Event) => {
            trackFormField(e.target as HTMLElement | null);
        };

        const onSubmit = () => {
            if (formStartedRef.current) {
                formSubmittedRef.current = true;
            }
        };

        const scrollMilestonesByPath = new Map<string, Set<number>>();
        const onScroll = () => {
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            if (docHeight <= 100) return;
            const pct = Math.round(((window.scrollY || document.documentElement.scrollTop) / docHeight) * 100);
            const pathKey = currentPathRef.current || window.location.pathname;
            let hit = scrollMilestonesByPath.get(pathKey);
            if (!hit) {
                hit = new Set<number>();
                scrollMilestonesByPath.set(pathKey, hit);
            }
            for (const milestone of [50, 90]) {
                if (pct >= milestone && !hit.has(milestone)) {
                    hit.add(milestone);
                    emitEvent('scroll_depth', `Scrolled ${milestone}%`, pathKey, { percent: milestone });
                }
            }
        };

        const onPageHide = () => {
            if (formStartedRef.current && !formSubmittedRef.current) {
                emitEvent('form_abandon', 'Left contact form without submitting', currentPathRef.current, {
                    fieldsTouched: [...touchedFieldsRef.current],
                });
            }
        };

        document.addEventListener('click', onClick, true);
        document.addEventListener('focusin', onFocusIn, true);
        document.addEventListener('input', onInput, true);
        document.addEventListener('submit', onSubmit, true);
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('pagehide', onPageHide);

        return () => {
            document.removeEventListener('click', onClick, true);
            document.removeEventListener('focusin', onFocusIn, true);
            document.removeEventListener('input', onInput, true);
            document.removeEventListener('submit', onSubmit, true);
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('pagehide', onPageHide);
        };
    }, []);

    return null;
}
