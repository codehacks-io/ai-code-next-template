/**
 * Global type augmentation for Window interface
 */

import type { AnalyticsEvent } from '@/lib/analytics';

// Page view event type
interface PageViewEvent {
  event: 'page_view';
  page_path: string;
  page_title: string;
}

declare global {
  interface Window {
    dataLayer: Array<AnalyticsEvent | PageViewEvent>;
  }
}

export {};
