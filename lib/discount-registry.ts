// Which discount-code pages exist in which language, their URLs and UI text.
import type { Locale } from '@/lib/i18n/config';
import { discountPagesRo, offerRo, type DiscountPageContent } from '@/lib/discount-pages';
import { discountPagesEn } from '@/lib/discount-pages-en';

export type DiscountLang = 'en' | 'ro';

const pages: Record<DiscountLang, DiscountPageContent[]> = {
    en: discountPagesEn,
    ro: discountPagesRo,
};

const segment: Record<DiscountLang, string> = {
    en: 'discount-code',
    ro: 'cod-reducere',
};

export function isDiscountLang(lang: string): lang is DiscountLang {
    return lang === 'en' || lang === 'ro';
}

export function discountSlugs(lang: DiscountLang): string[] {
    return pages[lang].map((p) => p.slug);
}

export function getDiscountContent(lang: Locale, slug: string): DiscountPageContent | undefined {
    if (!isDiscountLang(lang)) return undefined;
    return pages[lang].find((p) => p.slug === slug);
}

/** Site path of a discount page, or null if that language has none for the firm. */
export function discountPath(lang: Locale, slug: string): string | null {
    return getDiscountContent(lang, slug) ? `/${lang}/${segment[lang as DiscountLang]}/${slug}` : null;
}

export function localizeOffer(lang: DiscountLang, offer: string): string {
    return lang === 'ro' ? offerRo(offer) : offer;
}

export function monthYear(lang: DiscountLang): string {
    const s = new Date().toLocaleDateString(lang === 'ro' ? 'ro-RO' : 'en-US', { month: 'long', year: 'numeric', timeZone: 'Europe/Bucharest' });
    return s;
}

export const discountUi = {
    en: {
        home: 'Home',
        codes: 'Discount codes',
        titleWord: (name: string) => `${name} Discount Code`,
        metaTitle: (name: string, month: string, offer: string) => `${name} Discount Code ${month}: ${offer}`,
        metaDescription: (name: string, offer: string, code: string | null) =>
            `Working ${name} discount code: ${offer}${code ? ` with code ${code}` : ' (no code needed, applied automatically)'}. How to apply it step by step, prices per account and FAQ.`,
        noOffer: 'No active discount',
        noOfferDescription: (name: string, month: string) =>
            `Is there a ${name} discount code in ${month}? Not right now. We check the firm's website every day: current prices per account, how its promotions work and FAQ.`,
        copy: 'Click to copy',
        copied: 'Code copied',
        goTo: (name: string) => `Go to ${name}`,
        noCode: 'No code needed',
        noCodeText: 'The discount, when available, is applied automatically at checkout.',
        checked: 'Offers on ProFirmsHub are checked daily on the firm\'s website.',
        stepsTitle: (name: string) => `How to get the ${name} discount, step by step`,
        pricesTitle: (name: string) => `${name} prices by account size`,
        account: 'Account',
        price: 'Price',
        pricesNote: (name: string) => `Prices in US dollars. You see the final price at checkout on the ${name} website.`,
        pros: 'Pros',
        cons: 'Cons',
        faq: 'Frequently asked questions',
        ctaTitle: (offer: string, name: string) => `${offer} at ${name}`,
        ctaCode: 'Don\'t forget to enter the code',
        ctaCodeAfter: 'at checkout.',
        ctaNoCode: 'The discount is applied automatically when you go through the button below.',
        review: (name: string) => `Read the full ${name} review`,
        more: 'More discount codes',
        card: (name: string) => `${name} discount code`,
        disclaimer: 'ProFirmsHub earns a commission if you buy through the links on this page, at no extra cost to you. Prop trading accounts are simulated, and trading involves the risk of losing the fee you pay. Nothing on this page is investment advice.',
        ogLocale: 'en_US',
    },
    ro: {
        home: 'Acasă',
        codes: 'Coduri de reducere',
        titleWord: (name: string) => `Cod Reducere ${name}`,
        metaTitle: (name: string, month: string, offer: string) => `Cod Reducere ${name} ${month}: ${offer}`,
        metaDescription: (name: string, offer: string, code: string | null) =>
            `Cod de reducere ${name} verificat: ${offer} (${code ? `cod ${code}` : 'fără cod, reducere automată'}). Cum aplici reducerea pas cu pas, prețuri pe fiecare cont și întrebări frecvente.`,
        noOffer: 'Nicio reducere activă',
        noOfferDescription: (name: string, month: string) =>
            `Există un cod de reducere ${name} în ${month}? Momentan nu. Verificăm zilnic site-ul firmei: prețuri actuale pe fiecare cont, cum funcționează promoțiile și întrebări frecvente.`,
        copy: 'Apasă ca să copiezi',
        copied: 'Cod copiat',
        goTo: (name: string) => `Mergi la ${name}`,
        noCode: 'Nu ai nevoie de cod',
        noCodeText: 'Reducerea, când există, se aplică automat la checkout.',
        checked: 'Ofertele de pe ProFirmsHub sunt verificate zilnic pe site-ul firmei.',
        stepsTitle: (name: string) => `Cum aplici reducerea ${name}, pas cu pas`,
        pricesTitle: (name: string) => `Prețuri ${name} pe mărimea contului`,
        account: 'Cont',
        price: 'Preț',
        pricesNote: (name: string) => `Prețuri în dolari americani. Prețul final îl vezi la checkout, pe site-ul ${name}.`,
        pros: 'Avantaje',
        cons: 'Dezavantaje',
        faq: 'Întrebări frecvente',
        ctaTitle: (offer: string, name: string) => `${offer} la ${name}`,
        ctaCode: 'Nu uita să introduci codul',
        ctaCodeAfter: 'la checkout.',
        ctaNoCode: 'Reducerea se aplică automat când intri prin butonul de mai jos.',
        review: (name: string) => `Citește recenzia completă ${name}`,
        more: 'Alte coduri de reducere',
        card: (name: string) => `Cod reducere ${name}`,
        disclaimer: 'ProFirmsHub primește un comision dacă cumperi prin linkurile de pe această pagină, fără cost în plus pentru tine. Conturile de prop trading sunt simulate, iar tranzacționarea implică riscul de a pierde taxa plătită. Informațiile de pe această pagină nu sunt sfaturi de investiții.',
        ogLocale: 'ro_RO',
    },
} as const;
