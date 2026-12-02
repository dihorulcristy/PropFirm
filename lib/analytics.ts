import { sql } from '@vercel/postgres';
import { createHash } from 'crypto';
import { allPropFirms } from '@/lib/firms-data';

export type ClickMeta = {
    userAgent: string;
    ip: string;
    country: string | null;
    referrer: string | null;
    /** Next.js' own bot detection (userAgent(request).isBot) */
    nextIsBot?: boolean;
    /** Original traffic source, e.g. "google / organic" (from the pfh_src cookie) */
    source?: string | null;
    /** First page of the visit */
    landing?: string | null;
    /** The click came from our button in a browser that ran the page's JavaScript */
    humanClick?: boolean;
};

// Crawlers, SEO tools, link-preview fetchers, uptime checkers, scripts and headless browsers.
const BOT_UA = /bot|crawl|spider|slurp|scrap|preview|facebookexternalhit|whatsapp\/|slack-imgproxy|embedly|vkshare|w3c_validator|curl|wget|python|httpx|aiohttp|axios|node-fetch|undici|go-http|java\/|okhttp|libwww|headless|phantom|puppeteer|playwright|selenium|lighthouse|pagespeed|gtmetrix|ahrefs|semrush|mj12|bytespider|gptbot|chatgpt|claude|anthropic|perplexity|ccbot|google-inspection|adsbot|mediapartners|feedfetcher|uptime/i;

export function isBotUserAgent(userAgent: string): boolean {
    return !userAgent || userAgent.length < 25 || BOT_UA.test(userAgent);
}

// Only redirect to affiliate partners we actually list (prevents open-redirect abuse).
const baseDomain = (host: string) => host.toLowerCase().replace(/^www\./, '').split('.').slice(-2).join('.');
const ALLOWED_DOMAINS = new Set(
    allPropFirms.flatMap((firm) => {
        try { return [baseDomain(new URL(firm.link).hostname)]; } catch { return []; }
    })
);

export function isAllowedDestination(dest: string): boolean {
    try {
        const url = new URL(dest);
        return (url.protocol === 'https:' || url.protocol === 'http:') && ALLOWED_DOMAINS.has(baseDomain(url.hostname));
    } catch {
        return false;
    }
}

/** Path of the profirmshub page the click happened on (from the Referer header). */
function pagePath(referrer: string | null) {
    if (!referrer) return 'Unknown';
    try {
        const url = new URL(referrer);
        return url.pathname || '/';
    } catch {
        return 'Unknown';
    }
}

// Same visitor clicking the same firm again within this window counts once.
const DEDUPE_WINDOW_MS = 30_000;

let schemaReady: Promise<void> | null = null;
function ensureSchema() {
    schemaReady ??= (async () => {
        await sql`ALTER TABLE analytics_clicks ADD COLUMN IF NOT EXISTS user_agent TEXT`;
        await sql`ALTER TABLE analytics_clicks ADD COLUMN IF NOT EXISTS country VARCHAR(8)`;
        await sql`ALTER TABLE analytics_clicks ADD COLUMN IF NOT EXISTS referrer TEXT`;
        await sql`ALTER TABLE analytics_clicks ADD COLUMN IF NOT EXISTS visitor_id VARCHAR(32)`;
        await sql`ALTER TABLE analytics_clicks ADD COLUMN IF NOT EXISTS is_bot BOOLEAN`;
        await sql`ALTER TABLE analytics_clicks ADD COLUMN IF NOT EXISTS source VARCHAR(120)`;
        await sql`ALTER TABLE analytics_clicks ADD COLUMN IF NOT EXISTS landing_page TEXT`;
        await sql`ALTER TABLE analytics_clicks ADD COLUMN IF NOT EXISTS human_click BOOLEAN`;
    })().catch((error) => {
        schemaReady = null;
        throw error;
    });
    return schemaReady;
}

/** Anonymous per-day visitor id: no IP is stored, only a salted hash that changes daily. */
function visitorId(meta: ClickMeta) {
    const day = new Date().toISOString().slice(0, 10);
    const salt = process.env.ANALYTICS_SALT || 'profirmshub-clicks';
    return createHash('sha256').update(`${salt}|${day}|${meta.ip}|${meta.userAgent}`).digest('hex').slice(0, 32);
}

export async function trackClick(firm: string, destination: string, meta: ClickMeta) {
    try {
        await ensureSchema();
        const timestamp = Date.now();
        const isBot = Boolean(meta.nextIsBot) || isBotUserAgent(meta.userAgent);
        const visitor = visitorId(meta);

        if (!isBot) {
            const recent = await sql`
                SELECT 1 FROM analytics_clicks
                WHERE visitor_id = ${visitor} AND firm = ${firm} AND click_timestamp >= ${timestamp - DEDUPE_WINDOW_MS}
                LIMIT 1
            `;
            if (recent.rows.length > 0) return;
        }

        await sql`
            INSERT INTO analytics_clicks (firm, destination, click_timestamp, user_agent, country, referrer, visitor_id, is_bot, source, landing_page, human_click)
            VALUES (${firm}, ${destination}, ${timestamp}, ${meta.userAgent.slice(0, 500)}, ${meta.country}, ${meta.referrer?.slice(0, 500) ?? null}, ${visitor}, ${isBot}, ${meta.source?.slice(0, 120) ?? null}, ${meta.landing?.slice(0, 200) ?? null}, ${Boolean(meta.humanClick)})
        `;
    } catch (error) {
        console.error('Failed to track click:', error);
    }
}

export async function getStats(period: 'today' | 'yesterday' | '7d' | '30d' | 'all' = 'all') {
    try {
        const now = new Date();
        const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
        let startTime = 0;
        let endTime = Number.MAX_SAFE_INTEGER;

        if (period === 'today') {
            startTime = todayStart;
        } else if (period === 'yesterday') {
            startTime = todayStart - 86400000;
            endTime = todayStart;
        } else if (period === '7d') {
            startTime = now.getTime() - 7 * 86400000;
        } else if (period === '30d') {
            startTime = now.getTime() - 30 * 86400000;
        }

        const result = await sql`
            SELECT * FROM analytics_clicks
            WHERE click_timestamp >= ${startTime} AND click_timestamp < ${endTime}
            ORDER BY click_timestamp DESC
        `;

        const clicks = result.rows.map((row) => ({
            id: row.id,
            firm: row.firm as string,
            destination: row.destination as string,
            timestamp: Number(row.click_timestamp),
            country: (row.country as string | null) ?? null,
            referrer: (row.referrer as string | null) ?? null,
            userAgent: (row.user_agent as string | null) ?? null,
            source: (row.source as string | null) ?? null,
            landing: (row.landing_page as string | null) ?? null,
            isBot: row.is_bot === true,
            confirmed: row.human_click === true,
        }));

        const human = clicks.filter((c) => !c.isBot);
        const bots = clicks.filter((c) => c.isBot);
        // Real clicks: a person pressed the affiliate button in a browser (see AffiliateClickTracker).
        const real = human.filter((c) => c.confirmed);

        const countBy = <T,>(items: T[], key: (item: T) => string) =>
            items.reduce<Record<string, number>>((acc, item) => {
                const k = key(item);
                acc[k] = (acc[k] || 0) + 1;
                return acc;
            }, {});

        return {
            total: real.length,
            summary: countBy(real, (c) => c.firm),
            botTotal: bots.length,
            // Not flagged as bots, but no proof a person clicked (older rows or direct hits on the link).
            unconfirmedTotal: human.length - real.length,
            countries: countBy(real, (c) => c.country || 'Unknown'),
            sources: countBy(real, (c) => c.source || 'Unknown'),
            pages: countBy(real, (c) => pagePath(c.referrer)),
            clicks: real.slice(0, 200),
        };
    } catch (error) {
        console.error('Failed to get stats:', error);
        return { total: 0, summary: {}, botTotal: 0, unconfirmedTotal: 0, countries: {}, sources: {}, pages: {}, clicks: [] };
    }
}
