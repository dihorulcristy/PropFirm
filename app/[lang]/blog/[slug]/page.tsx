import { notFound, redirect } from 'next/navigation';
import type { Locale } from '@/lib/i18n/config';

interface PageProps {
    params: Promise<{ lang: Locale; slug: string }>;
}

// Untranslated articles live only under /en/blog/<slug>.
// Other locales fall back to the English version; unknown English slugs 404 (no redirect loop).
export default async function LocalizedBlogArticle({ params }: PageProps) {
    const { lang, slug } = await params;
    if (lang === 'en') notFound();
    redirect(`/en/blog/${slug}`);
}
