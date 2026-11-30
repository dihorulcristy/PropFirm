import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import type { Locale } from '@/lib/i18n/config';
import type { Metadata } from 'next';

interface PageProps {
    params: Promise<{ lang: Locale }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { lang } = await params;
    const baseUrl = 'https://propfirms-hub.com';
    const currentPath = `/${lang}/affiliate-disclosure`;

    const titles: Record<string, string> = {
        en: 'Affiliate Disclosure | PropFirmHub',
        ro: 'Divulgare Afiliere | PropFirmHub',
        es: 'Divulgación de Afiliados | PropFirmHub',
        it: 'Divulgazione Affiliazione | PropFirmHub',
    };

    const descriptions: Record<string, string> = {
        en: 'Read the affiliate marketing disclosure for PropFirmHub. Learn how we earn commissions on recommended services while maintaining unbiased reviews.',
        ro: 'Citește declarația de divulgare a afilierii pentru PropFirmHub. Află cum câștigăm comisioane pentru serviciile recomandate menținând în același timp recenzii imparțiale.',
        es: 'Lee la declaración de divulgación de afiliados de PropFirmHub. Conoce cómo ganamos comisiones por servicios recomendados manteniendo reseñas imparciales.',
        it: 'Leggi l\'informativa sull\'affiliazione di PropFirmHub. Scopri come guadagniamo commissioni sui servizi consigliati mantenendo recensioni imparziali.',
    };

    return {
        title: titles[lang] || titles.en,
        description: descriptions[lang] || descriptions.en,
        keywords: ['affiliate disclosure', 'advertising disclosure', 'propfirmhub commission', 'partner disclosure'],
        alternates: {
            canonical: `${baseUrl}${currentPath}`,
            languages: {
                'en': `${baseUrl}/en/affiliate-disclosure`,
                'ro': `${baseUrl}/ro/affiliate-disclosure`,
                'es': `${baseUrl}/es/affiliate-disclosure`,
                'it': `${baseUrl}/it/affiliate-disclosure`,
                'x-default': `${baseUrl}/en/affiliate-disclosure`,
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


const translations = {
    en: {
        title: "Affiliate Disclosure",
        lastUpdated: "Last updated:",
        sections: [
            {
                title: "Affiliate Relationships",
                content: "PropFirmHub participates in affiliate marketing programs. This means that we may receive a commission when you click on links to products or services and make a purchase."
            },
            {
                title: "How It Works",
                content: "When you click on an affiliate link and make a purchase, the company pays us a commission. This comes at no additional cost to you. The price you pay is the same whether you use our affiliate link or not."
            },
            {
                title: "Our Commitment to You",
                content: "We only recommend products and services that we believe will add value to our readers. Our affiliate relationships do not influence our editorial independence or the accuracy of our reviews."
            },
            {
                title: "Transparency",
                content: "We are committed to transparency. All affiliate links are clearly marked, and we disclose our affiliate relationships in accordance with FTC guidelines and applicable laws."
            },
            {
                title: "Current Affiliate Partners",
                content: "We currently have affiliate relationships with the following proprietary trading firms:"
            }
        ]
    },
    ro: {
        title: "Divulgare Afiliere",
        lastUpdated: "Ultima actualizare:",
        sections: [
            {
                title: "Relații de Afiliere",
                content: "PropFirmHub participă la programe de marketing afiliat. Aceasta înseamnă că putem primi un comision atunci când faceți clic pe link-uri către produse sau servicii și efectuați o achiziție."
            },
            {
                title: "Cum Funcționează",
                content: "Când faceți clic pe un link de afiliere și efectuați o achiziție, compania ne plătește un comision. Acest lucru nu implică niciun cost suplimentar pentru dumneavoastră. Prețul pe care îl plătiți este același, indiferent dacă utilizați link-ul nostru de afiliere sau nu."
            },
            {
                title: "Angajamentul Nostru față de Dumneavoastră",
                content: "Recomandăm doar produse și servicii despre care credem că vor adăuga valoare cititorilor noștri. Relațiile noastre de afiliere nu influențează independența noastră editorială sau acuratețea recenziilor noastre."
            },
            {
                title: "Transparență",
                content: "Ne angajăm să fim transparenți. Toate link-urile de afiliere sunt marcate clar și dezvăluim relațiile noastre de afiliere în conformitate cu liniile directoare FTC și legile aplicabile."
            },
            {
                title: "Parteneri Afiliați Curenți",
                content: "În prezent avem relații de afiliere cu următoarele firme de trading proprietar:"
            }
        ]
    },
    es: {
        title: "Divulgación de Afiliados",
        lastUpdated: "Última actualización:",
        sections: [
            {
                title: "Relaciones de Afiliados",
                content: "PropFirmHub participa en programas de marketing de afiliados. Esto significa que podemos recibir una comisión cuando haces clic en enlaces a productos o servicios y realizas una compra."
            },
            {
                title: "Cómo Funciona",
                content: "Cuando haces clic en un enlace de afiliado y realizas una compra, la compañía nos paga una comisión. Esto no tiene costo adicional para ti. El precio que pagas es el mismo, ya sea que uses nuestro enlace de afiliado o no."
            },
            {
                title: "Nuestro Compromiso contigo",
                content: "Solo recomendamos productos y servicios que creemos que agregarán valor a nuestros lectores. Nuestras relaciones de afiliados no influyen en nuestra independencia editorial ni en la precisión de nuestras reseñas."
            },
            {
                title: "Transparencia",
                content: "Estamos comprometidos con la transparencia. Todos los enlaces de afiliados están claramente marcados, y divulgamos nuestras relaciones de afiliados de acuerdo con las pautas de la FTC y las leyes aplicables."
            },
            {
                title: "Socios Afiliados Actuales",
                content: "Actualmente tenemos relaciones de afiliados con las siguientes firmas de trading propietario:"
            }
        ]
    },
    it: {
        title: "Divulgazione Affiliazione",
        lastUpdated: "Ultimo aggiornamento:",
        sections: [
            {
                title: "Relazioni di Affiliazione",
                content: "PropFirmHub partecipa a programmi di marketing di affiliazione. Ciò significa che potremmo ricevere una commissione quando fai clic su link a prodotti o servizi ed effettui un acquisto."
            },
            {
                title: "Come Funziona",
                content: "Quando fai clic su un link di affiliazione ed effettui un acquisto, l'azienda ci paga una commissione. Questo non comporta costi aggiuntivi per te. Il prezzo che paghi è lo stesso sia che utilizzi il nostro link di affiliazione o meno."
            },
            {
                title: "Il Nostro Impegno verso di Te",
                content: "Raccomandiamo solo prodotti e servizi che crediamo aggiungano valore ai nostri lettori. Le nostre relazioni di affiliazione non influenzano la nostra indipendenza editoriale o l'accuratezza delle nostre recensioni."
            },
            {
                title: "Trasparenza",
                content: "Ci impegniamo alla trasparenza. Tutti i link di affiliazione sono chiaramente contrassegnati e divulghiamo le nostre relazioni di affiliazione in conformità con le linee guida FTC e le leggi applicabili."
            },
            {
                title: "Partner Affiliati Attuali",
                content: "Attualmente abbiamo relazioni di affiliazione con le seguenti società di trading proprietario:"
            }
        ]
    }
};

export default async function AffiliateDisclosure({ params }: PageProps) {
    const { lang } = await params;
    const t = translations[lang] || translations.en;

    return (
        <div className="min-h-screen flex flex-col bg-[#050505] text-slate-50">
            <Header lang={lang} />
            <main className="flex-1 container mx-auto px-4 py-12 max-w-4xl">
                <h1 className="text-4xl font-bold text-white mb-8">{t.title}</h1>

                <div className="prose prose-invert max-w-none">
                    <p className="text-slate-300 mb-6">
                        {t.lastUpdated} {new Date().toLocaleDateString(lang === 'ro' ? 'ro-RO' : 'en-US')}
                    </p>

                    {t.sections.map((section, index) => (
                        <section key={index} className="mb-8">
                            <h2 className="text-2xl font-semibold text-white mb-4">{section.title}</h2>
                            <p className="text-slate-300 mb-4">{section.content}</p>
                            {index === 4 && (
                                <ul className="list-disc list-inside text-slate-300 space-y-2">
                                    <li>FTMO</li>
                                    <li>TradingCult</li>
                                    <li>FundingPips</li>
                                    <li>FunderPro</li>
                                    <li>The Concept Trading</li>
                                </ul>
                            )}
                        </section>
                    ))}
                </div>
            </main>
            <Footer lang={lang} />
        </div>
    );
}
