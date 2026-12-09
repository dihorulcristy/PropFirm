import { MetadataRoute } from 'next'
import { comparisons } from '@/lib/comparisons'
import { getAllFirmSlugs } from '@/lib/firms-data'
import { discountPath, discountSlugs } from '@/lib/discount-registry'

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = 'https://profirmshub.com'

    // Real last-change dates (bump these when content/offers change).
    // Using new Date() on every request makes Google ignore <lastmod> entirely.
    const OFFERS_UPDATED = new Date('2026-11-30')
    const LEGAL_UPDATED = new Date('2026-11-30')

    // Base routes - use /en/, /ro/, /es/, /it/ prefixes for all languages
    // This avoids generating URLs that redirect (e.g., /blog -> /en/blog)
    const routes = [
        { path: '', changeFreq: 'daily', priority: 1 },
        { path: '/blog', changeFreq: 'daily', priority: 0.95 },
        { path: '/coupons', changeFreq: 'daily', priority: 0.95 },
        { path: '/how-to-get-funded-guide', changeFreq: 'weekly', priority: 0.9 },
    ]

    // Blog posts that exist in all 3 languages under /[lang]/blog/
    const localizedBlogPosts = [
        { slug: 'how-to-pass-prop-firm-challenge', lastMod: '2026-01-02', priority: 0.9 },
        { slug: 'how-to-pass-ftmo-challenge', lastMod: '2026-02-18', priority: 0.85 },
        { slug: 'pass-rates-2026', lastMod: '2026-01-07', priority: 0.9 },
        { slug: 'how-hard-is-it-to-get-funded-trading', lastMod: '2026-02-18', priority: 0.85 },
        { slug: 'what-is-prop-firm-account', lastMod: '2026-02-18', priority: 0.85 },
        { slug: 'taxes-2025', lastMod: '2026-02-18', priority: 0.8 },
        { slug: 'top-payouts', lastMod: '2026-02-18', priority: 0.8 },
    ]

    // Blog posts that exist only in English - use /en/blog/ prefix for consistency
    const englishOnlyBlogPosts = [
        { slug: 'hft-vs-swing', lastMod: '2026-02-18', priority: 0.8 },
        { slug: 'best-for-beginners', lastMod: '2026-01-31', priority: 0.9 },
        { slug: 'cheapest-prop-firms', lastMod: '2026-01-31', priority: 0.9 },
    ]

    // Other landing pages (English only - no redirect issues)
    const landingPages = [
        { path: '/dominion-funding', lastMod: '2026-02-18', priority: 0.7 },
        { path: '/funderprofutures', lastMod: OFFERS_UPDATED, priority: 0.8 },
    ]

    // Legal Pages - exist under /[lang]/(legal)/
    const legalPages = ['privacy-policy', 'terms-of-service', 'cookie-policy', 'affiliate-disclosure', 'contact', 'about']

    // Get all prop firm slugs
    const firmSlugs = getAllFirmSlugs()

    const sitemapEntries: MetadataRoute.Sitemap = []

    // 1. Generate core routes with explicit language prefixes (EN + RO + ES)
    // All routes now use /en/, /ro/, /es/, /it/ to avoid redirect chains
    for (const route of routes) {
        // English - use /en/ prefix, except for home page which is at root /
        const isHome = route.path === '';
        sitemapEntries.push({
            url: isHome ? baseUrl : `${baseUrl}/en${route.path}`,
            lastModified: OFFERS_UPDATED,
            changeFrequency: route.changeFreq as any,
            priority: route.priority,
        })
        // Romanian
        sitemapEntries.push({
            url: `${baseUrl}/ro${route.path}`,
            lastModified: OFFERS_UPDATED,
            changeFrequency: route.changeFreq as any,
            priority: route.priority,
        })
        // Spanish
        sitemapEntries.push({
            url: `${baseUrl}/es${route.path}`,
            lastModified: OFFERS_UPDATED,
            changeFrequency: route.changeFreq as any,
            priority: route.priority,
        })
        // Italian
        sitemapEntries.push({
            url: `${baseUrl}/it${route.path}`,
            lastModified: OFFERS_UPDATED,
            changeFrequency: route.changeFreq as any,
            priority: route.priority,
        })
    }

    // 2. Generate localized blog routes (EN + RO + ES + IT) - under /[lang]/blog/
    for (const post of localizedBlogPosts) {
        // English
        sitemapEntries.push({
            url: `${baseUrl}/en/blog/${post.slug}`,
            lastModified: new Date(post.lastMod),
            changeFrequency: 'weekly',
            priority: post.priority,
        })
        // Romanian
        sitemapEntries.push({
            url: `${baseUrl}/ro/blog/${post.slug}`,
            lastModified: new Date(post.lastMod),
            changeFrequency: 'weekly',
            priority: post.priority,
        })
        // Spanish
        sitemapEntries.push({
            url: `${baseUrl}/es/blog/${post.slug}`,
            lastModified: new Date(post.lastMod),
            changeFrequency: 'weekly',
            priority: post.priority,
        })
        // Italian
        sitemapEntries.push({
            url: `${baseUrl}/it/blog/${post.slug}`,
            lastModified: new Date(post.lastMod),
            changeFrequency: 'weekly',
            priority: post.priority,
        })
    }

    // 3. Generate English-only blog routes - use /en/blog/ for consistency
    for (const post of englishOnlyBlogPosts) {
        sitemapEntries.push({
            url: `${baseUrl}/en/blog/${post.slug}`,
            lastModified: new Date(post.lastMod),
            changeFrequency: 'weekly',
            priority: post.priority,
        })
    }

    // 4. Generate landing pages (English only - these don't redirect)
    for (const page of landingPages) {
        sitemapEntries.push({
            url: `${baseUrl}${page.path}`,
            lastModified: new Date(page.lastMod),
            changeFrequency: 'weekly',
            priority: page.priority,
        })
    }

    // 5. Add Legal Pages with correct /[lang]/ prefix (EN + RO + ES + IT)
    for (const page of legalPages) {
        // English - use /en/ prefix to match actual page location
        sitemapEntries.push({
            url: `${baseUrl}/en/${page}`,
            lastModified: LEGAL_UPDATED,
            changeFrequency: 'monthly',
            priority: 0.5,
        })
        // Romanian
        sitemapEntries.push({
            url: `${baseUrl}/ro/${page}`,
            lastModified: LEGAL_UPDATED,
            changeFrequency: 'monthly',
            priority: 0.5,
        })
        // Spanish
        sitemapEntries.push({
            url: `${baseUrl}/es/${page}`,
            lastModified: LEGAL_UPDATED,
            changeFrequency: 'monthly',
            priority: 0.5,
        })
        // Italian
        sitemapEntries.push({
            url: `${baseUrl}/it/${page}`,
            lastModified: LEGAL_UPDATED,
            changeFrequency: 'monthly',
            priority: 0.5,
        })
    }

    // 6. Generate Prop Firm Pages (EN + RO + ES + IT)
    for (const slug of firmSlugs) {
        // English
        sitemapEntries.push({
            url: `${baseUrl}/en/prop-firm/${slug}`,
            lastModified: OFFERS_UPDATED,
            changeFrequency: 'weekly',
            priority: 0.9,
        })
        // Romanian
        sitemapEntries.push({
            url: `${baseUrl}/ro/prop-firm/${slug}`,
            lastModified: OFFERS_UPDATED,
            changeFrequency: 'weekly',
            priority: 0.9,
        })
        // Spanish
        sitemapEntries.push({
            url: `${baseUrl}/es/prop-firm/${slug}`,
            lastModified: OFFERS_UPDATED,
            changeFrequency: 'weekly',
            priority: 0.9,
        })
        // Italian
        sitemapEntries.push({
            url: `${baseUrl}/it/prop-firm/${slug}`,
            lastModified: OFFERS_UPDATED,
            changeFrequency: 'weekly',
            priority: 0.9,
        })
    }

    // 7. Discount-code landing pages (/en/discount-code/<slug>, /ro/cod-reducere/<slug>)
    for (const lang of ['en', 'ro'] as const) for (const slug of discountSlugs(lang)) {
        sitemapEntries.push({
            url: `${baseUrl}${discountPath(lang, slug)}`,
            lastModified: OFFERS_UPDATED,
            changeFrequency: 'daily',
            priority: 0.95,
        })
    }

    // 8. US traders landing page (EN only)
    sitemapEntries.push({
        url: `${baseUrl}/en/prop-firms-that-accept-us-traders`,
        lastModified: new Date('2026-12-09'),
        changeFrequency: 'weekly',
        priority: 0.9,
    })

    // 9. Free tools (EN + RO)
    for (const lang of ['en', 'ro'] as const) {
        sitemapEntries.push({
            url: `${baseUrl}/${lang}/tools/drawdown-calculator`,
            lastModified: new Date('2026-12-09'),
            changeFrequency: 'monthly',
            priority: 0.9,
        })
    }

    // 10. "X vs Y" comparison pages (EN only)
    for (const c of comparisons) {
        sitemapEntries.push({
            url: `${baseUrl}/en/compare/${c.slug}`,
            lastModified: new Date(c.checked),
            changeFrequency: 'weekly',
            priority: 0.85,
        })
    }

    return sitemapEntries
}
