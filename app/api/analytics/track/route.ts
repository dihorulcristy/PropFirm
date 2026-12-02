import { isAllowedDestination, trackClick } from '@/lib/analytics';
import { SOURCE_COOKIE, decodeSource } from '@/lib/traffic-source';
import { NextRequest, NextResponse, userAgent } from 'next/server';

export async function GET(request: NextRequest) {
    const searchParams = request.nextUrl.searchParams;
    const dest = searchParams.get('dest');
    const firm = searchParams.get('firm');

    if (!dest || !firm) {
        return NextResponse.json({ error: 'Missing destination or firm' }, { status: 400 });
    }

    // Never redirect to sites we don't list (open-redirect protection).
    if (!isAllowedDestination(dest)) {
        return NextResponse.json({ error: 'Unknown destination' }, { status: 400 });
    }

    const headers = request.headers;
    const { source, landing } = decodeSource(request.cookies.get(SOURCE_COOKIE)?.value);
    await trackClick(firm, dest, {
        userAgent: headers.get('user-agent') || '',
        ip: (headers.get('x-forwarded-for') || '').split(',')[0].trim() || headers.get('x-real-ip') || '',
        country: headers.get('x-vercel-ip-country'),
        referrer: headers.get('referer'),
        nextIsBot: userAgent(request).isBot,
        source,
        landing,
        // Set by AffiliateClickTracker when a person clicks the button in a browser.
        humanClick: searchParams.get('hc') === '1',
    });

    const response = NextResponse.redirect(dest);
    // Tell crawlers not to index or follow the redirect.
    response.headers.set('X-Robots-Tag', 'noindex, nofollow');
    return response;
}
