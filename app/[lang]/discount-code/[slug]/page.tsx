import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import type { Locale } from '@/lib/i18n/config';
import DiscountCodeView, { discountMetadata, loadDiscountPage } from '../../../components/DiscountCodeView';
import { discountSlugs } from '@/lib/discount-registry';

// English discount-code pages: /en/discount-code/<slug>

// Rebuild once a day so the month in the title and the offers stay fresh.
export const revalidate = 86400;
export const dynamicParams = false;

interface PageProps {
    params: Promise<{ lang: Locale; slug: string }>;
}

export async function generateStaticParams() {
    return discountSlugs('en').map((slug) => ({ lang: 'en', slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { lang, slug } = await params;
    if (lang !== 'en') return { title: 'Not Found' };
    return discountMetadata('en', slug);
}

export default async function DiscountCodePageEn({ params }: PageProps) {
    const { lang, slug } = await params;
    if (lang !== 'en' || !loadDiscountPage('en', slug)) notFound();
    return <DiscountCodeView lang="en" slug={slug} />;
}
