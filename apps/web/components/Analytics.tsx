'use client';

import { useEffect } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { GoogleTagManager } from '@next/third-parties/google';
import { trackPageView } from '@/lib/analytics';

/**
 * Analytics Component
 *
 * Integrates Google Tag Manager and handles client-side page view tracking
 * for Next.js App Router navigation.
 */
export function Analytics() {
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID;

  // Only render in production or if GTM ID is explicitly set
  if (!gtmId || process.env.NODE_ENV !== 'production') {
    return null;
  }

  return <GoogleTagManager gtmId={gtmId} />;
}

/**
 * PageViewTracker Component
 *
 * Tracks page views on client-side navigation in Next.js App Router.
 */
export function PageViewTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (!process.env.NEXT_PUBLIC_GTM_ID) {
      return;
    }

    const url = searchParams.toString()
      ? `${pathname}?${searchParams.toString()}`
      : pathname;

    trackPageView(url);
  }, [pathname, searchParams]);

  return null;
}
