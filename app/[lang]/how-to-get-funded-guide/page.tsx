import Script from 'next/script';
import HowToGetFundedGuideClient from './HowToGetFundedGuideClient';
import type { Locale } from '@/lib/i18n/config';
import type { Metadata } from 'next';

interface PageProps {
    params: Promise<{ lang: Locale }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { lang } = await params;
    const baseUrl = 'https://propfirms-hub.com';
    const currentPath = `/${lang}/how-to-get-funded-guide`;

    const titles: Record<string, string> = {
        en: 'How to Become a Funded Trader in 2026 | PropFirmHub',
        ro: 'Cum să Devii un Trader Finanțat în 2026 | PropFirmHub',
        es: 'Cómo Convertirse en un Trader Financiado en 2026 | PropFirmHub',
        it: 'Come diventare un trader finanziato nel 2026 | PropFirmHub',
    };

    const descriptions: Record<string, string> = {
        en: 'Complete Guide: Learn the exact steps to get a funded forex account and access funding for forex traders without risking your own capital.',
        ro: 'Ghid Complet: Învață pașii exacti pentru a obține un cont forex finanțat și accesează finanțare pentru traderi forex fără a-ți risca propriul capital.',
        es: 'Guía Completa: Aprende los pasos exactos para obtener una cuenta forex financiada y acceder a financiación para traders sin arriesgar tu propio capital.',
        it: 'Guida completa: scopri i passaggi esatti per ottenere un conto forex finanziato e accedere ai finanziamenti per i trader senza rischiare il tuo capitale.',
    };

    return {
        title: titles[lang] || titles.en,
        description: descriptions[lang] || descriptions.en,
        keywords: ['funded trader forex steps', 'get funded forex account', 'funding for forex traders', 'how to become funded trader', 'forex prop firm challenge'],
        alternates: {
            canonical: `${baseUrl}${currentPath}`,
            languages: {
                'en': `${baseUrl}/en/how-to-get-funded-guide`,
                'ro': `${baseUrl}/ro/how-to-get-funded-guide`,
                'es': `${baseUrl}/es/how-to-get-funded-guide`,
                'it': `${baseUrl}/it/how-to-get-funded-guide`,
                'x-default': `${baseUrl}/en/how-to-get-funded-guide`,
            },
        },
        openGraph: {
            title: titles[lang] || titles.en,
            description: descriptions[lang] || descriptions.en,
            url: `${baseUrl}${currentPath}`,
            type: 'article',
            publishedTime: '2026-01-01',
        },
    };
}

export default async function HowToGetFundedGuidePage({ params }: PageProps) {
    const { lang } = await params;

    const titles: Record<string, string> = {
        en: 'How to Become a Funded Trader in 2026',
        ro: 'Cum să Devii un Trader Finanțat în 2026',
        es: 'Cómo Convertirse en un Trader Financiado en 2026',
        it: 'Come diventare un trader finanziato nel 2026',
    };

    const descriptions: Record<string, string> = {
        en: 'Learn the exact steps to get a funded forex account and access funding for forex traders without risking your own capital. Start with up to $100,000 in trading capital.',
        ro: 'Învață pașii exacti pentru a obține un cont forex finanțat și accesează finanțare pentru traderi forex fără a risca propriul capital. Începe cu până la $100,000 capital de trading.',
        es: 'Aprende los pasos exactos para obtener una cuenta forex financiada y acceder a financiación para traders forex sin arriesgar tu propio capital. Comienza con hasta $100,000 en capital de trading.',
        it: 'Scopri i passaggi esatti per ottenere un conto forex finanziato e accedere ai finanziamenti per i trader senza rischiare il tuo capitale. Inizia con un capitale fino a $100.000.',
    };

    const faqs = {
        en: [
            { question: 'Do I actually receive real money?', answer: 'Yes! Once you pass the evaluation and become a funded trader, you receive real profit splits (typically 70-90%) that are paid directly to your bank account or crypto wallet. The firms make money from the evaluation fees and from keeping their share of your profits.' },
            { question: 'How much does it cost to start?', answer: 'Prices vary by firm and account size. For a $100,000 account, fees typically range from $450 to $600. Smaller accounts ($10k-$50k) can start as low as $49-$250. Many firms offer refunds when you pass the evaluation.' },
            { question: 'Can I trade Crypto or during News events?', answer: 'Trading rules vary by firm. Some allow crypto trading and news trading, while others have restrictions. Always check the specific rules of each firm before purchasing an evaluation. Our comparison table highlights which firms allow these trading styles.' },
            { question: 'What happens if I fail the evaluation?', answer: 'If you fail the evaluation, you can purchase a new challenge or sometimes get a discounted retry. The evaluation fee is the firm\'s revenue model. That\'s why choosing a firm with fair rules and good spreads is crucial for your success.' },
            { question: 'How long does it take to get funded?', answer: 'It depends on your trading style and the firm\'s rules. Some traders pass in 2-3 weeks with aggressive trading, while conservative traders may take 2-3 months. Firms with "instant funding" options can get you live immediately, but you still need to prove consistency.' }
        ],
        ro: [
            { question: 'Chiar primesc bani reali?', answer: 'Da! Odată ce treci evaluarea și devii trader finanțat, primești împărțiri reale de profit (tipic 70-90%) plătite direct în contul tău. Firmele fac bani din taxele de evaluare și din păstrarea unei părți din profiturile tale.' },
            { question: 'Cât costă să începi?', answer: 'Prețurile variază în funcție de firmă și mărimea contului. Pentru un cont de $100,000, taxele sunt tipic între $450 și $600. Conturile mai mici ($10k-$50k) pot începe de la $49-$250. Multe firme oferă rambursări când treci evaluarea.' },
            { question: 'Pot tranzacționa Crypto sau în timpul Știrilor?', answer: 'Regulile variază. Unele permit crypto și tranzacționarea știrilor, altele au restricții. Verifică întotdeauna regulile specifice înainte de a cumpăra. Tabelul nostru de comparație evidențiază ce firme permit aceste stiluri.' },
            { question: 'Ce se întâmplă dacă pic evaluarea?', answer: 'Dacă pici evaluarea, poți cumpăra o nouă provocare sau uneori primești o reîncercare cu reducere. Taxa de evaluare este modelul de venit al firmei. De aceea alegerea unei firme cu reguli corecte este crucială.' },
            { question: 'Cât durează să fii finanțat?', answer: 'Depinde de stilul tău și regulile firmei. Unii traderi trec în 2-3 săptămâni cu tranzacționare agresivă, în timp ce conservatorii pot dura 2-3 luni. Firmele cu "finanțare imediată" te pot pune live imediat, dar tot trebuie să dovedești consistență.' }
        ],
        es: [
            { question: '¿Realmente recibo dinero real?', answer: '¡Sí! Una vez que pasas la evaluación y te conviertes en un trader financiado, recibes divisiones de ganancias reales (típicamente 70-90%) pagadas directamente a tu cuenta bancaria o billetera cripto. Las firmas ganan dinero con las tarifas de evaluación y manteniendo su parte de tus ganancias.' },
            { question: '¿Cuánto cuesta empezar?', answer: 'Los precios varían según la firma y el tamaño de la cuenta. Para una cuenta de $100,000, las tarifas suelen oscilar entre $450 y $600. Las cuentas más pequeñas ($10k-$50k) pueden comenzar desde tan solo $49-$250. Muchas firmas ofrecen reembolsos cuando pasas la evaluación.' },
            { question: '¿Puedo operar con Cripto o durante noticias?', answer: 'Las reglas varían según la firma. Algunas permiten operar con criptomonedas y durante noticias, mientras que otras tienen restricciones. Siempre verifica las reglas específicas antes de comprar. Nuestra tabla de comparación destaca qué firmas permiten estos estilos de negociación.' },
            { question: '¿Qué pasa si fallo la evaluación?', answer: 'Si fallas la evaluación, puedes comprar un nuevo desafío o a veces obtener un reintento con descuento. La tarifa de evaluación es el modelo de ingresos de la firma. Por eso es crucial elegir una firma con reglas justas.' },
            { question: '¿Cuánto tiempo toma obtener financiación?', answer: 'Depende de tu estilo y las reglas de la firma. Algunos traders pasan en 2-3 semanas con trading agresivo, mientras que los conservadores pueden tardar 2-3 meses. Las firmas con opciones de "financiación instantánea" pueden ponerte en vivo inmediatamente, pero aún necesitas demostrar consistencia.' }
        ]
    };

    const currentFaqs = faqs[lang as keyof typeof faqs] || faqs.en;

    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": currentFaqs.map(faq => ({
            "@type": "Question",
            "name": faq.question,
            "acceptedAnswer": { "@type": "Answer", "text": faq.answer }
        }))
    };

    const articleSchema = {
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": titles[lang] || titles.en,
        "description": descriptions[lang] || descriptions.en,
        "author": { "@type": "Organization", "name": "PropFirmHub" },
        "publisher": {
            "@type": "Organization",
            "name": "PropFirmHub",
            "logo": {
                "@type": "ImageObject",
                "url": "https://propfirms-hub.com/logo.png"
            }
        },
        "datePublished": "2026-01-01",
        "dateModified": new Date().toISOString().split('T')[0]
    };

    return (
        <>
            <Script
                id="faq-schema"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />
            <Script
                id="article-schema"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
            />
            <HowToGetFundedGuideClient lang={lang} />
        </>
    );
}
