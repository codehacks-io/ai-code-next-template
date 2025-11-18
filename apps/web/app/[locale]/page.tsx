import { getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import HomePage from '@/components/HomePage';

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'MetadataHomePage' });

  return {
    title: t('title'),
    description: t('description'),
    openGraph: {
      title: t('title'),
      description: t('description'),
      images: [
        {
          url: `/images/${locale}/og-image.png`,
          width: 1200,
          height: 630,
          alt: t('ogImageAlt'),
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: t('title'),
      description: t('description'),
      images: [`/images/${locale}/og-image.png`],
    },
  };
}

export default function Page() {
  return <HomePage />;
}
