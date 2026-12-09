import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Script from 'next/script';
import Link from 'next/link';
import type { Locale } from '@/lib/i18n/config';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import DrawdownCalculator, { type CalcLang } from '../../../components/DrawdownCalculator';
import { drawdownPresets } from '@/lib/drawdown-presets';
import { discountPath } from '@/lib/discount-registry';

// Free prop firm drawdown / daily loss calculator: /en/tools/drawdown-calculator, /ro/tools/drawdown-calculator
export const dynamicParams = false;

const BASE = 'https://profirmshub.com';
const PATH = '/tools/drawdown-calculator';

interface PageProps {
    params: Promise<{ lang: Locale }>;
}

export async function generateStaticParams() {
    return [{ lang: 'en' }, { lang: 'ro' }];
}

const copy = {
    en: {
        title: 'Prop Firm Drawdown Calculator: Daily Loss & Max Loss Limits',
        metaDescription: 'Free prop firm drawdown calculator. See how much you can still lose today before breaking the daily loss or max loss rule at FTMO, FundedNext, Breakout and FTM Perps, or enter your own rules.',
        h1: 'Prop Firm Drawdown Calculator',
        lead: 'Enter your account size, the balance you started the day with and your current equity. The calculator shows the exact equity level you must stay above, how much you can still lose today and how far you are from the profit target.',
        howTitle: 'How prop firm drawdown limits work',
        how: [
            'Most prop firms have two loss limits. The daily loss limit protects one trading day; the max loss limit protects the whole account. Your equity, open trades included, must stay above both floors at all times. Whichever floor is higher is the one that ends the account first.',
            'The daily floor is reset every day at a fixed time. Some firms (FTMO, FundedNext) take a percentage of the initial account size and subtract it from the day\'s starting balance. Others (Breakout) take a percentage of the starting balance itself, so the allowed loss grows and shrinks with your account.',
            'A static max loss never moves: on a $100,000 account with a 10% limit the floor stays at $90,000. A trailing max loss follows your highest balance up, which makes it tighter after a winning streak. That is why the same percentage can feel very different from one firm to another.',
        ],
        faqTitle: 'Frequently asked questions',
        faqs: [
            { q: 'What is the difference between daily loss and max loss?', a: 'The daily loss limit caps how much you can lose in one trading day and resets every day. The max loss limit caps the total loss on the account and does not reset. Breaking either one ends the evaluation or the funded account.' },
            { q: 'Do open trades count toward the daily loss limit?', a: 'Yes, at the firms in this calculator the limit is checked against equity, which includes floating profit and loss on open trades as well as commissions and swaps.' },
            { q: 'What is a static drawdown?', a: 'A static drawdown is a fixed floor calculated from the initial account size. It does not move when your balance grows, so profits give you more room instead of raising the floor.' },
            { q: 'How is the FTMO daily loss calculated?', a: 'On the 2-Step FTMO Challenge the daily loss limit is 5% of the initial account size, subtracted from the balance you had at midnight CE(S)T. On a $100,000 account that starts the day at $102,000, equity must stay above $97,000 that day.' },
            { q: 'How is the Breakout daily loss calculated?', a: 'Breakout uses 3% of your balance at 00:30 UTC, recalculated every day. With a $105,000 balance at reset, the floor for the day is $101,850.' },
        ],
        codesTitle: 'Discount codes for these firms',
        code: (name: string) => `${name} discount code`,
    },
    ro: {
        title: 'Calculator Drawdown Prop Firm: Pierdere Zilnică și Maximă',
        metaDescription: 'Calculator gratuit de drawdown pentru prop firms. Vezi cât mai poți pierde azi până încalci regula de pierdere zilnică sau maximă la FTMO, FundedNext, Breakout și FTM Perps, sau introdu propriile reguli.',
        h1: 'Calculator Drawdown Prop Firm',
        lead: 'Introdu mărimea contului, soldul cu care ai început ziua și equity-ul de acum. Calculatorul îți arată nivelul exact sub care nu ai voie să cobori, cât mai poți pierde azi și cât mai ai până la ținta de profit.',
        howTitle: 'Cum funcționează limitele de drawdown',
        how: [
            'Majoritatea firmelor prop au două limite de pierdere. Limita zilnică protejează o zi de tranzacționare, iar limita maximă protejează tot contul. Equity-ul, cu pozițiile deschise incluse, trebuie să rămână tot timpul peste ambele praguri. Pragul mai sus este cel care îți închide primul contul.',
            'Pragul zilnic se resetează în fiecare zi la o oră fixă. Unele firme (FTMO, FundedNext) iau un procent din mărimea inițială a contului și îl scad din soldul de la începutul zilei. Altele (Breakout) iau procentul din soldul de la începutul zilei, deci pierderea permisă crește și scade odată cu contul.',
            'O pierdere maximă statică nu se mișcă: la un cont de $100.000 cu limită de 10%, pragul rămâne la $90.000. O pierdere maximă trailing urcă odată cu cel mai mare sold, deci devine mai strânsă după o serie de câștiguri. De aceea același procent se simte foarte diferit de la o firmă la alta.',
        ],
        faqTitle: 'Întrebări frecvente',
        faqs: [
            { q: 'Care e diferența dintre pierderea zilnică și pierderea maximă?', a: 'Limita zilnică arată cât poți pierde într-o singură zi și se resetează zilnic. Limita maximă arată cât poți pierde în total pe cont și nu se resetează. Dacă o încalci pe oricare, pierzi evaluarea sau contul finanțat.' },
            { q: 'Se iau în calcul și pozițiile deschise?', a: 'Da, la firmele din calculator limita se verifică pe equity, adică include profitul sau pierderea flotantă a pozițiilor deschise, plus comisioanele și swap-urile.' },
            { q: 'Ce este drawdown-ul static?', a: 'Drawdown-ul static este un prag fix, calculat din mărimea inițială a contului. Nu urcă atunci când soldul crește, deci profitul îți dă mai mult spațiu în loc să ridice pragul.' },
            { q: 'Cum se calculează pierderea zilnică la FTMO?', a: 'La FTMO Challenge 2-Step limita zilnică este 5% din mărimea inițială a contului, scăzută din soldul de la miezul nopții (ora Cehiei). La un cont de $100.000 care începe ziua cu $102.000, equity-ul trebuie să rămână peste $97.000 în ziua respectivă.' },
            { q: 'Cum se calculează pierderea zilnică la Breakout?', a: 'Breakout folosește 3% din soldul de la ora 00:30 UTC, recalculat zilnic. Cu un sold de $105.000 la resetare, pragul zilei este $101.850.' },
        ],
        codesTitle: 'Coduri de reducere pentru aceste firme',
        code: (name: string) => `Cod reducere ${name}`,
    },
} as const;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { lang } = await params;
    if (lang !== 'en' && lang !== 'ro') return { title: 'Not Found' };
    const c = copy[lang];
    const url = `${BASE}/${lang}${PATH}`;
    return {
        title: c.title,
        description: c.metaDescription,
        alternates: {
            canonical: url,
            languages: { en: `${BASE}/en${PATH}`, ro: `${BASE}/ro${PATH}`, 'x-default': `${BASE}/en${PATH}` },
        },
        openGraph: { title: c.title, description: c.metaDescription, url, type: 'website', locale: lang === 'ro' ? 'ro_RO' : 'en_US' },
    };
}

export default async function DrawdownCalculatorPage({ params }: PageProps) {
    const { lang } = await params;
    if (lang !== 'en' && lang !== 'ro') notFound();
    const l = lang as CalcLang;
    const c = copy[l];

    const discountLinks: Record<string, string | null> = {};
    for (const p of drawdownPresets) if (p.firmSlug) discountLinks[p.firmSlug] = discountPath(l, p.firmSlug);
    const firmLinks = Array.from(new Map(
        drawdownPresets
            .filter((p) => p.firmSlug && discountLinks[p.firmSlug])
            .map((p) => [p.firmSlug as string, { name: p.label.split(' ')[0], href: discountLinks[p.firmSlug as string] as string }]),
    ).values());

    const schema = [
        {
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: c.h1,
            url: `${BASE}/${l}${PATH}`,
            applicationCategory: 'FinanceApplication',
            operatingSystem: 'Any',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        },
        {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: c.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
        },
    ];

    return (
        <div className="min-h-screen flex flex-col bg-[#050505] text-slate-50">
            <Script id={`calc-schema-${l}`} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
            <Header lang={l} />
            <main className="flex-1">
                <article className="container mx-auto max-w-5xl px-4 py-12">
                    <h1 className="mb-4 text-3xl font-bold text-white md:text-4xl">{c.h1}</h1>
                    <p className="mb-8 max-w-3xl text-lg text-slate-300">{c.lead}</p>

                    <DrawdownCalculator lang={l} discountLinks={discountLinks} />

                    <section className="mt-12 max-w-3xl space-y-4 text-slate-300">
                        <h2 className="text-2xl font-bold text-white">{c.howTitle}</h2>
                        {c.how.map((p, i) => <p key={i}>{p}</p>)}
                    </section>

                    <section className="mt-12 max-w-3xl">
                        <h2 className="mb-4 text-2xl font-bold text-white">{c.faqTitle}</h2>
                        <div className="space-y-4">
                            {c.faqs.map((f) => (
                                <div key={f.q} className="rounded-xl border border-slate-800 bg-slate-950 p-4">
                                    <h3 className="mb-2 font-semibold text-white">{f.q}</h3>
                                    <p className="text-slate-300">{f.a}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {firmLinks.length > 0 && (
                        <section className="mt-12">
                            <h2 className="mb-4 text-2xl font-bold text-white">{c.codesTitle}</h2>
                            <div className="flex flex-wrap gap-3">
                                {firmLinks.map((f) => (
                                    <Link key={f.href} href={f.href} className="rounded-lg border border-emerald-500/30 px-4 py-2 text-emerald-300 hover:bg-emerald-500/10">
                                        {c.code(f.name)}
                                    </Link>
                                ))}
                            </div>
                        </section>
                    )}
                </article>
            </main>
            <Footer lang={l} />
        </div>
    );
}
