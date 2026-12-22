import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import Link from 'next/link';
import Script from 'next/script';
import { ArrowLeft, Star, ShieldCheck, Check, X, Copy, ExternalLink, Clock, Percent, Globe, Zap, Calendar, CreditCard } from 'lucide-react';
import type { Locale } from '@/lib/i18n/config';
import type { Metadata } from 'next';
import { getFirmBySlug, getAllFirmSlugs, pageTranslations, allPropFirms } from '@/lib/firms-data';
import CopyCouponButton from '../../../components/CopyCouponButton';
import { discountPath } from '@/lib/discount-registry';
import { comparisonsForFirm } from '@/lib/comparisons';
import { notFound } from 'next/navigation';

interface PageProps {
    params: Promise<{ lang: Locale; slug: string }>;
}

// Generate static paths for all firms
export async function generateStaticParams() {
    const slugs = getAllFirmSlugs();
    const langs: Locale[] = ['en', 'ro', 'es', 'it'];

    return langs.flatMap(lang =>
        slugs.map(slug => ({ lang, slug }))
    );
}

// Generate metadata for each page
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { lang, slug } = await params;
    const firm = getFirmBySlug(slug);

    if (!firm) return { title: 'Not Found' };

    const t = pageTranslations[lang] || pageTranslations.en;
    const baseUrl = 'https://profirmshub.com';
    const path = `/${lang}/prop-firm/${slug}`;

    // firm.offer is empty when the firm has no promotion right now
    const titles = firm.offer ? {
        en: `${firm.name} Review 2026 – ${firm.offer} Discount Code & Pricing`,
        ro: `${firm.name} Recenzie 2026 – ${firm.offer} Cod Reducere & Prețuri`,
        es: `${firm.name} Reseña 2026 – ${firm.offer} Código Descuento & Precios`,
        it: `${firm.name} Recensione 2026 – ${firm.offer} Codice Sconto & Prezzi`
    } : {
        en: `${firm.name} Review 2026 – Pricing, Rules & Discounts`,
        ro: `${firm.name} Recenzie 2026 – Prețuri, Reguli & Reduceri`,
        es: `${firm.name} Reseña 2026 – Precios, Reglas & Descuentos`,
        it: `${firm.name} Recensione 2026 – Prezzi, Regole & Sconti`
    };

    const hasCode = !!firm.coupon && !/^no code/i.test(firm.coupon);
    const codeEn = hasCode ? ` with code ${firm.coupon}` : ' (no code needed)';
    const codeRo = hasCode ? ` cu codul ${firm.coupon}` : ' (fără cod)';
    const codeEs = hasCode ? ` con código ${firm.coupon}` : ' (sin código)';
    const codeIt = hasCode ? ` con il codice ${firm.coupon}` : ' (nessun codice)';

    const descriptions = {
        en: `${firm.name} review: ${firm.profitSplit} profit split, ${firm.maxDD} max drawdown.${firm.offer ? ` Get ${firm.offer}${codeEn}.` : ''} Full pricing, rules & trader reviews.`,
        ro: `${firm.name} recenzie: ${firm.profitSplit} împărțire profit, ${firm.maxDD} drawdown maxim.${firm.offer ? ` Obține ${firm.offer}${codeRo}.` : ''} Prețuri, reguli și recenzii.`,
        es: `${firm.name} reseña: ${firm.profitSplit} división de ganancias, ${firm.maxDD} drawdown máximo.${firm.offer ? ` Obtén ${firm.offer}${codeEs}.` : ''} Precios, reglas y reseñas.`,
        it: `${firm.name} recensione: ${firm.profitSplit} divisione dei profitti, ${firm.maxDD} drawdown massimo.${firm.offer ? ` Ottieni ${firm.offer}${codeIt}.` : ''} Prezzi, regole e recensioni.`
    };

    return {
        title: titles[lang as keyof typeof titles] || titles.en,
        description: descriptions[lang as keyof typeof descriptions] || descriptions.en,
        keywords: `${firm.name} review, ${firm.name} discount code, ${firm.name} coupon, ${hasCode ? `${firm.name} ${firm.coupon}, ` : ''}prop firm review, ${firm.name} pricing`,
        alternates: {
            canonical: `${baseUrl}${path}`,
            languages: {
                'en': `${baseUrl}/en/prop-firm/${slug}`,
                'ro': `${baseUrl}/ro/prop-firm/${slug}`,
                'es': `${baseUrl}/es/prop-firm/${slug}`,
                'it': `${baseUrl}/it/prop-firm/${slug}`,
                'x-default': `${baseUrl}/en/prop-firm/${slug}`
            }
        },
        openGraph: {
            title: titles[lang as keyof typeof titles] || titles.en,
            description: descriptions[lang as keyof typeof descriptions] || descriptions.en,
            url: `${baseUrl}${path}`,
            type: 'article'
        }
    };
}

export default async function PropFirmPage({ params }: PageProps) {
    const { lang, slug } = await params;
    const firm = getFirmBySlug(slug);

    if (!firm) {
        notFound();
    }

    const t = pageTranslations[lang] || pageTranslations.en;
    const homeLink = `/${lang}`;
    // Through our tracker, like the comparison table, so clicks here count in the admin.
    const trackedLink = `/api/analytics/track?dest=${encodeURIComponent(firm.link)}&firm=${encodeURIComponent(firm.name)}`;
    const discountPage = discountPath(lang, firm.slug);
    const comparisonLinks = lang === 'en'
        ? comparisonsForFirm(firm.slug).map((c) => ({
            href: `/en/compare/${c.slug}`,
            label: `${getFirmBySlug(c.a.firmSlug)?.name ?? c.a.firmSlug} vs ${getFirmBySlug(c.b.firmSlug)?.name ?? c.b.firmSlug}`,
        }))
        : [];

    // Get related firms (same market type, exclude current)
    const relatedFirms = allPropFirms
        .filter(f => f.slug !== firm.slug && f.marketType === firm.marketType)
        .slice(0, 3);

    // Schema.org structured data with Review/AggregateRating
    const structuredData = {
        "@context": "https://schema.org",
        "@type": "Product",
        "name": firm.name,
        "description": firm.description.en,
        "image": firm.logoUrl,
        "brand": {
            "@type": "Brand",
            "name": firm.name
        },
        "review": {
            "@type": "Review",
            "author": {
                "@type": "Organization",
                "name": "ProFirmsHub",
                "url": "https://profirmshub.com"
            },
            "datePublished": "2026-02-18",
            "reviewRating": {
                "@type": "Rating",
                "ratingValue": String(firm.rating),
                "bestRating": "5",
                "worstRating": "1"
            },
            "reviewBody": firm.description[lang as keyof typeof firm.description] || firm.description.en
        },
        "offers": {
            "@type": "Offer",
            "price": firm.price.replace(/[^0-9.]/g, ''),
            "priceCurrency": "USD",
            "availability": "https://schema.org/InStock",
            "url": firm.link
        }
    };

    return (
        <div className="min-h-screen flex flex-col bg-[#050505] text-slate-50">
            <Script
                id={`structured-data-${firm.slug}`}
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
            />
            <Header lang={lang} />
            <main className="flex-1">
                <article className="container mx-auto px-4 py-16 max-w-5xl">
                    {/* Back link */}
                    <Link href={homeLink} className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition mb-8">
                        <ArrowLeft className="h-4 w-4" />
                        {t.backToCompare}
                    </Link>

                    {/* Hero Section */}
                    <header className="bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 rounded-2xl p-8 mb-8">
                        <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                            {/* Logo */}
                            <div className="w-24 h-24 bg-white rounded-xl flex items-center justify-center p-2 flex-shrink-0">
                                <img src={firm.logoUrl} alt={firm.name} className="w-full h-full object-contain" />
                            </div>

                            {/* Info */}
                            <div className="flex-1">
                                <div className="flex items-center gap-3 mb-2">
                                    <h1 className="text-3xl md:text-4xl font-bold text-white">{firm.name}</h1>
                                    {firm.verified && (
                                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold">
                                            <ShieldCheck className="h-3 w-3" />
                                            {t.verified}
                                        </span>
                                    )}
                                </div>

                                <div className="flex flex-wrap items-center gap-4 mb-4 text-sm text-slate-400">
                                    <span className="flex items-center gap-1">
                                        <Star className="h-4 w-4 text-amber-400 fill-amber-400" />
                                        {firm.rating}/5 {t.rating}
                                    </span>
                                    <span>{firm.challengeType} Challenge</span>
                                    <span className="capitalize">{firm.marketType}</span>
                                </div>

                                {/* Offer Badge */}
                                {firm.offer && (
                                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-emerald-600 to-emerald-500 text-white font-bold">
                                        <Zap className="h-4 w-4" />
                                        {firm.offer}
                                        {firm.coupon && firm.coupon !== 'No Code' && (
                                            <CopyCouponButton coupon={firm.coupon} variant="badge" />
                                        )}
                                    </div>
                                )}
                            </div>

                            {/* CTA */}
                            <div className="flex flex-col gap-3">
                                <a
                                    href={trackedLink}
                                    target="_blank"
                                    rel="sponsored nofollow noopener"
                                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-emerald-600 to-emerald-500 px-8 py-4 text-lg font-bold text-white shadow-lg hover:shadow-emerald-900/40 transition-all hover:scale-105"
                                >
                                    {t.getFunded}
                                    <ExternalLink className="h-5 w-5" />
                                </a>
                                {discountPage && (
                                    <Link href={discountPage} className="text-center text-emerald-400 hover:text-emerald-300 text-sm underline">
                                        {lang === 'ro' ? `Cod reducere ${firm.name}: cum îl aplici` : `${firm.name} discount code: how to use it`}
                                    </Link>
                                )}
                                <span className="text-center text-slate-400 text-sm">
                                    {t.price}: <span className="text-white font-bold">{firm.price}</span>
                                    {firm.oldPrice !== firm.price && (
                                        <span className="line-through ml-2 text-slate-500">{firm.oldPrice}</span>
                                    )}
                                </span>
                            </div>
                        </div>
                    </header>

                    {/* Overview */}
                    <section className="mb-12">
                        <h2 className="text-2xl font-bold text-white mb-4">{t.overview}</h2>
                        <p className="text-lg text-slate-300 leading-relaxed">
                            {firm.description[lang as keyof typeof firm.description] || firm.description.en}
                        </p>
                    </section>

                    {/* Key Features Grid */}
                    <section className="mb-12">
                        <h2 className="text-2xl font-bold text-white mb-6">{t.keyFeatures}</h2>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-4 text-center">
                                <Percent className="h-8 w-8 text-emerald-400 mx-auto mb-2" />
                                <div className="text-sm text-slate-400">{t.maxDrawdown}</div>
                                <div className="text-xl font-bold text-white">{firm.maxDD}</div>
                            </div>
                            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-4 text-center">
                                <CreditCard className="h-8 w-8 text-blue-400 mx-auto mb-2" />
                                <div className="text-sm text-slate-400">{t.profitSplit}</div>
                                <div className="text-xl font-bold text-white">{firm.profitSplit}</div>
                            </div>
                            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-4 text-center">
                                <Clock className="h-8 w-8 text-amber-400 mx-auto mb-2" />
                                <div className="text-sm text-slate-400">{t.payoutSpeed}</div>
                                <div className="text-xl font-bold text-white">{firm.payoutDays} {t.days}</div>
                            </div>
                            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-4 text-center">
                                <Globe className="h-8 w-8 text-purple-400 mx-auto mb-2" />
                                <div className="text-sm text-slate-400">{t.usaAccepted}</div>
                                <div className="text-xl font-bold text-white">{firm.features.usaAccepted ? t.yes : t.no}</div>
                            </div>
                        </div>
                    </section>

                    {/* Trading Platforms */}
                    <section className="mb-12">
                        <h2 className="text-2xl font-bold text-white mb-4">{t.tradingPlatforms}</h2>
                        <div className="flex flex-wrap gap-3">
                            {firm.platforms.map((platform, i) => (
                                <span key={i} className="px-4 py-2 bg-slate-900/50 border border-slate-700 rounded-lg text-white font-medium">
                                    {platform}
                                </span>
                            ))}
                        </div>
                    </section>

                    {/* Features List */}
                    <section className="mb-12">
                        <h2 className="text-2xl font-bold text-white mb-4">{t.challengeRules}</h2>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                            {[
                                { label: t.noTimeLimit, value: firm.features.noTimeLimit },
                                { label: t.weeklyPayouts, value: firm.features.weeklyPayouts },
                                { label: t.cryptoPayout, value: firm.features.cryptoPayout },
                                { label: t.newsTrading, value: firm.features.newsTrading },
                                { label: t.usaAccepted, value: firm.features.usaAccepted },
                            ].map((item, i) => (
                                <div key={i} className={`flex items-center gap-2 px-4 py-3 rounded-lg border ${item.value ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' : 'bg-slate-900/30 border-slate-800 text-slate-500'}`}>
                                    {item.value ? <Check className="h-5 w-5" /> : <X className="h-5 w-5" />}
                                    {item.label}
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Pricing Table */}
                    <section className="mb-12">
                        <h2 className="text-2xl font-bold text-white mb-6">{t.pricingOptions}</h2>
                        <div className="overflow-x-auto">
                            <table className="w-full border-collapse">
                                <thead>
                                    <tr className="bg-slate-800">
                                        <th className="text-left p-4 text-white font-bold">{t.accountSize}</th>
                                        <th className="text-center p-4 text-white font-bold">{t.price}</th>
                                        <th className="text-center p-4 text-white font-bold">{t.discount}</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {Object.entries(firm.capitalPricing).map(([size, pricing], i) => (
                                        <tr key={size} className={i % 2 === 0 ? 'bg-slate-900/30' : 'bg-slate-900/50'}>
                                            <td className="p-4 text-slate-300 border-t border-slate-800 font-medium">
                                                ${parseInt(size).toLocaleString()}
                                            </td>
                                            <td className="p-4 text-center border-t border-slate-800">
                                                <span className="text-emerald-400 font-bold">{pricing.price}</span>
                                                {pricing.oldPrice !== pricing.price && (
                                                    <span className="text-slate-500 line-through ml-2 text-sm">{pricing.oldPrice}</span>
                                                )}
                                            </td>
                                            <td className="p-4 text-center border-t border-slate-800">
                                                {pricing.oldPrice !== pricing.price ? (
                                                    <span className="text-amber-400 font-bold">{firm.offer}</span>
                                                ) : (
                                                    <span className="text-slate-500">-</span>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </section>

                    {/* Pros & Cons */}
                    <section className="mb-12">
                        <h2 className="text-2xl font-bold text-white mb-6">{t.prosAndCons}</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-6">
                                <h3 className="text-lg font-bold text-emerald-400 mb-4 flex items-center gap-2">
                                    <Check className="h-5 w-5" />
                                    {t.pros}
                                </h3>
                                <ul className="space-y-2">
                                    {(firm.pros[lang as keyof typeof firm.pros] || firm.pros.en).map((pro, i) => (
                                        <li key={i} className="flex items-start gap-2 text-slate-300">
                                            <Check className="h-4 w-4 text-emerald-400 mt-1 flex-shrink-0" />
                                            {pro}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-6">
                                <h3 className="text-lg font-bold text-red-400 mb-4 flex items-center gap-2">
                                    <X className="h-5 w-5" />
                                    {t.cons}
                                </h3>
                                <ul className="space-y-2">
                                    {(firm.cons[lang as keyof typeof firm.cons] || firm.cons.en).map((con, i) => (
                                        <li key={i} className="flex items-start gap-2 text-slate-300">
                                            <X className="h-4 w-4 text-red-400 mt-1 flex-shrink-0" />
                                            {con}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </section>

                    {/* Comparisons (EN only) */}
                    {comparisonLinks.length > 0 && (
                        <section className="mb-12">
                            <h2 className="text-2xl font-bold text-white mb-4">Compare {firm.name}</h2>
                            <div className="flex flex-wrap gap-3">
                                {comparisonLinks.map((c) => (
                                    <Link key={c.href} href={c.href} className="rounded-lg border border-slate-800 bg-slate-900/40 px-4 py-2 text-emerald-400 hover:border-emerald-500/50 hover:text-emerald-300">
                                        {c.label} →
                                    </Link>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* FAQ */}
                    <section className="mb-12">
                        <h2 className="text-2xl font-bold text-white mb-6">{t.faqTitle}</h2>
                        <div className="space-y-4">
                            {[
                                { q: t.faq1Q.replace('this prop firm', firm.name), a: t.faq1A.replace('this is', `${firm.name} is`) },
                                { q: t.faq2Q, a: t.faq2A },
                                { q: t.faq3Q, a: t.faq3A },
                            ].map((faq, i) => (
                                <div key={i} className="bg-slate-900/30 border border-slate-800 rounded-lg p-6">
                                    <h3 className="text-lg font-bold text-white mb-2">{faq.q}</h3>
                                    <p className="text-slate-300">{faq.a}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* CTA Section */}
                    <section className="bg-gradient-to-br from-emerald-600/20 to-blue-600/20 border-2 border-emerald-500/50 rounded-2xl p-8 mb-12 text-center">
                        <h2 className="text-3xl font-bold text-white mb-4">{t.ctaTitle}</h2>
                        <p className="text-slate-300 text-lg mb-6">{t.ctaText}</p>
                        <a
                            href={trackedLink}
                            target="_blank"
                            rel="sponsored nofollow noopener"
                            className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-emerald-600 to-emerald-500 px-10 py-5 text-xl font-bold text-white shadow-lg hover:shadow-emerald-900/40 transition-all hover:scale-105"
                        >
                            {t.getFunded}{firm.offer && ` – ${firm.offer}`}
                            <ExternalLink className="h-5 w-5" />
                        </a>
                        {firm.coupon && firm.coupon !== 'No Code' && (
                            <div className="mt-8 flex flex-col items-center justify-center gap-3">
                                <span className="text-slate-400 text-sm font-medium uppercase tracking-wider">{t.copyCode}</span>
                                <CopyCouponButton coupon={firm.coupon} variant="large" />
                            </div>
                        )}
                    </section>

                    {/* Related Firms */}
                    {relatedFirms.length > 0 && (
                        <section>
                            <h2 className="text-2xl font-bold text-white mb-6">{t.relatedFirms}</h2>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                {relatedFirms.map(related => (
                                    <Link
                                        key={related.slug}
                                        href={`/${lang}/prop-firm/${related.slug}`}
                                        className="bg-slate-900/30 border border-slate-800 rounded-xl p-6 hover:border-emerald-500/50 transition-all group"
                                    >
                                        <div className="flex items-center gap-4 mb-3">
                                            <img src={related.logoUrl} alt={related.name} className="w-12 h-12 rounded-lg bg-white p-1 object-contain" />
                                            <div>
                                                <h3 className="text-white font-bold group-hover:text-emerald-400 transition">{related.name}</h3>
                                                <span className="text-emerald-400 text-sm">{related.offer}</span>
                                            </div>
                                        </div>
                                        <div className="flex items-center justify-between text-sm text-slate-400">
                                            <span>{related.profitSplit}</span>
                                            <span className="flex items-center gap-1">
                                                <Star className="h-3 w-3 text-amber-400 fill-amber-400" />
                                                {related.rating}
                                            </span>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </section>
                    )}
                </article>
            </main>
            <Footer lang={lang} />
        </div>
    );
}
