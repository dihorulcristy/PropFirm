import ContactClient from './ContactClient';
import type { Locale } from '@/lib/i18n/config';
import type { Metadata } from 'next';

interface PageProps {
    params: Promise<{ lang: Locale }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { lang } = await params;
    const baseUrl = 'https://propfirms-hub.com';
    const currentPath = `/${lang}/contact`;

    const titles: Record<string, string> = {
        en: 'Contact Us | PropFirmHub',
        ro: 'Contactați-ne | PropFirmHub',
        es: 'Contáctanos | PropFirmHub',
        it: 'Contattaci | PropFirmHub',
    };

    const descriptions: Record<string, string> = {
        en: 'Get in touch with PropFirmHub. Have a question, suggestion, or feedback? Send us a message or email us directly.',
        ro: 'Ia legătura cu PropFirmHub. Ai o întrebare, o sugestie sau un feedback? Trimite-ne un mesaj sau scrie-ne direct pe email.',
        es: 'Ponte en contacto con PropFirmHub. ¿Tienes alguna pregunta, sugerencia o comentario? Envíanos un mensaje o un correo electrónico.',
        it: 'Mettiti in contatto con PropFirmHub. Hai domande, suggerimenti o feedback? Inviaci un messaggio o inviaci un\'e-mail direttamente.',
    };

    return {
        title: titles[lang] || titles.en,
        description: descriptions[lang] || descriptions.en,
        keywords: ['contact propfirmhub', 'propfirmhub email', 'prop trading support', 'prop firm help'],
        alternates: {
            canonical: `${baseUrl}${currentPath}`,
            languages: {
                'en': `${baseUrl}/en/contact`,
                'ro': `${baseUrl}/ro/contact`,
                'es': `${baseUrl}/es/contact`,
                'it': `${baseUrl}/it/contact`,
                'x-default': `${baseUrl}/en/contact`,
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

export default async function ContactPage({ params }: PageProps) {
    const { lang } = await params;
    return <ContactClient lang={lang} />;
}
