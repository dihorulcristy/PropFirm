'use client';

import { useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Hero from '../components/Hero';
import ComparisonTable from '../components/ComparisonTable';
import FAQ from '../components/FAQ';
import DealOfTheWeek from '../components/DealOfTheWeek';
import BlogSection from '../components/BlogSection';
import PerpetualsSection from '../components/PerpetualsSection';
import TelegramAnnouncement from '../components/TelegramAnnouncement';
import Script from 'next/script';
import { useParams } from 'next/navigation';
import type { Locale } from '@/lib/i18n/config';

export default function Home() {
    const params = useParams();
    const lang = (params?.lang as Locale) || 'en';

    // Handle hash navigation when coming from other pages
    useEffect(() => {
        const hash = window.location.hash;
        if (hash) {
            // Remove the # and get the section id
            const sectionId = hash.substring(1);
            // Small delay to ensure DOM is ready
            setTimeout(() => {
                const element = document.getElementById(sectionId);
                if (element) {
                    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }, 100);
        }
    }, []);

    const structuredData = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "Organization",
                "@id": "https://profirmshub.com/#organization",
                "name": "ProFirmsHub",
                "url": "https://profirmshub.com",
                "logo": {
                    "@type": "ImageObject",
                    "url": "https://profirmshub.com/og-image.jpg",
                    "width": 1200,
                    "height": 630
                },
                "description": "Compare the best prop trading firms with exclusive discount codes. Find FTMO, FunderPro, TradingCult and more.",
                "foundingDate": "2025",
                "sameAs": []
            },
            {
                "@type": "WebSite",
                "@id": "https://profirmshub.com/#website",
                "name": "ProFirmsHub",
                "url": "https://profirmshub.com",
                "description": "Compare top prop trading firms of 2026. Find exclusive discounts, compare evaluation rules, and choose the perfect firm for your trading style.",
                "publisher": {
                    "@id": "https://profirmshub.com/#organization"
                },
                "potentialAction": {
                    "@type": "SearchAction",
                    "target": {
                        "@type": "EntryPoint",
                        "urlTemplate": "https://profirmshub.com/?search={search_term_string}"
                    },
                    "query-input": "required name=search_term_string"
                }
            },
            {
                "@type": "WebPage",
                "@id": "https://profirmshub.com/#webpage",
                "url": "https://profirmshub.com",
                "name": "ProFirmsHub - Compare Top Prop Trading Firms 2026",
                "description": "Compare the best prop trading firms of 2026. Find exclusive discount codes, compare evaluation rules, pricing, and payout speeds.",
                "isPartOf": {
                    "@id": "https://profirmshub.com/#website"
                },
                "about": {
                    "@id": "https://profirmshub.com/#organization"
                },
                "datePublished": "2025-11-25",
                "dateModified": "2026-02-18"
            },
            {
                "@type": "FAQPage",
                "mainEntity": [
                    {
                        "@type": "Question",
                        "name": "What is a prop trading firm?",
                        "acceptedAnswer": {
                            "@type": "Answer",
                            "text": "A prop trading firm (proprietary trading firm) provides traders with capital to trade financial markets. Traders keep a percentage of profits (typically 70-90%) while the firm provides the funding, risk management, and infrastructure."
                        }
                    },
                    {
                        "@type": "Question",
                        "name": "How do I get funded by a prop firm?",
                        "acceptedAnswer": {
                            "@type": "Answer",
                            "text": "To get funded, you must pass an evaluation challenge where you demonstrate consistent profitability while following specific rules (profit targets, drawdown limits, etc.). Once you pass, you receive a funded account to trade."
                        }
                    },
                    {
                        "@type": "Question",
                        "name": "Which prop firm is the best?",
                        "acceptedAnswer": {
                            "@type": "Answer",
                            "text": "The best prop firm depends on your trading style. FTMO is best for safety and reputation, FunderPro offers great discounts, and TradingCult allows HFT/scalping. Compare firms based on your needs."
                        }
                    }
                ]
            },
            {
                "@type": "BreadcrumbList",
                "itemListElement": [
                    {
                        "@type": "ListItem",
                        "position": 1,
                        "name": "Home",
                        "item": "https://profirmshub.com"
                    },
                    {
                        "@type": "ListItem",
                        "position": 2,
                        "name": "Compare Firms",
                        "item": "https://profirmshub.com/#comparison"
                    },
                    {
                        "@type": "ListItem",
                        "position": 3,
                        "name": "Blog",
                        "item": "https://profirmshub.com/#blog"
                    }
                ]
            }
        ]
    };

    return (
        <div className="min-h-screen flex flex-col bg-[#050505] text-slate-50">
            <Script
                id="structured-data"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
            />
            <Header lang={lang} />
            <TelegramAnnouncement lang={lang} />
            <main className="flex-1">
                <div id="hero">
                    <Hero lang={lang} />
                </div>
                <DealOfTheWeek lang={lang} />
                <div id="comparison">
                    <ComparisonTable lang={lang} />
                </div>
                <div id="perpetuals">
                    <PerpetualsSection lang={lang} />
                </div>
                <div id="faq">
                    <FAQ lang={lang} />
                </div>
                <div id="blog">
                    <BlogSection lang={lang} />
                </div>
            </main>
            <Footer lang={lang} />
        </div>
    );
}
