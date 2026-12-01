'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Copy, Check, ArrowRight, Zap } from 'lucide-react';
import { allPropFirms } from '@/lib/firms-data';
import type { Locale } from '@/lib/i18n/config';

const translations = {
    en: {
        badge: 'NEW',
        title: 'Perpetuals Prop Firms',
        subtitle: 'Get funded to trade crypto, stocks & commodities perpetual futures 24/7.',
        profitSplit: 'Profit split',
        maxDD: 'Max drawdown',
        type: 'Type',
        from: 'From',
        code: 'Code',
        copied: 'Copied!',
        autoApplied: 'Discount applied automatically via link',
        getFunded: 'Get Funded',
        review: 'Full review',
    },
    ro: {
        badge: 'NOU',
        title: 'Firme Prop pentru Perpetuals',
        subtitle: 'Finanțare pentru tranzacționarea perpetual futures pe crypto, acțiuni și mărfuri, 24/7.',
        profitSplit: 'Împărțire profit',
        maxDD: 'Drawdown maxim',
        type: 'Tip',
        from: 'De la',
        code: 'Cod',
        copied: 'Copiat!',
        autoApplied: 'Reducere aplicată automat prin link',
        getFunded: 'Obține Finanțare',
        review: 'Recenzie completă',
    },
    es: {
        badge: 'NUEVO',
        title: 'Firmas Prop de Perpetuos',
        subtitle: 'Obtén financiación para operar futuros perpetuos de cripto, acciones y materias primas 24/7.',
        profitSplit: 'División de ganancias',
        maxDD: 'Drawdown máximo',
        type: 'Tipo',
        from: 'Desde',
        code: 'Código',
        copied: '¡Copiado!',
        autoApplied: 'Descuento aplicado automáticamente con el enlace',
        getFunded: 'Obtener Financiación',
        review: 'Reseña completa',
    },
    it: {
        badge: 'NUOVO',
        title: 'Prop Firm per Perpetui',
        subtitle: 'Ottieni un finanziamento per fare trading di futures perpetui su crypto, azioni e materie prime 24/7.',
        profitSplit: 'Divisione profitti',
        maxDD: 'Drawdown massimo',
        type: 'Tipo',
        from: 'Da',
        code: 'Codice',
        copied: 'Copiato!',
        autoApplied: 'Sconto applicato automaticamente tramite link',
        getFunded: 'Ottieni Finanziamento',
        review: 'Recensione completa',
    },
};

const perpFirms = allPropFirms
    .filter((f) => f.marketType === 'perpetuals')
    .sort((a, b) => b.rating - a.rating);

export default function PerpetualsSection({ lang = 'en' }: { lang?: Locale }) {
    const t = translations[lang as keyof typeof translations] || translations.en;
    const [copied, setCopied] = useState<string | null>(null);

    if (perpFirms.length === 0) return null;

    const copy = (slug: string, code: string) => {
        navigator.clipboard.writeText(code);
        setCopied(slug);
        setTimeout(() => setCopied(null), 2000);
    };

    return (
        <section className="py-16 px-4">
            <div className="container mx-auto max-w-6xl">
                <div className="text-center mb-10">
                    <span className="inline-flex items-center gap-1 text-xs font-bold tracking-widest text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 rounded-full mb-4">
                        <Zap className="h-3 w-3" /> {t.badge}
                    </span>
                    <h2 className="text-3xl md:text-4xl font-bold text-white font-display uppercase tracking-tight mb-3">
                        ♾️ {t.title}
                    </h2>
                    <p className="text-slate-400 max-w-2xl mx-auto">{t.subtitle}</p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {perpFirms.map((firm) => {
                        const description = firm.description[lang as keyof typeof firm.description] || firm.description.en;
                        return (
                            <div
                                key={firm.slug}
                                className="flex flex-col bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-emerald-500/50 transition-all"
                            >
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="w-14 h-14 rounded-xl bg-white overflow-hidden flex-shrink-0">
                                        <img src={firm.logoUrl} alt={`${firm.name} logo`} className="w-full h-full object-cover" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-white">{firm.name}</h3>
                                        <div className="text-sm text-emerald-400 font-semibold">{firm.offer}</div>
                                    </div>
                                </div>

                                <p className="text-sm text-slate-400 mb-5 line-clamp-3">{description}</p>

                                <div className="grid grid-cols-2 gap-3 mb-5 text-sm">
                                    <div className="bg-black/40 rounded-lg px-3 py-2">
                                        <div className="text-slate-500 text-xs">{t.profitSplit}</div>
                                        <div className="text-white font-semibold">{firm.profitSplit}</div>
                                    </div>
                                    <div className="bg-black/40 rounded-lg px-3 py-2">
                                        <div className="text-slate-500 text-xs">{t.maxDD}</div>
                                        <div className="text-white font-semibold">{firm.maxDD}</div>
                                    </div>
                                    <div className="bg-black/40 rounded-lg px-3 py-2">
                                        <div className="text-slate-500 text-xs">{t.type}</div>
                                        <div className="text-white font-semibold">{firm.challengeType}</div>
                                    </div>
                                    <div className="bg-black/40 rounded-lg px-3 py-2">
                                        <div className="text-slate-500 text-xs">{t.from}</div>
                                        <div className="text-white font-semibold">
                                            {Object.values(firm.capitalPricing)[0]?.price ?? firm.price}
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-auto space-y-3">
                                    {/^no code/i.test(firm.coupon) ? (
                                        <div className="w-full flex items-center justify-center gap-2 bg-black/50 border border-dashed border-emerald-500/40 px-4 py-2.5 rounded-lg text-emerald-400 text-sm font-semibold">
                                            <Check className="h-4 w-4" /> {t.autoApplied}
                                        </div>
                                    ) : (
                                        <button
                                            onClick={() => copy(firm.slug, firm.coupon)}
                                            className="w-full flex items-center justify-between bg-black/50 border border-dashed border-emerald-500/40 px-4 py-2.5 rounded-lg text-emerald-400 font-mono hover:border-emerald-400 transition-colors"
                                        >
                                            <span>
                                                <span className="text-slate-500 font-sans text-xs mr-2">{t.code}</span>
                                                {firm.coupon}
                                            </span>
                                            {copied === firm.slug ? (
                                                <span className="flex items-center gap-1 text-xs font-sans"><Check className="h-4 w-4" /> {t.copied}</span>
                                            ) : (
                                                <Copy className="h-4 w-4" />
                                            )}
                                        </button>
                                    )}
                                    <div className="flex gap-3">
                                        <a
                                            href={`/api/analytics/track?dest=${encodeURIComponent(firm.link)}&firm=${encodeURIComponent(firm.name)}`}
                                            target="_blank"
                                            rel="sponsored nofollow noopener noreferrer"
                                            className="flex-1 flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-black font-bold py-3 rounded-xl transition-colors"
                                        >
                                            {t.getFunded} <ArrowRight className="h-4 w-4" />
                                        </a>
                                        <Link
                                            href={`/${lang}/prop-firm/${firm.slug}`}
                                            className="flex items-center justify-center px-4 py-3 rounded-xl border border-white/10 text-slate-300 hover:text-white hover:border-white/30 text-sm transition-colors"
                                        >
                                            {t.review}
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
