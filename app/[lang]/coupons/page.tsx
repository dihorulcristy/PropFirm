import LocalizedCouponsPage from '../../components/CouponsContent';
import { allPropFirms } from '@/lib/firms-data';
import { discountPath } from '@/lib/discount-registry';
import type { Locale } from '@/lib/i18n/config';
import type { Metadata } from 'next';

interface PageProps {
    params: Promise<{ lang: Locale }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { lang } = await params;
    const baseUrl = 'https://profirmshub.com';
    const currentPath = `/${lang}/coupons`;

    const titles: Record<string, string> = {
        en: 'Prop Firm Discount Codes & Coupons 2026 | ProFirmsHub',
        ro: 'Coduri de Reducere & Cupoane Prop Firm 2026 | ProFirmsHub',
        es: 'Códigos de Descuento & Cupones de Firmas Prop 2026 | ProFirmsHub',
        it: 'Codici Sconto & Coupon Prop Firm 2026 | ProFirmsHub',
    };

    const descriptions: Record<string, string> = {
        en: 'Get the latest active discount codes, coupons, and promo codes for top prop trading firms in 2026. Save on FTMO, FunderPro, TradingCult, and more.',
        ro: 'Obține cele mai recente coduri de reducere, cupoane și coduri promoționale active pentru firmele de top de prop trading în 2026. Economisește la FTMO, FunderPro, TradingCult și altele.',
        es: 'Obtén los últimos códigos de descuento, cupones y códigos promocionales activos para las principales firmas prop en 2026. Ahorra en FTMO, FunderPro, TradingCult y más.',
        it: 'Ottieni i codici sconto, i coupon e i codici promozionali attivi più recenti per le migliori prop trading firm nel 2026. Risparmia su FTMO, FunderPro, TradingCult e altro.',
    };

    return {
        title: titles[lang] || titles.en,
        description: descriptions[lang] || descriptions.en,
        keywords: ['prop firm discount codes', 'prop firm coupons 2026', 'ftmo coupon code', 'tradingcult discount code', 'funderpro coupon'],
        alternates: {
            canonical: `${baseUrl}${currentPath}`,
            languages: {
                'en': `${baseUrl}/en/coupons`,
                'ro': `${baseUrl}/ro/coupons`,
                'es': `${baseUrl}/es/coupons`,
                'it': `${baseUrl}/it/coupons`,
                'x-default': `${baseUrl}/en/coupons`,
            },
        },
        openGraph: {
            title: titles[lang] || titles.en,
            description: descriptions[lang] || descriptions.en,
            url: `${baseUrl}${currentPath}`,
            type: 'website',
        },
    };
}


export default async function CouponsPage({ params }: PageProps) {
    const { lang } = await params;
    const codePages: Record<string, string> = {};
    for (const f of allPropFirms) {
        const path = discountPath(lang, f.slug);
        if (path) codePages[f.slug] = path;
    }
    return <LocalizedCouponsPage lang={lang} codePages={codePages} />;
}
