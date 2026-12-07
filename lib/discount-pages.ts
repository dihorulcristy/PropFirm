// Discount-code landing pages: shared types/helpers + the Romanian content
// (/ro/cod-reducere/<slug>). English content is in discount-pages-en.ts, and
// discount-registry.ts ties the languages together.
// Offers, codes and prices are NOT written here: they come from lib/firms-data.ts,
// so the daily offer update keeps these pages correct. Only evergreen text lives here.
import type { PropFirm } from '@/lib/firms-data';

export interface DiscountFaq {
    q: string;
    a: string;
}

export interface DiscountPageContent {
    slug: string;
    /** Paragraphs under the H1. */
    intro: (firm: PropFirm, offer: string) => string[];
    /** How to get the discount, step by step. */
    steps: (firm: PropFirm) => string[];
    faqs: (firm: PropFirm, offer: string) => DiscountFaq[];
}

export function hasCouponCode(firm: PropFirm): boolean {
    return !!firm.coupon && !/^no code/i.test(firm.coupon);
}

/** "Up to 30% OFF (Cyber Monday)" -> "Până la 30% reducere (Cyber Monday)" */
export function offerRo(offer: string): string {
    return offer
        .replace(/\bUp to\b/gi, 'Până la')
        .replace(/\bOFF\b/g, 'reducere')
        .replace(/\(Launch\)/g, '(lansare)')
        .replace(/\bBOGO\b/g, 'BOGO (1+1 gratis)');
}

export function cheapest(firm: PropFirm): { size: string; price: string } | null {
    const entries = Object.entries(firm.capitalPricing)
        .map(([size, p]) => ({ size: Number(size), price: p.price, value: parseFloat(p.price.replace(/[^0-9.]/g, '')) }))
        .filter((e) => !Number.isNaN(e.value))
        .sort((a, b) => a.value - b.value);
    if (!entries.length) return null;
    return { size: `$${entries[0].size.toLocaleString('en-US')}`, price: entries[0].price };
}

const commonFaqs = (firm: PropFirm): DiscountFaq[] => [
    {
        q: `Pot folosi codul și o altă promoție ${firm.name} în același timp?`,
        a: 'De obicei nu: firmele acceptă un singur cod la o comandă. Dacă pe site-ul firmei apare o promoție mai mare decât codul nostru, folosește promoția mai mare. Noi actualizăm zilnic oferta de pe această pagină.',
    },
    {
        q: 'Câștigă ProFirmsHub ceva dacă folosesc linkul sau codul?',
        a: `Da, primim un comision de afiliere de la ${firm.name}, fără niciun cost în plus pentru tine. Prețul pe care îl plătești este același sau mai mic decât fără link.`,
    },
];

export const discountPagesRo: DiscountPageContent[] = [
    {
        slug: 'ftmo',
        intro: (firm, offer) => [
            'FTMO nu folosește coduri de reducere clasice. La checkout nu există un câmp de cupon: reducerile FTMO apar doar în perioadele de promoție și se aplică automat în coș. Un site care îți promite un „cod secret FTMO” te induce în eroare.',
            `Oferta pe care o vedem acum: ${offer}. Intră pe FTMO prin butonul de pe această pagină: dacă promoția e activă, prețul redus apare direct la checkout, fără să introduci nimic.`,
            `FTMO este cea mai cunoscută firmă de prop trading din Europa, cu sediul în Cehia. Challenge-ul are două etape, împărțire de profit ${firm.profitSplit} și pierdere maximă de ${firm.maxDD}. Se tranzacționează pe ${firm.platforms.join(', ')}.`,
        ],
        steps: () => [
            'Apasă butonul „Mergi la FTMO” de pe această pagină.',
            'Alege FTMO Challenge și mărimea contului (de la $10.000 la $200.000).',
            'Verifică prețul din coș: dacă există o promoție activă, reducerea este deja aplicată.',
            'Completează datele și plătește cu metoda preferată.',
        ],
        faqs: (firm, offer) => {
            const low = cheapest(firm);
            return [
                {
                    q: 'Există un cod de reducere FTMO?',
                    a: 'Nu în sensul clasic. FTMO nu are câmp de cupon la checkout. Reducerile vin doar din promoțiile oficiale FTMO și se aplică automat. Pe această pagină îți spunem mereu dacă există o promoție activă.',
                },
                {
                    q: 'Când are FTMO reduceri?',
                    a: `Ocazional, la evenimente precum Black Friday, Cyber Monday sau sărbătorile de iarnă. Oferta pe care o vedem acum: ${offer}. Le anunțăm și pe canalul nostru de Telegram imediat ce apar.`,
                },
                {
                    q: 'Cât costă un cont FTMO?',
                    a: low
                        ? `Prețul depinde de mărimea contului. Cel mai mic cont, de ${low.size}, costă ${low.price}. Toate prețurile sunt în tabelul de mai sus, în dolari.`
                        : 'Prețul depinde de mărimea contului. Vezi tabelul de prețuri de mai sus.',
                },
                {
                    q: 'Pot tranzacționa la FTMO din România?',
                    a: 'Da, FTMO acceptă traderi din România. Challenge-ul se plătește online, iar metodele de retragere a profitului le vezi în contul tău FTMO.',
                },
                ...commonFaqs(firm),
            ];
        },
    },
    {
        slug: 'fundednext',
        intro: (firm, offer) => [
            `Codul nostru de reducere FundedNext este ${firm.coupon}. Îl introduci la checkout, în câmpul pentru cod de reducere, și primești ${offer}.`,
            `FundedNext este una dintre cele mai mari firme de prop trading din lume. Oferă challenge în două etape, împărțire de profit ${firm.profitSplit} și tranzacționare pe ${firm.platforms.join(', ')}.`,
            'Codul se aplică doar dacă îl scrii la plată. Dacă intri pe site fără cod, plătești prețul întreg.',
        ],
        steps: (firm) => [
            `Copiază codul ${firm.coupon} cu butonul de mai sus.`,
            'Apasă „Mergi la FundedNext” și alege tipul de challenge și mărimea contului.',
            `La checkout, lipește codul ${firm.coupon} în câmpul pentru cod de reducere și apasă „Apply”.`,
            'Verifică dacă prețul a scăzut înainte să plătești.',
        ],
        faqs: (firm) => [
            {
                q: `Ce fac dacă codul ${firm.coupon} nu funcționează?`,
                a: 'Verifică să nu ai spații înainte sau după cod și că l-ai scris exact, cu litere mari. Dacă tot nu merge, scrie-ne prin pagina de contact și verificăm în aceeași zi.',
            },
            {
                q: 'Pot tranzacționa la FundedNext din România?',
                a: 'Da, FundedNext acceptă traderi din România. Contul se deschide online, iar plata se face cu cardul sau în crypto.',
            },
            {
                q: 'Ce platforme de tranzacționare are FundedNext?',
                a: `În prezent: ${firm.platforms.join(', ')}. Platforma o alegi când cumperi challenge-ul.`,
            },
            ...commonFaqs(firm),
        ],
    },
    {
        slug: 'funded-futures-network',
        intro: (firm, offer) => [
            `Codul nostru de reducere Funded Futures Network (FFN) este ${firm.coupon}. Oferta pe care o vedem acum: ${offer}.`,
            `FFN este o firmă de prop trading pentru futures (indici, materii prime, valute pe bursa americană CME). Împărțirea de profit este ${firm.profitSplit}, iar drawdown-ul este de tip EOD (calculat la final de zi), mai ușor de respectat decât drawdown-ul care urmărește fiecare tranzacție.`,
            `Se tranzacționează pe ${firm.platforms.join(', ')}.`,
        ],
        steps: (firm) => [
            `Copiază codul ${firm.coupon} cu butonul de mai sus.`,
            'Apasă „Mergi la Funded Futures Network” și creează-ți contul.',
            'Alege tipul de evaluare și mărimea contului.',
            `La checkout, introdu codul ${firm.coupon} și verifică prețul redus înainte de plată.`,
        ],
        faqs: (firm, offer) => [
            ...(/BOGO/i.test(firm.offer)
                ? [{
                    q: 'Ce înseamnă BOGO la Funded Futures Network?',
                    a: `„Buy One Get One”: cumperi un cont de evaluare și primești încă unul gratuit, în condițiile promoției FFN. Oferta actuală: ${offer}.`,
                }]
                : []),
            {
                q: 'Ce este drawdown-ul EOD?',
                a: 'Drawdown-ul EOD (End of Day) se calculează o singură dată pe zi, la închiderea sesiunii. Pierderile temporare din timpul zilei nu îți închid contul dacă la final de zi ești în limită. Pentru mulți traderi e mai ușor de respectat decât drawdown-ul intraday.',
            },
            {
                q: 'Pot tranzacționa futures la FFN din România?',
                a: 'Da, FFN acceptă traderi internaționali, inclusiv din România. Tranzacționezi contracte futures din SUA (de exemplu ES, NQ, CL, GC) pe platformele firmei.',
            },
            {
                q: 'Care sunt regulile la care trebuie să fiu atent?',
                a: (firm.cons.ro || firm.cons.en).join('. ') + '.',
            },
            ...commonFaqs(firm),
        ],
    },
];
