'use client';

import React, { useState, useMemo } from 'react';
import { Search, Copy, Check, Zap, Clock, ShieldCheck, Star } from 'lucide-react';
import Link from 'next/link';
import Header from './Header';
import Footer from './Footer';
import type { Locale } from '@/lib/i18n/config';
import { allPropFirms } from '@/lib/firms-data';

// Translations for the coupons page
const translations = {
    en: {
        title: "Best Prop Trading",
        titleHighlight: "Discount Codes",
        activeToday: "Active Today",
        subtitle: "We negotiate directly with firms to offer you exclusive discounts",
        searchPlaceholder: "Search for your firm here...",
        flashSales: "Flash Sales",
        flashSalesSubtitle: "Limited-time offers that expire soon",
        viewOffer: "View Offer →",
        proTip: "Pro Tip:",
        howToUse: "How to use the code",
        readReview: "Read the review",
        proTipText: "Codes are verified daily. Use them as soon as possible for the best price!",
        verified: "Verified",
        copyCoupon: "Copy & Go",
        copied: "Copied!",
        noCoupon: "Use Link",
        off: "OFF",
        flashSale24h: "24H FLASH SALE!",
        limitedTime: "Limited Time!",
        weekendSpecial: "Weekend Special",
        couponCode: "Coupon Code",
        showCode: "Show Code & Copy",
        kickstart: "Kickstart 2026!",
        newYearSale: "New Year Sale",
        claimOffer: "Claim 20% OFF →",
        discountOnLink: "(Discount on Link)",
        freeReset: "FREE RESET!",
        newOffer: "New Offer!",
        bogoOffer: "🎁 BOGO + NO ACTIVATION FEE!",
        withCode: "with code",
        freeResetOffer: "🌶️ FREE RESET!",
        freeResetWithCode: "Free Reset + 10% OFF with code"
    },
    ro: {
        title: "Cele Mai Bune",
        titleHighlight: "Coduri de Reducere",
        activeToday: "Active Astăzi",
        subtitle: "Negociem direct cu firmele pentru reduceri exclusive",
        searchPlaceholder: "Caută firma ta aici...",
        flashSales: "Oferte Flash",
        flashSalesSubtitle: "Oferte pe timp limitat care expiră curând",
        viewOffer: "Vezi Oferta →",
        proTip: "Sfat Pro:",
        howToUse: "Cum aplici codul",
        readReview: "Citește recenzia",
        proTipText: "Codurile sunt verificate zilnic. Folosește-le cât mai curând pentru cel mai bun preț!",
        verified: "Verificat",
        copyCoupon: "Copiază",
        copied: "Copiat!",
        noCoupon: "Folosește Link",
        off: "REDUCERE",
        flashSale24h: "OFERTĂ FLASH 24H!",
        limitedTime: "Timp Limitat!",
        weekendSpecial: "Ofertă de Weekend",
        couponCode: "Cod Cupon",
        showCode: "Arată Codul",
        kickstart: "Start 2026!",
        newYearSale: "Promoție Anul Nou",
        claimOffer: "Ia 20% REDUCERE →",
        discountOnLink: "(Reducere pe Link)",
        freeReset: "RESETARE GRATUITĂ!",
        newOffer: "Ofertă Nouă!",
        bogoOffer: "🎁 BOGO + FĂRĂ TAXĂ ACTIVARE!",
        withCode: "cu codul",
        freeResetOffer: "🌶️ RESETARE GRATUITĂ!",
        freeResetWithCode: "Resetare gratuită + 10% reducere cu codul"
    },
    es: {
        title: "Mejores",
        titleHighlight: "Códigos de Descuento",
        activeToday: "Activos Hoy",
        subtitle: "Negociamos directamente con las firmas para descuentos exclusivos",
        searchPlaceholder: "Busca tu firma aquí...",
        flashSales: "Ventas Flash",
        flashSalesSubtitle: "Ofertas por tiempo limitado que expiran pronto",
        viewOffer: "Ver Oferta →",
        proTip: "Consejo Pro:",
        howToUse: "Cómo usar el código",
        readReview: "Leer la reseña",
        proTipText: "Los códigos se verifican diariamente. ¡Úsalos lo antes posible para el mejor precio!",
        verified: "Verificado",
        copyCoupon: "Copiar",
        copied: "¡Copiado!",
        noCoupon: "Usar Enlace",
        off: "DTO",
        flashSale24h: "¡VENTA FLASH 24H!",
        limitedTime: "¡Tiempo Limitado!",
        weekendSpecial: "Especial Fin de Semana",
        couponCode: "Código Cupón",
        showCode: "Mostrar Código",
        kickstart: "¡Inicio 2026!",
        newYearSale: "Oferta Año Nuevo",
        claimOffer: "Obtén 20% DTO →",
        discountOnLink: "(Descuento en Enlace)",
        freeReset: "¡REINICIO GRATIS!",
        newOffer: "¡Nueva Oferta!",
        bogoOffer: "🎁 BOGO + ¡SIN TARIFA DE ACTIVACIÓN!",
        withCode: "con el código",
        freeResetOffer: "🌶️ ¡REINICIO GRATIS!",
        freeResetWithCode: "Reinicio gratis + 10% DTO con código"
    },
    it: {
        title: "Migliori",
        titleHighlight: "Codici Sconto",
        activeToday: "Attivi Oggi",
        subtitle: "Negoziamo direttamente con le firm per sconti esclusivi",
        searchPlaceholder: "Cerca la tua firm qui...",
        flashSales: "Offerte Flash",
        flashSalesSubtitle: "Offerte a tempo limitato che scadono presto",
        viewOffer: "Vedi Offerta →",
        proTip: "Consiglio Pro:",
        howToUse: "Come usare il codice",
        readReview: "Leggi la recensione",
        proTipText: "I codici vengono verificati quotidianamente. Usali il prima possibile per il miglior prezzo!",
        verified: "Verificato",
        copyCoupon: "Copia & Vai",
        copied: "Copiato!",
        noCoupon: "Usa Link",
        off: "SCONTO",
        flashSale24h: "OFFERTA FLASH 24H!",
        limitedTime: "Tempo Limitato!",
        weekendSpecial: "Speciale Weekend",
        couponCode: "Codice Coupon",
        showCode: "Mostra Codice",
        kickstart: "Inizia 2026!",
        newYearSale: "Saldi Anno Nuovo",
        claimOffer: "Ottieni 20% SCONTO →",
        discountOnLink: "(Sconto sul Link)",
        freeReset: "RESET GRATUITO!",
        newOffer: "Nuova Offerta!",
        bogoOffer: "🎁 BOGO + NESSUN COSTO DI ATTIVAZIONE!",
        withCode: "con il codice",
        freeResetOffer: "🌶️ RESET GRATUITO!",
        freeResetWithCode: "Reset gratuito + 10% SCONTO con codice"
    }
};

// Firm interface for deals page
interface DealFirm {
    id: number;
    slug: string;
    name: string;
    logoUrl: string;
    discount: string;
    coupon: string;
    hasCode: boolean;
    profitSplit: string;
    challengeType: string;
    marketType: 'forex' | 'futures' | 'perpetuals';
    link: string;
    verified: boolean;
}

// Display order on the coupons page (firms not listed here are appended after, by rating)
const DEAL_ORDER = [
    'funded-futures-network',
    'ftmo',
    'ftmo-futures',
    'funded-trader-markets',
    'straightprop',
    'funded-trader-markets-perps',
    'vest-markets',
    'breakout',
    'tradingcult',
    'the-concept-trading',
    'fundingpips',
    'funderpro',
    'fundednext',
    'instantfunding',
    'funderpro-futures',
    'dominion-funding',
];

// Firms highlighted in the "Flash Sales" sidebar
const FLASH_SALE_SLUGS = ['funded-futures-network', 'funded-trader-markets', 'the-concept-trading', 'ftmo'];
const FLASH_SALE_STYLES = [
    { box: 'from-yellow-900/60 to-yellow-950/60 border-yellow-500/30', text: 'text-yellow-400' },
    { box: 'from-orange-900/60 to-orange-950/60 border-orange-500/30', text: 'text-orange-400' },
    { box: 'from-red-900/60 to-red-950/60 border-red-500/30', text: 'text-red-400' },
    { box: 'from-emerald-900/60 to-emerald-950/60 border-emerald-500/30', text: 'text-emerald-400' },
    { box: 'from-blue-900/60 to-blue-950/60 border-blue-500/30', text: 'text-blue-400' },
];

const orderIndex = (slug: string) => {
    const i = DEAL_ORDER.indexOf(slug);
    return i === -1 ? DEAL_ORDER.length : i;
};

// All deals come from lib/firms-data.ts so the coupons page always matches the rest of the site
// (firms without a current offer are left out: this page only lists active deals)
const allDeals: DealFirm[] = allPropFirms
    .filter((firm) => firm.offer)
    .sort((a, b) => orderIndex(a.slug) - orderIndex(b.slug) || b.rating - a.rating)
    .map((firm) => ({
        id: firm.id,
        slug: firm.slug,
        name: firm.name,
        logoUrl: firm.logoUrl,
        discount: firm.offer,
        coupon: firm.coupon,
        hasCode: !!firm.coupon && !/^no code/i.test(firm.coupon),
        profitSplit: firm.profitSplit,
        challengeType: firm.challengeType,
        marketType: firm.marketType,
        link: firm.link,
        verified: firm.verified,
    }));

const flashSales = FLASH_SALE_SLUGS
    .map((slug) => allDeals.find((d) => d.slug === slug))
    .filter((d): d is DealFirm => !!d);

interface CouponsPageProps {
    lang?: Locale;
    /** slug -> discount-code page path (only firms that have one in this language) */
    codePages?: Record<string, string>;
}

export default function LocalizedCouponsPage({ lang = 'en', codePages = {} }: CouponsPageProps) {
    const [searchQuery, setSearchQuery] = useState('');
    const [copiedId, setCopiedId] = useState<string | null>(null);

    const t = translations[lang] || translations.en;

    const filteredDeals = useMemo(() => {
        if (!searchQuery) return allDeals;
        return allDeals.filter(deal =>
            deal.name.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [searchQuery]);

    const handleCopyAndRedirect = (deal: DealFirm) => {
        if (deal.hasCode) {
            navigator.clipboard.writeText(deal.coupon);
            setCopiedId(deal.slug);
            setTimeout(() => setCopiedId(null), 3000);
        }
        window.open(deal.link, '_blank', 'noopener,noreferrer');
    };

    return (
        <div className="min-h-screen flex flex-col bg-[#050505] text-slate-50">
            <Header lang={lang} />
            <main className="flex-1">
                <div className="min-h-screen bg-black">
                    {/* Hero Section */}
                    <section className="relative py-20 overflow-hidden">
                        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none" />
                        <div className="absolute top-0 right-1/4 w-[400px] h-[400px] bg-red-500/5 blur-[100px] rounded-full pointer-events-none" />

                        <div className="container mx-auto px-4 relative z-10">
                            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4 text-center font-display uppercase tracking-tight">
                                {t.title} <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500">{t.titleHighlight}</span>
                            </h1>
                            <p className="text-xl text-slate-400 text-center mb-2">
                                <span className="text-emerald-400 font-semibold">{t.activeToday}</span> · {t.subtitle}
                            </p>
                            <div className="h-1 w-32 mx-auto bg-gradient-to-r from-red-500 to-orange-500 rounded-full mb-12" />

                            {/* Search Bar */}
                            <div className="max-w-2xl mx-auto mb-8">
                                <div className="relative">
                                    <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-500" />
                                    <input
                                        type="text"
                                        placeholder={t.searchPlaceholder}
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        className="w-full bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl pl-14 pr-6 py-5 text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500/50 focus:ring-2 focus:ring-emerald-500/20 transition-all duration-300 text-lg"
                                    />
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Main Content: Deals Grid + Flash Sales */}
                    <section className="pb-20">
                        <div className="container mx-auto px-4">
                            <div className="grid lg:grid-cols-3 gap-8">
                                {/* Flash Sales Sidebar - First on mobile */}
                                <div className="lg:col-span-1 order-first lg:order-last">
                                    <div className="sticky top-6">
                                        <div className="bg-gradient-to-br from-red-500/10 to-orange-500/10 backdrop-blur-lg border border-red-500/30 rounded-2xl p-6">
                                            <div className="flex items-center gap-2 mb-4">
                                                <Zap className="h-6 w-6 text-orange-400 animate-pulse" />
                                                <h3 className="text-xl font-bold text-white uppercase tracking-tight">{t.flashSales}</h3>
                                            </div>

                                            <div className="space-y-4">
                                                {flashSales.map((deal, i) => {
                                                    const style = FLASH_SALE_STYLES[i % FLASH_SALE_STYLES.length];
                                                    return (
                                                        <div key={deal.slug} className={`bg-gradient-to-br border rounded-xl p-4 ${style.box}`}>
                                                            <div className="flex items-start gap-3 mb-3">
                                                                <Zap className={`h-5 w-5 flex-shrink-0 mt-0.5 animate-pulse ${style.text}`} />
                                                                <div>
                                                                    <p className={`text-sm font-bold mb-1 ${style.text}`}>🔥 {deal.discount}</p>
                                                                    <p className="text-white font-semibold">{deal.name}</p>
                                                                    <p className="text-sm text-slate-300">
                                                                        {deal.hasCode ? (
                                                                            <>{t.withCode} <span className={`font-mono ${style.text}`}>{deal.coupon}</span></>
                                                                        ) : (
                                                                            <span className={`font-mono ${style.text}`}>{t.discountOnLink}</span>
                                                                        )}
                                                                    </p>
                                                                </div>
                                                            </div>
                                                            <a href={deal.link} target="_blank" rel="sponsored nofollow noopener noreferrer" className={`text-xs font-medium underline hover:opacity-80 ${style.text}`}>{t.viewOffer}</a>
                                                        </div>
                                                    );
                                                })}
                                            </div>

                                            <div className="mt-6 pt-6 border-t border-white/10">
                                                <p className="text-xs text-slate-400 leading-relaxed">💡 <span className="text-white font-semibold">{t.proTip}</span> {t.proTipText}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Deals Grid */}
                                <div className="lg:col-span-2 order-last lg:order-first">
                                    <div className="grid gap-6">
                                        {filteredDeals.map((deal) => (
                                            <div key={deal.slug} className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-emerald-500/50 transition-all">
                                                <div className="flex items-center gap-4 mb-4">
                                                    <div className="w-12 h-12 rounded-xl bg-black overflow-hidden">
                                                        <img src={deal.logoUrl} alt={deal.name} className="w-full h-full object-cover" />
                                                    </div>
                                                    <div className="flex-1">
                                                        <h3 className="font-bold text-white text-lg">{deal.name}</h3>
                                                        {deal.verified && (
                                                            <div className="flex items-center gap-1 text-xs text-blue-400">
                                                                <ShieldCheck className="h-3 w-3" /> {t.verified}
                                                            </div>
                                                        )}
                                                    </div>
                                                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-300 bg-white/5 border border-white/10 px-2 py-1 rounded-md">
                                                        {deal.marketType}
                                                    </span>
                                                </div>

                                                <div className="mb-4">
                                                    <div className="text-2xl font-bold text-emerald-400">{deal.discount}</div>
                                                    <div className="text-sm text-slate-400">{deal.profitSplit} profit split · {deal.challengeType}</div>
                                                </div>

                                                <div className="flex items-center gap-2 mb-4">
                                                    <code className="flex-1 bg-black/50 border border-dashed border-emerald-500/40 px-3 py-2 rounded-lg text-emerald-400 font-mono">
                                                        {deal.hasCode ? deal.coupon : t.discountOnLink}
                                                    </code>
                                                </div>

                                                <button
                                                    onClick={() => handleCopyAndRedirect(deal)}
                                                    className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 hover:opacity-90 transition"
                                                >
                                                    {copiedId === deal.slug ? (
                                                        <>
                                                            <Check className="h-5 w-5" />
                                                            {t.copied}
                                                        </>
                                                    ) : deal.hasCode ? (
                                                        <>
                                                            <Copy className="h-5 w-5" />
                                                            {t.copyCoupon}
                                                        </>
                                                    ) : (
                                                        <>
                                                            <Zap className="h-5 w-5" />
                                                            {t.noCoupon}
                                                        </>
                                                    )}
                                                </button>

                                                <div className="mt-3 flex flex-wrap justify-center gap-x-5 gap-y-1 text-sm">
                                                    {codePages[deal.slug] && (
                                                        <Link href={codePages[deal.slug]} className="text-emerald-400 hover:text-emerald-300">
                                                            {t.howToUse} →
                                                        </Link>
                                                    )}
                                                    <Link href={`/${lang}/prop-firm/${deal.slug}`} className="text-slate-400 hover:text-white">
                                                        {t.readReview} →
                                                    </Link>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </main>
            <Footer lang={lang} />
        </div>
    );
}
