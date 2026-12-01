import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { locales, defaultLocale, getLocaleFromHeaders, type Locale } from './lib/i18n/config';
import { SOURCE_COOKIE, classifySource, decodeSource, encodeSource } from './lib/traffic-source';

// Paths that should not be localized
const publicPaths = [
    '/api',
    '/_next',
    '/favicon.ico',
    '/logo.png',
    '/og-image.jpg',
    '/logos',
    '/admin',
    // English-only landing pages (no /[lang] version exists)
    '/dominion-funding',
    '/funderprofutures',
];

function getLocaleFromPath(pathname: string): Locale | null {
    const segments = pathname.split('/');
    const potentialLocale = segments[1];
    if (locales.includes(potentialLocale as Locale)) {
        return potentialLocale as Locale;
    }
    return null;
}

export async function middleware(request: NextRequest) {
    const response = await routeRequest(request);
    rememberTrafficSource(request, response);
    return response;
}

/**
 * Stores where the visitor came from (Google, direct, social, ads...) in a session cookie,
 * so affiliate clicks can be attributed to the original traffic source.
 * Internal navigations keep the stored value; a new external source or campaign replaces it,
 * but a later "direct" visit does not overwrite a known source.
 */
function rememberTrafficSource(request: NextRequest, response: NextResponse) {
    const { pathname } = request.nextUrl;
    if (pathname.startsWith('/api') || pathname.startsWith('/_next') || pathname.startsWith('/admin')) return;
    if (request.headers.get('rsc') || request.headers.get('next-router-prefetch') || request.headers.get('purpose') === 'prefetch') return;
    const dest = request.headers.get('sec-fetch-dest');
    if (dest && dest !== 'document') return;

    const source = classifySource(request.nextUrl, request.headers.get('referer'), request.headers.get('host') || request.nextUrl.host);
    if (!source) return;
    const existing = decodeSource(request.cookies.get(SOURCE_COOKIE)?.value);
    if (source === 'direct / none' && existing.source) return;
    if (existing.source === source) return;

    response.cookies.set(SOURCE_COOKIE, encodeSource(source, pathname), {
        path: '/',
        sameSite: 'lax',
        httpOnly: true,
        secure: request.nextUrl.protocol === 'https:',
    });
}

async function routeRequest(request: NextRequest): Promise<NextResponse> {
    const { pathname } = request.nextUrl;

    // Specialized redirect for prop-firm pages that are missing from root app directory
    // This fixes the issue where /prop-firm/slug return 404 because the file only exists in [lang]
    if (pathname.startsWith('/prop-firm/')) {
        const url = request.nextUrl.clone();
        url.pathname = `/en${pathname}`;
        return NextResponse.redirect(url);
    }

    // Skip public paths
    if (publicPaths.some(path => pathname.startsWith(path))) {
        return NextResponse.next();
    }

    // Check if path already has a locale
    const pathnameLocale = getLocaleFromPath(pathname);

    if (pathnameLocale) {
        // Special case: Redirect /en to / (root) to avoid duplicate content
        // This ensures the main English page is served from path / instead of /en
        if (pathnameLocale === 'en' && pathname === '/en') {
            const url = request.nextUrl.clone();
            url.pathname = '/';
            return NextResponse.redirect(url);
        }

        // Path has locale, save preference to cookie
        const response = NextResponse.next();
        response.cookies.set('NEXT_LOCALE', pathnameLocale, {
            maxAge: 60 * 60 * 24 * 365, // 1 year
            path: '/',
        });
        return response;
    }

    // Path doesn't have locale - determine which one to use
    let locale: Locale;

    // 1. Check cookie for saved preference
    const savedLocale = request.cookies.get('NEXT_LOCALE')?.value as Locale | undefined;
    if (savedLocale && locales.includes(savedLocale)) {
        locale = savedLocale;
    } else {
        // 2. Detect from headers (geo/language)
        const acceptLanguage = request.headers.get('accept-language');
        // Vercel provides x-vercel-ip-country, Netlify provides x-country
        const country = request.headers.get('x-vercel-ip-country') ||
            request.headers.get('x-country') ||
            null;

        locale = getLocaleFromHeaders(acceptLanguage, country);
    }

    // Don't redirect for default locale (keep URLs clean)
    if (locale === defaultLocale) {
        const response = NextResponse.next();
        response.cookies.set('NEXT_LOCALE', locale, {
            maxAge: 60 * 60 * 24 * 365,
            path: '/',
        });
        return response;
    }

    // Redirect to localized path
    const url = request.nextUrl.clone();
    url.pathname = `/${locale}${pathname}`;

    const response = NextResponse.redirect(url);
    response.cookies.set('NEXT_LOCALE', locale, {
        maxAge: 60 * 60 * 24 * 365,
        path: '/',
    });

    return response;
}

export const config = {
    matcher: [
        // Match all paths except static files and api
        '/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)',
    ],
};
