import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import CopyCouponButton from '../../../components/CopyCouponButton';
import Link from 'next/link';
import Script from 'next/script';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ExternalLink, Check, X, ShieldCheck, Zap } from 'lucide-react';
import type { Locale } from '@/lib/i18n/config';
import { getFirmBySlug } from '@/lib/firms-data';
import { discountPages, getDiscountPage, hasCouponCode, offerRo } from '@/lib/discount-pages';

// Romanian only for now: /ro/cod-reducere/<slug>
const LANG: Locale = 'ro';
const baseUrl = 'https://profirmshub.com';

// Rebuild once a day so the month in the title and the offers stay fresh.
export const revalidate = 86400;
export const dynamicParams = false;

interface PageProps {
    params: Promise<{ lang: Locale; slug: string }>;
}

export async function generateStaticParams() {
    return discountPages.map((p) => ({ lang: LANG, slug: p.slug }));
}

const monthRo = () =>
    new Date().toLocaleDateString('ro-RO', { month: 'long', year: 'numeric', timeZone: 'Europe/Bucharest' });

function load(lang: Locale, slug: string) {
    if (lang !== LANG) return null;
    const content = getDiscountPage(slug);
    const firm = getFirmBySlug(slug);
    if (!content || !firm) return null;
    return { content, firm, offer: offerRo(firm.offer) };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { lang, slug } = await params;
    const data = load(lang, slug);
    if (!data) return { title: 'Not Found' };
    const { firm, offer } = data;
    const code = hasCouponCode(firm) ? `cod ${firm.coupon}` : 'fără cod, reducere automată';
    // Keep the title short: only the first offer when there are several ("A / B").
    const title = `Cod Reducere ${firm.name} ${monthRo()}: ${offer.split(' / ')[0]}`;
    const description = `Cod de reducere ${firm.name} verificat: ${offer} (${code}). Cum aplici reducerea pas cu pas, prețuri pe fiecare cont și întrebări frecvente.`;
    const url = `${baseUrl}/ro/cod-reducere/${slug}`;
    return {
        title,
        description,
        alternates: { canonical: url },
        openGraph: { title, description, url, type: 'article', locale: 'ro_RO' },
    };
}

export default async function DiscountCodePage({ params }: PageProps) {
    const { lang, slug } = await params;
    const data = load(lang, slug);
    if (!data) notFound();
    const { content, firm, offer } = data;

    const withCode = hasCouponCode(firm);
    const trackedLink = `/api/analytics/track?dest=${encodeURIComponent(firm.link)}&firm=${encodeURIComponent(firm.name)}`;
    const intro = content.intro(firm, offer);
    const steps = content.steps(firm);
    const faqs = content.faqs(firm, offer);
    const otherPages = discountPages
        .filter((p) => p.slug !== slug)
        .map((p) => getFirmBySlug(p.slug))
        .filter((f): f is NonNullable<typeof f> => !!f);

    const faqSchema = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
    };

    const cta = (big = false) => (
        <a
            href={trackedLink}
            target="_blank"
            rel="sponsored nofollow noopener"
            className={`inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-emerald-600 to-emerald-500 font-bold text-white shadow-lg hover:shadow-emerald-900/40 transition-all hover:scale-105 ${big ? 'px-10 py-5 text-xl' : 'px-8 py-4 text-lg'}`}
        >
            Mergi la {firm.name}
            <ExternalLink className="h-5 w-5" />
        </a>
    );

    return (
        <div className="min-h-screen flex flex-col bg-[#050505] text-slate-50">
            <Script
                id={`faq-${firm.slug}`}
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />
            <Header lang={LANG} />
            <main className="flex-1">
                <article className="container mx-auto px-4 py-12 max-w-4xl">
                    <nav className="text-sm text-slate-400 mb-6">
                        <Link href="/ro" className="hover:text-emerald-400">Acasă</Link>
                        {' / '}
                        <Link href="/ro/coupons" className="hover:text-emerald-400">Coduri de reducere</Link>
                        {' / '}
                        <span className="text-slate-300">{firm.name}</span>
                    </nav>

                    {/* Hero */}
                    <header className="bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 rounded-2xl p-6 md:p-8 mb-10">
                        <div className="flex items-center gap-4 mb-5">
                            <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center p-2 flex-shrink-0">
                                <img src={firm.logoUrl} alt={firm.name} className="w-full h-full object-contain" />
                            </div>
                            <h1 className="text-3xl md:text-4xl font-bold text-white leading-tight">
                                Cod Reducere {firm.name}
                                <span className="block text-lg md:text-xl font-semibold text-slate-400 mt-1">{monthRo()}</span>
                            </h1>
                        </div>

                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 font-bold mb-6">
                            <Zap className="h-4 w-4" />
                            {offer}
                        </div>

                        <div className="flex flex-col md:flex-row md:items-center gap-6">
                            {withCode ? (
                                <div className="flex flex-col items-start gap-2">
                                                                        <CopyCouponButton coupon={firm.coupon} variant="large" labels={{ copy: 'Apasă ca să copiezi', copied: 'Cod copiat' }} />
                                </div>
                            ) : (
                                <div className="flex flex-col gap-1">
                                    <span className="text-white text-xl font-bold">Nu ai nevoie de cod</span>
                                    <span className="text-slate-400">Reducerea, când există, se aplică automat la checkout.</span>
                                </div>
                            )}
                            <div className="flex flex-col gap-2">
                                {cta()}
                            </div>
                        </div>

                        <p className="flex items-center gap-2 text-sm text-slate-400 mt-6">
                            <ShieldCheck className="h-4 w-4 text-emerald-400" />
                            Ofertele de pe ProFirmsHub sunt verificate zilnic pe site-ul firmei.
                        </p>
                    </header>

                    {/* Intro */}
                    <section className="mb-10 space-y-4">
                        {intro.map((p, i) => (
                            <p key={i} className="text-lg text-slate-300 leading-relaxed">{p}</p>
                        ))}
                    </section>

                    {/* Steps */}
                    <section className="mb-10">
                        <h2 className="text-2xl font-bold text-white mb-5">Cum aplici reducerea {firm.name}, pas cu pas</h2>
                        <ol className="space-y-3">
                            {steps.map((s, i) => (
                                <li key={i} className="flex gap-4 bg-slate-900/40 border border-slate-800 rounded-xl p-4">
                                    <span className="flex-shrink-0 w-8 h-8 rounded-full bg-emerald-500 text-black font-bold flex items-center justify-center">{i + 1}</span>
                                    <span className="text-slate-200 pt-1">{s}</span>
                                </li>
                            ))}
                        </ol>
                    </section>

                    {/* Prices */}
                    <section className="mb-10">
                        <h2 className="text-2xl font-bold text-white mb-5">Prețuri {firm.name} pe mărimea contului</h2>
                        <div className="overflow-x-auto">
                            <table className="w-full border-collapse">
                                <thead>
                                    <tr className="bg-slate-800">
                                        <th className="text-left p-4 text-white font-bold">Cont</th>
                                        <th className="text-center p-4 text-white font-bold">Preț</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {Object.entries(firm.capitalPricing).map(([size, pricing], i) => (
                                        <tr key={size} className={i % 2 === 0 ? 'bg-slate-900/30' : 'bg-slate-900/50'}>
                                            <td className="p-4 text-slate-300 border-t border-slate-800 font-medium">${Number(size).toLocaleString('en-US')}</td>
                                            <td className="p-4 text-center border-t border-slate-800">
                                                <span className="text-emerald-400 font-bold">{pricing.price}</span>
                                                {pricing.oldPrice !== pricing.price && (
                                                    <span className="text-slate-500 line-through ml-2 text-sm">{pricing.oldPrice}</span>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <p className="text-sm text-slate-500 mt-3">Prețuri în dolari americani. Prețul final îl vezi la checkout, pe site-ul {firm.name}.</p>
                    </section>

                    {/* Pros & cons */}
                    <section className="mb-10 grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-6">
                            <h2 className="text-lg font-bold text-emerald-400 mb-4">Avantaje</h2>
                            <ul className="space-y-2">
                                {(firm.pros.ro || firm.pros.en).map((p, i) => (
                                    <li key={i} className="flex items-start gap-2 text-slate-300">
                                        <Check className="h-4 w-4 text-emerald-400 mt-1 flex-shrink-0" />{p}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-6">
                            <h2 className="text-lg font-bold text-red-400 mb-4">Dezavantaje</h2>
                            <ul className="space-y-2">
                                {(firm.cons.ro || firm.cons.en).map((c, i) => (
                                    <li key={i} className="flex items-start gap-2 text-slate-300">
                                        <X className="h-4 w-4 text-red-400 mt-1 flex-shrink-0" />{c}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </section>

                    {/* FAQ */}
                    <section className="mb-10">
                        <h2 className="text-2xl font-bold text-white mb-5">Întrebări frecvente</h2>
                        <div className="space-y-4">
                            {faqs.map((f, i) => (
                                <div key={i} className="bg-slate-900/30 border border-slate-800 rounded-lg p-5">
                                    <h3 className="text-lg font-bold text-white mb-2">{f.q}</h3>
                                    <p className="text-slate-300">{f.a}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Final CTA */}
                    <section className="bg-gradient-to-br from-emerald-600/20 to-blue-600/20 border-2 border-emerald-500/50 rounded-2xl p-8 mb-10 text-center">
                        <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">{offer} la {firm.name}</h2>
                        {withCode && <p className="text-slate-300 mb-6">Nu uita să introduci codul <span className="font-mono font-bold text-white">{firm.coupon}</span> la checkout.</p>}
                        {!withCode && <p className="text-slate-300 mb-6">Reducerea se aplică automat când intri prin butonul de mai jos.</p>}
                        {cta(true)}
                        <p className="mt-6">
                            <Link href={`/ro/prop-firm/${firm.slug}`} className="text-emerald-400 hover:text-emerald-300 underline">
                                Citește recenzia completă {firm.name}
                            </Link>
                        </p>
                    </section>

                    {otherPages.length > 0 && (
                        <section className="mb-10">
                            <h2 className="text-xl font-bold text-white mb-4">Alte coduri de reducere</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {otherPages.map((f) => (
                                    <Link key={f.slug} href={`/ro/cod-reducere/${f.slug}`} className="flex items-center gap-4 bg-slate-900/30 border border-slate-800 rounded-xl p-4 hover:border-emerald-500/50 transition-all">
                                        <img src={f.logoUrl} alt={f.name} className="w-12 h-12 rounded-lg bg-white p-1 object-contain" />
                                        <div>
                                            <div className="text-white font-bold">Cod reducere {f.name}</div>
                                            <div className="text-emerald-400 text-sm">{offerRo(f.offer)}</div>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </section>
                    )}

                    <p className="text-xs text-slate-500 leading-relaxed">
                        ProFirmsHub primește un comision dacă cumperi prin linkurile de pe această pagină, fără cost în plus pentru tine.
                        Conturile de prop trading sunt simulate, iar tranzacționarea implică riscul de a pierde taxa plătită.
                        Informațiile de pe această pagină nu sunt sfaturi de investiții.
                    </p>
                </article>
            </main>
            <Footer lang={LANG} />
        </div>
    );
}
