import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import type { Locale } from '@/lib/i18n/config';
import DiscountCodeView, { discountMetadata, loadDiscountPage } from '../../../components/DiscountCodeView';
import { discountSlugs } from '@/lib/discount-registry';

// Romanian discount-code pages: /ro/cod-reducere/<slug>

// Rebuild once a day so the month in the title and the offers stay fresh.
export const revalidate = 86400;
export const dynamicParams = false;

interface PageProps {
    params: Promise<{ lang: Locale; slug: string }>;
}

export async function generateStaticParams() {
    return discountSlugs('ro').map((slug) => ({ lang: 'ro', slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { lang, slug } = await params;
    if (lang !== 'ro') return { title: 'Not Found' };
    return discountMetadata('ro', slug);
}

export default async function DiscountCodePageRo({ params }: PageProps) {
    const { lang, slug } = await params;
    if (lang !== 'ro' || !loadDiscountPage('ro', slug)) notFound();
    return <DiscountCodeView lang="ro" slug={slug} />;
}
