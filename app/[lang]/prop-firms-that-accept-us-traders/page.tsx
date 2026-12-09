import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Script from 'next/script';
import Link from 'next/link';
import { ExternalLink } from 'lucide-react';
import type { Locale } from '@/lib/i18n/config';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import CopyCouponButton from '../../components/CopyCouponButton';
import { getFirmBySlug, type PropFirm } from '@/lib/firms-data';
import { cheapest, hasCouponCode } from '@/lib/discount-pages';
import { discountPath } from '@/lib/discount-registry';

// English landing page for US traders: /en/prop-firms-that-accept-us-traders
// Only firms whose US eligibility we confirmed are listed (checked 2026-12-09):
// - InstantFunding: US is not in the restricted-countries list of its AML Policy (Nov 2026).
// - FunderPro: US is not on its help-center list of countries it cannot serve; its site says MT5
//   is not intended for US residents, so US traders use TradeLocker.
// - The Concept Trading: US residents accepted on TradeLocker only (not MT5).
// - Funded Futures Network: US not on its published restricted list (country trackers).
// - FunderPro Futures: US not on its help-center restricted list; Quantower/ATAS/DeepCharts/WebTrader.
// - Nexgen ProTrader Funding: US company (Nexgen ProTrader Funding LLC, Sarasota, Florida).
// Checked and left out (2026-12-09):
// - TradingCult: the United States is on its restricted-jurisdictions list (site footer).
// Offers, codes and prices come from lib/firms-data.ts.

export const revalidate = 86400;
export const dynamicParams = false;

const BASE = 'https://profirmshub.com';
const PATH = '/en/prop-firms-that-accept-us-traders';

interface PageProps {
    params: Promise<{ lang: Locale }>;
}

export async function generateStaticParams() {
    return [{ lang: 'en' }];
}

const notes: Record<string, { usNote: string; bestFor: string }> = {
    instantfunding: {
        usNote: 'The United States is not on the restricted-countries list in Instant Funding\'s AML policy. Platform availability can differ for US residents, so check which platforms you are offered at checkout.',
        bestFor: 'Forex and CFD traders who want a low-cost evaluation.',
    },
    funderpro: {
        usNote: 'The United States is not on FunderPro\'s list of countries it cannot serve, but its MT5 service is not offered to US residents, so US traders trade on TradeLocker.',
        bestFor: 'Forex and CFD traders who want a classic two-phase challenge with no trailing drawdown.',
    },
    'the-concept-trading': {
        usNote: 'Accepts US residents on TradeLocker. MetaTrader 5 is not available to US traders.',
        bestFor: 'Forex traders who want no daily drawdown and weekly payouts.',
    },
    'funded-futures-network': {
        usNote: 'Accepts US traders. Futures are traded on CME markets through Rithmic, so there is no MetaTrader restriction.',
        bestFor: 'Futures traders who want an end-of-day drawdown.',
    },
    'funderpro-futures': {
        usNote: 'Accepts US traders: the United States is not on its list of restricted countries. You trade CME, CBOT, NYMEX, COMEX and Eurex futures on Quantower, ATAS, DeepCharts or a browser WebTrader, so there is no MetaTrader restriction.',
        bestFor: 'Futures traders who want a monthly plan with no activation fee (Beginner plan).',
    },
    'nexgen-protrader-funding': {
        usNote: 'A US company (Nexgen ProTrader Funding LLC, based in Sarasota, Florida) built for US futures traders.',
        bestFor: 'Futures traders who want a monthly subscription and a long list of charting platforms.',
    },
};

const SLUGS = Object.keys(notes);

const faqs = [
    {
        q: 'Why do many prop firms not accept US traders?',
        a: 'In 2024 MetaQuotes, the company behind MetaTrader 4 and 5, pushed brokers to stop serving US prop firm clients, and in 2026 cTrader also restricted US prop firm access. Many forex prop firms paused US sign-ups or removed those platforms for US residents. Futures prop firms are less affected because they use futures platforms and data feeds such as Rithmic, CQG and Tradovate.',
    },
    {
        q: 'Which platform can US traders use at forex prop firms?',
        a: 'Usually TradeLocker. MetaTrader 5 is often not offered to US residents, and cTrader restricted US prop firm access in 2026. FunderPro and The Concept Trading both let US traders trade on TradeLocker.',
    },
    {
        q: 'Are futures prop firms better for US traders?',
        a: 'For most US traders, yes: futures firms trade regulated CME markets and do not depend on MetaTrader, so US residents are usually accepted. Forex prop firms that accept US traders exist too, but platform choice is more limited.',
    },
    {
        q: 'Does the restriction depend on citizenship or residence?',
        a: 'Most firms check where you live (your residence and the address on your ID), not only your passport. Always check the firm\'s terms for your situation before you buy.',
    },
    {
        q: 'Do I pay taxes on prop firm payouts in the US?',
        a: 'Payouts are usually treated as income from a service contract, and many firms send a 1099 form to US traders. Ask a tax professional about your own case; this is not tax advice.',
    },
];

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { lang } = await params;
    if (lang !== 'en') return { title: 'Not Found' };
    const year = new Date().getFullYear();
    const title = `Prop Firms That Accept US Traders (${year}): Verified List & Discount Codes`;
    const description = 'Prop firms that accept traders from the USA, checked against each firm\'s own rules: 3 forex firms and 3 futures firms, with prices, rules and working discount codes.';
    return {
        title,
        description,
        alternates: { canonical: `${BASE}${PATH}` },
        openGraph: { title, description, url: `${BASE}${PATH}`, type: 'article', locale: 'en_US' },
    };
}

function trackedLink(firm: PropFirm) {
    return `/api/analytics/track?dest=${encodeURIComponent(firm.link)}&firm=${encodeURIComponent(firm.name)}`;
}

export default async function UsTradersPage({ params }: PageProps) {
    const { lang } = await params;
    if (lang !== 'en') notFound();

    const firms = SLUGS.map((s) => getFirmBySlug(s)).filter((f): f is PropFirm => !!f && f.features.usaAccepted);

    const schema = [
        {
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            name: 'Prop firms that accept US traders',
            itemListElement: firms.map((f, i) => ({ '@type': 'ListItem', position: i + 1, name: f.name, url: `${BASE}/en/prop-firm/${f.slug}` })),
        },
        {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
        },
    ];

    return (
        <div className="min-h-screen flex flex-col bg-[#050505] text-slate-50">
            <Script id="us-traders-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
            <Header lang="en" />
            <main className="flex-1">
                <article className="container mx-auto max-w-4xl px-4 py-12">
                    <nav className="mb-6 text-sm text-slate-400">
                        <Link href="/" className="hover:text-emerald-400">Home</Link>
                        {' / '}
                        <span className="text-slate-300">Prop firms for US traders</span>
                    </nav>

                    <h1 className="mb-4 text-3xl font-bold text-white md:text-4xl">Prop Firms That Accept US Traders</h1>
                    <div className="mb-10 space-y-4 text-lg text-slate-300">
                        <p>
                            Since 2024 many prop firms have stopped accepting traders from the United States, mostly because MetaTrader and, later, cTrader restricted US prop firm access. If you live in the US, a lot of the firms you see advertised will not let you sign up.
                        </p>
                        <p>
                            This list only includes firms on ProFirmsHub where we could confirm that US residents are accepted. We check offers every day; we re-check eligibility whenever a firm changes its terms.
                        </p>
                    </div>

                    {/* Quick comparison */}
                    <div className="mb-12 overflow-x-auto rounded-2xl border border-slate-800">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-slate-900 text-slate-400">
                                <tr>
                                    <th className="px-4 py-3">Firm</th>
                                    <th className="px-4 py-3">Market</th>
                                    <th className="px-4 py-3">From</th>
                                    <th className="px-4 py-3">Offer</th>
                                    <th className="px-4 py-3">Code</th>
                                </tr>
                            </thead>
                            <tbody>
                                {firms.map((f) => {
                                    const low = cheapest(f);
                                    return (
                                        <tr key={f.slug} className="border-t border-slate-800">
                                            <td className="px-4 py-3 font-semibold text-white"><a href={`#${f.slug}`} className="hover:text-emerald-400">{f.name}</a></td>
                                            <td className="px-4 py-3 capitalize text-slate-300">{f.marketType}</td>
                                            <td className="px-4 py-3 text-slate-300">{low ? low.price : f.price}</td>
                                            <td className="px-4 py-3 text-emerald-400">{f.offer}</td>
                                            <td className="px-4 py-3 font-mono text-white">{hasCouponCode(f) ? f.coupon : 'Auto-applied'}</td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>

                    {firms.map((f, i) => {
                        const low = cheapest(f);
                        const codePage = discountPath('en', f.slug);
                        return (
                            <section key={f.slug} id={f.slug} className="mb-10 scroll-mt-24 rounded-2xl border border-slate-800 bg-slate-950 p-6">
                                <div className="mb-4 flex items-center gap-4">
                                    <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl bg-white p-2">
                                        <img src={f.logoUrl} alt={f.name} className="h-full w-full object-contain" />
                                    </div>
                                    <h2 className="text-2xl font-bold text-white">{i + 1}. {f.name}</h2>
                                </div>
                                <p className="mb-3 text-slate-300"><span className="font-semibold text-white">US traders: </span>{notes[f.slug].usNote}</p>
                                <p className="mb-4 text-slate-300"><span className="font-semibold text-white">Best for: </span>{notes[f.slug].bestFor}</p>
                                <dl className="mb-5 grid grid-cols-2 gap-3 text-sm md:grid-cols-4">
                                    <div><dt className="text-slate-500">From</dt><dd className="text-white">{low ? `${low.price} (${low.size})` : f.price}</dd></div>
                                    <div><dt className="text-slate-500">Profit split</dt><dd className="text-white">{f.profitSplit}</dd></div>
                                    <div><dt className="text-slate-500">Max drawdown</dt><dd className="text-white">{f.maxDD}</dd></div>
                                    <div><dt className="text-slate-500">Type</dt><dd className="text-white">{f.challengeType}</dd></div>
                                </dl>
                                <p className="mb-5 text-sm text-slate-400">Platforms: {f.platforms.join(', ')}</p>
                                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                                    {hasCouponCode(f) && <CopyCouponButton coupon={f.coupon} />}
                                    <a
                                        href={trackedLink(f)}
                                        target="_blank"
                                        rel="sponsored nofollow noopener"
                                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-emerald-600 to-emerald-500 px-6 py-3 font-bold text-white transition-all hover:scale-105"
                                    >
                                        Go to {f.name} ({f.offer})
                                        <ExternalLink className="h-4 w-4" />
                                    </a>
                                </div>
                                <div className="mt-4 flex flex-wrap gap-4 text-sm">
                                    {codePage && <Link href={codePage} className="text-emerald-400 hover:text-emerald-300">{f.name} discount code →</Link>}
                                    <Link href={`/en/prop-firm/${f.slug}`} className="text-emerald-400 hover:text-emerald-300">Full {f.name} review →</Link>
                                </div>
                            </section>
                        );
                    })}

                    <section className="mt-12">
                        <h2 className="mb-4 text-2xl font-bold text-white">Frequently asked questions</h2>
                        <div className="space-y-4">
                            {faqs.map((f) => (
                                <div key={f.q} className="rounded-xl border border-slate-800 bg-slate-950 p-4">
                                    <h3 className="mb-2 font-semibold text-white">{f.q}</h3>
                                    <p className="text-slate-300">{f.a}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    <p className="mt-10 text-sm text-slate-400">
                        Planning your risk? Use our free <Link href="/en/tools/drawdown-calculator" className="text-emerald-400 hover:text-emerald-300">prop firm drawdown calculator</Link>.
                    </p>
                    <p className="mt-6 text-xs text-slate-500">
                        ProFirmsHub earns a commission if you buy through the links on this page, at no extra cost to you. Eligibility rules change: always confirm on the firm&apos;s website before you pay. Prop trading accounts are simulated, and you can lose the evaluation fee. Nothing on this page is investment or tax advice.
                    </p>
                </article>
            </main>
            <Footer lang="en" />
        </div>
    );
}
