'use client';

import { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Menu, X, Sparkles } from 'lucide-react';
import { Button } from './Button';
import { capitalize, formatDate } from '@template/core';
import { analytics } from '@/lib/analytics';
import LanguageSwitcher from './LanguageSwitcher';

export default function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const locale = useLocale();
  const t = useTranslations('HomePage');
  const tGlobal = useTranslations('Global');

  // Demo of using core package utilities
  const currentDate = formatDate(new Date());
  const capitalizedSiteName = capitalize(tGlobal('siteName'));

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      {/* Simple navigation */}
      <nav className="border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-blue-600" />
              <span className="font-semibold text-gray-900 dark:text-white">
                {capitalizedSiteName}
              </span>
            </div>

            {/* Desktop menu */}
            <div className="hidden md:flex items-center gap-4">
              <LanguageSwitcher />
              <Button onClick={() => analytics.trackCTAClick('Get Started', 'navigation', '/', locale)}>
                {t('ctaPrimary')}
              </Button>
            </div>

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

          {/* Mobile menu */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 pt-4 border-t border-gray-200 dark:border-gray-800 space-y-3">
              <LanguageSwitcher />
              <Button
                onClick={() => analytics.trackCTAClick('Get Started', 'navigation', '/', locale)}
                className="w-full"
              >
                {t('ctaPrimary')}
              </Button>
            </div>
          )}
        </div>
      </nav>

      {/* Main content */}
      <div className="max-w-3xl mx-auto px-6 py-20">
        <div className="text-center space-y-8">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white">
            {t('title')}
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            {t('subtitle')}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button onClick={() => analytics.trackCTAClick('Get Started', 'hero', '/', locale)}>
              {t('ctaPrimary')}
            </Button>
            <Button onClick={() => analytics.trackCTAClick('Learn More', 'hero', '/', locale)}>
              {t('ctaSecondary')}
            </Button>
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-500">
            {currentDate}
          </p>
        </div>
      </div>
    </div>
  );
}
