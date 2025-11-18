'use client';

import { useLocale, useTranslations } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/routing';
import { analytics } from '@/lib/analytics';

export default function LanguageSwitcher() {
  const t = useTranslations('LanguageSwitcher');
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const handleLanguageChange = (newLocale: string) => {
    // Track language switch
    if (locale !== newLocale) {
      analytics.trackLanguageSwitch(locale, newLocale, pathname);
    }

    router.replace(pathname, { locale: newLocale });
  };

  return (
    <div className="inline-flex rounded-lg border border-gray-300 dark:border-gray-600 p-0.5 gap-0.5 bg-white dark:bg-gray-800">
      <button
        onClick={() => handleLanguageChange('en')}
        className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
          locale === 'en'
            ? 'bg-blue-600 text-white shadow-sm'
            : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
        }`}
        aria-label={t('english')}
      >
        {t('english')}
      </button>
      <button
        onClick={() => handleLanguageChange('es')}
        className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
          locale === 'es'
            ? 'bg-blue-600 text-white shadow-sm'
            : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
        }`}
        aria-label={t('spanish')}
      >
        {t('spanish')}
      </button>
    </div>
  );
}
