import BlogContent from '../../components/BlogContent';
import type { Locale } from '@/lib/i18n/config';
import type { Metadata } from 'next';

interface PageProps {
    params: Promise<{ lang: Locale }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { lang } = await params;
    const baseUrl = 'https://propfirms-hub.com';

    const titles: Record<string, string> = {
        en: 'Prop Trading Blog — Guides, Tips & Reviews | PropFirmHub',
        ro: 'Blog Prop Trading — Ghiduri, Sfaturi & Recenzii | PropFirmHub',
        es: 'Blog de Prop Trading — Guías, Consejos y Reseñas | PropFirmHub',
        it: 'Blog Prop Trading — Guide, Consigli e Recensioni | PropFirmHub',
    };

    const descriptions: Record<string, string> = {
        en: 'Read the latest prop trading guides, tips, and reviews. Learn how to pass prop firm challenges, compare payout speeds, understand taxes, and more.',
        ro: 'Citește cele mai noi ghiduri, sfaturi și recenzii despre prop trading. Învață cum să treci provocările prop firm, compară vitezele de plată și multe altele.',
        es: 'Lee las últimas guías, consejos y reseñas sobre prop trading. Aprende a pasar los desafíos de firmas prop, compara velocidades de pago y más.',
        it: 'Leggi le ultime guide, consigli e recensioni sul prop trading. Impara a superare le sfide delle prop firm, confronta le velocità di pagamento e altro.',
    };

    const currentPath = lang === 'en' ? '/en/blog' : `/${lang}/blog`;

    return {
        title: titles[lang] || titles.en,
        description: descriptions[lang] || descriptions.en,
        keywords: ['prop trading blog', 'prop firm guides', 'funded trading tips', 'prop firm reviews', 'trading articles'],
        alternates: {
            canonical: `${baseUrl}${currentPath}`,
            languages: {
                'en': `${baseUrl}/en/blog`,
                'ro': `${baseUrl}/ro/blog`,
                'es': `${baseUrl}/es/blog`,
                'it': `${baseUrl}/it/blog`,
                'x-default': `${baseUrl}/en/blog`,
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

export default async function BlogPage({ params }: PageProps) {
    const { lang } = await params;
    return <BlogContent lang={lang} />;
}
