'use client';

import { useEffect } from 'react';

// Google Ads conversion action "Click afiliat".
// Label from Google Ads (Goals > Conversions > Click afiliat > Tag setup).
export const GADS_AFFILIATE_CLICK_SEND_TO = 'AW-11042536372/amfQCMW99cIdELT3vpEp';

// External hosts that are not affiliate destinations (social, own site, Google).
const NON_AFFILIATE_HOSTS = [
    'profirmshub.com',
    'twitter.com',
    'x.com',
    'facebook.com',
    'instagram.com',
    'youtube.com',
    'linkedin.com',
    't.me',
    'telegram.me',
    'discord.gg',
    'discord.com',
    'tiktok.com',
    'google.com',
];

// Added to /api/analytics/track links at click time (see lib/analytics.ts).
const HUMAN_CLICK_PARAM = 'hc';

type Gtag =(...args: unknown[]) => void;

function isNonAffiliateHost(hostname: string): boolean {
    const host = hostname.replace(/^www\./, '');
    return NON_AFFILIATE_HOSTS.some((h) => host === h || host.endsWith(`.${h}`));
}

/**
 * Detects clicks on affiliate links (both `/api/analytics/track?...` redirects and
 * direct outbound links to firm sites) and reports them to GA4 (`affiliate_click`)
 * and Google Ads (conversion). Uses capture phase so it runs before navigation.
 */
export default function AffiliateClickTracker() {
    useEffect(() => {
        const onClick = (event: MouseEvent) => {
            const target = event.target as Element | null;
            const anchor = target?.closest?.('a[href]') as HTMLAnchorElement | null;
            if (!anchor) return;

            let url: URL;
            try {
                url = new URL(anchor.href, window.location.href);
            } catch {
                return;
            }
            if (url.protocol !== 'http:' && url.protocol !== 'https:') return;

            let firm: string | null = null;
            let destination: string = url.href;

            if (url.origin === window.location.origin) {
                if (url.pathname !== '/api/analytics/track') return;
                // Mark the click as made by a person in a real browser: crawlers and
                // link scanners request the bare href and never carry this marker.
                if (url.searchParams.get(HUMAN_CLICK_PARAM) !== '1') {
                    url.searchParams.set(HUMAN_CLICK_PARAM, '1');
                    anchor.href = url.toString();
                }
                firm = url.searchParams.get('firm');
                destination = url.searchParams.get('dest') || url.href;
            } else {
                if (isNonAffiliateHost(url.hostname)) return;
                firm = url.hostname.replace(/^www\./, '');
            }

            const gtag = (window as unknown as { gtag?: Gtag }).gtag;
            if (typeof gtag !== 'function') return;

            gtag('event', 'affiliate_click', {
                firm: firm || 'unknown',
                link_url: destination,
                page_path: window.location.pathname,
                transport_type: 'beacon',
            });

            gtag('event', 'conversion', {
                send_to: GADS_AFFILIATE_CLICK_SEND_TO,
                transport_type: 'beacon',
            });
        };

        document.addEventListener('click', onClick, true);
        // Middle-click / ctrl-click open in new tab without a 'click' event in some browsers.
        document.addEventListener('auxclick', onClick, true);
        return () => {
            document.removeEventListener('click', onClick, true);
            document.removeEventListener('auxclick', onClick, true);
        };
    }, []);

    return null;
}
