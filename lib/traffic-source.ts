// Classifies where a visitor came from, in GA-style "source / medium" form.
// Runs in middleware (edge), so no Node APIs here.

export const SOURCE_COOKIE = 'pfh_src';

const SEARCH_ENGINES: [RegExp, string][] = [
    [/(^|\.)google\./, 'google'],
    [/(^|\.)bing\.com$/, 'bing'],
    [/(^|\.)duckduckgo\.com$/, 'duckduckgo'],
    [/(^|\.)yahoo\./, 'yahoo'],
    [/(^|\.)yandex\./, 'yandex'],
    [/(^|\.)ecosia\.org$/, 'ecosia'],
    [/^search\.brave\.com$/, 'brave'],
    [/(^|\.)baidu\.com$/, 'baidu'],
];

const SOCIAL: [RegExp, string][] = [
    [/(^|\.)(facebook\.com|fb\.com|fb\.me)$/, 'facebook'],
    [/(^|\.)instagram\.com$/, 'instagram'],
    [/^(t\.co|x\.com|(www\.)?twitter\.com)$/, 'x'],
    [/(^|\.)reddit\.com$/, 'reddit'],
    [/(^|\.)(youtube\.com|youtu\.be)$/, 'youtube'],
    [/(^|\.)tiktok\.com$/, 'tiktok'],
    [/(^|\.)(linkedin\.com|lnkd\.in)$/, 'linkedin'],
    [/(^|\.)(t\.me|telegram\.org)$/, 'telegram'],
    [/(^|\.)(discord\.com|discord\.gg|discordapp\.com)$/, 'discord'],
    [/(^|\.)whatsapp\.com$/, 'whatsapp'],
    [/(^|\.)pinterest\./, 'pinterest'],
];

const AI_ASSISTANTS: [RegExp, string][] = [
    [/(^|\.)(chatgpt\.com|chat\.openai\.com)$/, 'chatgpt'],
    [/(^|\.)perplexity\.ai$/, 'perplexity'],
    [/(^|\.)claude\.ai$/, 'claude'],
    [/(^|\.)gemini\.google\.com$/, 'gemini'],
    [/(^|\.)copilot\.microsoft\.com$/, 'copilot'],
];

const match = (host: string, list: [RegExp, string][]) => list.find(([re]) => re.test(host))?.[1];

/**
 * Returns the visitor's source for this request, or null when the request is an
 * internal navigation (same site) and the previously stored source should be kept.
 */
export function classifySource(url: URL, referrer: string | null, ownHost: string): string | null {
    const q = url.searchParams;
    if (q.get('gclid') || q.get('gbraid') || q.get('wbraid')) return 'google / cpc';
    const utmSource = q.get('utm_source');
    if (utmSource) {
        return `${utmSource.toLowerCase().slice(0, 40)} / ${(q.get('utm_medium') || 'campaign').toLowerCase().slice(0, 30)}`;
    }
    if (q.get('fbclid')) return 'facebook / social';
    if (q.get('ttclid')) return 'tiktok / cpc';
    if (q.get('msclkid')) return 'bing / cpc';

    if (!referrer) return 'direct / none';
    let host: string;
    try {
        host = new URL(referrer).hostname.toLowerCase().replace(/^www\./, '');
    } catch {
        return 'direct / none';
    }
    const own = ownHost.toLowerCase().replace(/^www\./, '').split(':')[0];
    if (host === own || host.endsWith(`.${own}`) || host === 'localhost') return null;

    const engine = match(host, SEARCH_ENGINES);
    if (engine) return `${engine} / organic`;
    const social = match(host, SOCIAL);
    if (social) return `${social} / social`;
    const ai = match(host, AI_ASSISTANTS);
    if (ai) return `${ai} / ai`;
    return `${host.slice(0, 60)} / referral`;
}

/** Cookie value: "source|landingPath" (Next.js URI-encodes cookie values itself). */
export function encodeSource(source: string, landingPath: string) {
    return `${source}|${landingPath.slice(0, 120)}`;
}

export function decodeSource(value: string | undefined | null): { source: string | null; landing: string | null } {
    if (!value) return { source: null, landing: null };
    try {
        let decoded = value;
        // Undo any leftover percent-encoding (at most twice).
        for (let i = 0; i < 2 && /%[0-9A-Fa-f]{2}/.test(decoded); i++) decoded = decodeURIComponent(decoded);
        const [source, landing] = decoded.split('|');
        return { source: source || null, landing: landing || null };
    } catch {
        return { source: null, landing: null };
    }
}
