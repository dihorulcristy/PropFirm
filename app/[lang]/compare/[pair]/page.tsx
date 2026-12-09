import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Script from 'next/script';
import Link from 'next/link';
import { ExternalLink } from 'lucide-react';
import type { Locale } from '@/lib/i18n/config';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import CopyCouponButton from '../../../components/CopyCouponButton';
import { getFirmBySlug, type PropFirm } from '@/lib/firms-data';
import { hasCouponCode } from '@/lib/discount-pages';
import { discountPath } from '@/lib/discount-registry';
import { comparisons, getComparison, type Comparison, type ProgramRules } from '@/lib/comparisons';

// English "X vs Y" comparison pages: /en/compare/[pair]
// Rules come from lib/comparisons.ts (checked against the official sites);
// prices, offers, codes and platforms come from lib/firms-data.ts (updated daily).

export const revalidate = 86400;
export const dynamicParams = false;

const BASE = 'https://profirmshub.com';

interface PageProps {
    params: Promise<{ lang: Locale; pair: string }>;
}

export async function generateStaticParams() {
    return comparisons.map((c) => ({ lang: 'en', pair: c.slug }));
}

function load(pair: string): { c: Comparison; a: PropFirm; b: PropFirm } | null {
    const c = getComparison(pair);
    if (!c) return null;
    const a = getFirmBySlug(c.a.firmSlug);
    const b = getFirmBySlug(c.b.firmSlug);
    return a && b ? { c, a, b } : null;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { lang, pair } = await params;
    const data = lang === 'en' ? load(pair) : null;
    if (!data) return { title: 'Not Found' };
    const { c, a, b } = data;
    const year = new Date().getFullYear();
    const title = `${a.name} vs ${b.name} (${year}): Rules, Prices & Discount Codes Compared`;
    const description = `${a.name} vs ${b.name}: profit targets, daily and maximum loss, minimum trading days, profit split, payouts and prices side by side, checked against both firms' official rules.`;
    const url = `${BASE}/en/compare/${c.slug}`;
    return {
        title,
        description,
        alternates: { canonical: url },
        openGraph: { title, description, url, type: 'article', locale: 'en_US' },
    };
}

function trackedLink(firm: PropFirm) {
    return `/api/analytics/track?dest=${encodeURIComponent(firm.link)}&firm=${encodeURIComponent(firm.name)}`;
}

function sizeLabel(size: number) {
    return `$${size >= 1000 ? `${size / 1000}K` : size}`;
}

function checkedLabel(iso: string) {
    return new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}

const ruleRows: { label: string; key: keyof Omit<ProgramRules, 'firmSlug' | 'extras'> }[] = [
    { label: 'Program', key: 'program' },
    { label: 'Profit target', key: 'profitTarget' },
    { label: 'Daily loss limit', key: 'dailyLoss' },
    { label: 'Maximum loss', key: 'maxLoss' },
    { label: 'Minimum trading days', key: 'minDays' },
    { label: 'Time limit', key: 'timeLimit' },
    { label: 'Profit split', key: 'split' },
    { label: 'Rewards', key: 'rewards' },
    { label: 'Fee refund', key: 'feeRefund' },
];

function FirmCard({ firm, rules }: { firm: PropFirm; rules: ProgramRules }) {
    const codePage = discountPath('en', firm.slug);
    return (
        <div className="flex flex-col rounded-2xl border border-slate-800 bg-slate-950 p-6">
            <div className="mb-4 flex items-center gap-4">
                <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl bg-white p-2">
                    <img src={firm.logoUrl} alt={firm.name} className="h-full w-full object-contain" />
                </div>
                <div>
                    <h2 className="text-xl font-bold text-white">{firm.name}</h2>
                    <p className="text-sm text-slate-400">{rules.program}</p>
                </div>
            </div>
            <p className="mb-4 text-2xl font-bold text-emerald-400">{firm.offer}</p>
            <div className="mb-4">
                {hasCouponCode(firm) ? (
                    <CopyCouponButton coupon={firm.coupon} />
                ) : (
                    <p className="text-sm text-slate-400">No code needed: the discount is applied automatically through our link.</p>
                )}
            </div>
            <a
                href={trackedLink(firm)}
                target="_blank"
                rel="sponsored nofollow noopener"
                className="mt-auto inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-emerald-600 to-emerald-500 px-6 py-3 font-bold text-white transition-all hover:scale-105"
            >
                Go to {firm.name}
                <ExternalLink className="h-4 w-4" />
            </a>
            <div className="mt-4 flex flex-wrap gap-4 text-sm">
                {codePage && <Link href={codePage} className="text-emerald-400 hover:text-emerald-300">{firm.name} discount code →</Link>}
                <Link href={`/en/prop-firm/${firm.slug}`} className="text-emerald-400 hover:text-emerald-300">Full {firm.name} review →</Link>
            </div>
        </div>
    );
}

export default async function ComparePage({ params }: PageProps) {
    const { lang, pair } = await params;
    if (lang !== 'en') notFound();
    const data = load(pair);
    if (!data) notFound();
    const { c, a, b } = data;
    const others = comparisons.filter((o) => o.slug !== c.slug);
    const calculatorFirms = [a, b].filter((f) => f.slug === 'ftmo' || f.slug === 'fundednext' || f.slug === 'breakout');

    const schema = [
        {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE}/en` },
                { '@type': 'ListItem', position: 2, name: `${a.name} vs ${b.name}`, item: `${BASE}/en/compare/${c.slug}` },
            ],
        },
        {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: c.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
        },
    ];

    return (
        <div className="min-h-screen flex flex-col bg-[#050505] text-slate-50">
            <Script id={`compare-${c.slug}-schema`} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
            <Header lang="en" />
            <main className="flex-1">
                <article className="container mx-auto max-w-4xl px-4 py-12">
                    <nav className="mb-6 text-sm text-slate-400">
                        <Link href="/en" className="hover:text-emerald-400">Home</Link>
                        {' / '}
                        <span className="text-slate-300">{a.name} vs {b.name}</span>
                    </nav>

                    <h1 className="mb-4 text-3xl font-bold text-white md:text-4xl">{a.name} vs {b.name}</h1>
                    <p className="mb-3 text-lg text-slate-300">{c.intro}</p>
                    <p className="mb-10 text-sm text-slate-500">
                        Rules checked against both firms&apos; official websites on {checkedLabel(c.checked)}. Prices and offers are updated daily.
                    </p>

                    <div className="mb-12 grid gap-6 md:grid-cols-2">
                        <FirmCard firm={a} rules={c.a} />
                        <FirmCard firm={b} rules={c.b} />
                    </div>

                    <section className="mb-12">
                        <h2 className="mb-4 text-2xl font-bold text-white">Rules side by side</h2>
                        <div className="overflow-x-auto rounded-2xl border border-slate-800">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-slate-900 text-slate-400">
                                    <tr>
                                        <th className="px-4 py-3 w-1/4">&nbsp;</th>
                                        <th className="px-4 py-3">{a.name}</th>
                                        <th className="px-4 py-3">{b.name}</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {ruleRows.map((row) => (
                                        <tr key={row.key} className="border-t border-slate-800 align-top">
                                            <th scope="row" className="px-4 py-3 font-medium text-slate-400">{row.label}</th>
                                            <td className="px-4 py-3 text-slate-200">{c.a[row.key]}</td>
                                            <td className="px-4 py-3 text-slate-200">{c.b[row.key]}</td>
                                        </tr>
                                    ))}
                                    <tr className="border-t border-slate-800 align-top">
                                        <th scope="row" className="px-4 py-3 font-medium text-slate-400">Platforms</th>
                                        <td className="px-4 py-3 text-slate-200">{a.platforms.join(', ')}</td>
                                        <td className="px-4 py-3 text-slate-200">{b.platforms.join(', ')}</td>
                                    </tr>
                                    <tr className="border-t border-slate-800 align-top">
                                        <th scope="row" className="px-4 py-3 font-medium text-slate-400">Current offer</th>
                                        <td className="px-4 py-3 text-slate-200">{a.offer}{hasCouponCode(a) ? ` with code ${a.coupon}` : ' (automatic)'}</td>
                                        <td className="px-4 py-3 text-slate-200">{b.offer}{hasCouponCode(b) ? ` with code ${b.coupon}` : ' (automatic)'}</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </section>

                    <section className="mb-12">
                        <h2 className="mb-4 text-2xl font-bold text-white">Prices</h2>
                        <div className="overflow-x-auto rounded-2xl border border-slate-800">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-slate-900 text-slate-400">
                                    <tr>
                                        <th className="px-4 py-3">Account size</th>
                                        <th className="px-4 py-3">{a.name}</th>
                                        <th className="px-4 py-3">{b.name}</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {c.sizes.map((size) => (
                                        <tr key={size} className="border-t border-slate-800">
                                            <th scope="row" className="px-4 py-3 font-medium text-slate-300">{sizeLabel(size)}</th>
                                            {[a, b].map((f) => {
                                                const p = f.capitalPricing[size];
                                                return (
                                                    <td key={f.slug} className="px-4 py-3">
                                                        {p ? (
                                                            <>
                                                                <span className="font-semibold text-white">{p.price}</span>
                                                                {p.oldPrice !== p.price && <span className="ml-2 text-slate-500 line-through">{p.oldPrice}</span>}
                                                            </>
                                                        ) : (
                                                            <span className="text-slate-500">not offered</span>
                                                        )}
                                                    </td>
                                                );
                                            })}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <p className="mt-3 text-sm text-slate-500">
                            Prices from our daily offer check, before any discount code. The firm&apos;s checkout shows the final price in your currency.
                        </p>
                    </section>

                    <section className="mb-12">
                        <h2 className="mb-4 text-2xl font-bold text-white">Key differences</h2>
                        <ul className="list-disc space-y-2 pl-6 text-slate-300">
                            {c.differences.map((d) => <li key={d}>{d}</li>)}
                        </ul>
                    </section>

                    <section className="mb-12">
                        <h2 className="mb-4 text-2xl font-bold text-white">Also worth knowing</h2>
                        <div className="grid gap-6 md:grid-cols-2">
                            {[{ f: a, r: c.a }, { f: b, r: c.b }].map(({ f, r }) => (
                                <div key={f.slug} className="rounded-xl border border-slate-800 bg-slate-950 p-5">
                                    <h3 className="mb-2 font-semibold text-white">{f.name}</h3>
                                    <ul className="list-disc space-y-1 pl-5 text-sm text-slate-300">
                                        {r.extras.map((x) => <li key={x}>{x}</li>)}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section className="mb-12">
                        <h2 className="mb-4 text-2xl font-bold text-white">Which one fits your trading?</h2>
                        <div className="space-y-3 text-slate-300">
                            <p>{c.fitA}</p>
                            <p>{c.fitB}</p>
                            <p>
                                Both are evaluations on simulated capital, and you can lose the fee. The rules you can follow every day matter more than the size of the discount.
                                {calculatorFirms.length > 0 && (
                                    <>
                                        {' '}Before you trade, check how much room you have left today with our free{' '}
                                        <Link href="/en/tools/drawdown-calculator" className="text-emerald-400 hover:text-emerald-300">drawdown calculator</Link>
                                        {' '}(it has {calculatorFirms.map((f) => f.name).join(' and ')} presets).
                                    </>
                                )}
                            </p>
                        </div>
                    </section>

                    <section className="mb-12">
                        <h2 className="mb-4 text-2xl font-bold text-white">Frequently asked questions</h2>
                        <div className="space-y-4">
                            {c.faqs.map((f) => (
                                <div key={f.q} className="rounded-xl border border-slate-800 bg-slate-950 p-4">
                                    <h3 className="mb-2 font-semibold text-white">{f.q}</h3>
                                    <p className="text-slate-300">{f.a}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {others.length > 0 && (
                        <section className="mb-10">
                            <h2 className="mb-3 text-xl font-bold text-white">More comparisons</h2>
                            <ul className="flex flex-wrap gap-4 text-sm">
                                {others.map((o) => {
                                    const oa = getFirmBySlug(o.a.firmSlug);
                                    const ob = getFirmBySlug(o.b.firmSlug);
                                    if (!oa || !ob) return null;
                                    return (
                                        <li key={o.slug}>
                                            <Link href={`/en/compare/${o.slug}`} className="text-emerald-400 hover:text-emerald-300">{oa.name} vs {ob.name} →</Link>
                                        </li>
                                    );
                                })}
                            </ul>
                        </section>
                    )}

                    <p className="text-xs text-slate-500">
                        ProFirmsHub earns a commission if you buy through the links on this page, at no extra cost to you. Rules and prices change: always confirm them on the firm&apos;s website before you pay. Prop trading accounts are simulated, and you can lose the evaluation fee. Nothing on this page is investment advice.
                    </p>
                </article>
            </main>
            <Footer lang="en" />
        </div>
    );
}
