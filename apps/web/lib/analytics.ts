/**
 * Google Analytics & GTM Utilities
 *
 * This module provides type-safe analytics event tracking for GA4 through GTM.
 * All events are sent to the dataLayer for Google Tag Manager to process.
 */

// Type definitions for analytics events
export type AnalyticsEvent =
  | CTAClickEvent
  | NavigationClickEvent
  | LanguageSwitchEvent;

interface CTAClickEvent {
  event: 'cta_click';
  cta_name: string;
  cta_location: 'navigation' | 'hero' | 'section' | 'footer';
  page_path: string;
  language: string;
}

interface NavigationClickEvent {
  event: 'navigation_click';
  link_text: string;
  link_destination: string;
  language: string;
}

interface LanguageSwitchEvent {
  event: 'language_switch';
  from_language: string;
  to_language: string;
  page_path: string;
}

/**
 * Send an event to Google Tag Manager dataLayer
 */
export function trackEvent(event: AnalyticsEvent): void {
  if (typeof window === 'undefined') {
    return; // Skip during SSR
  }

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(event);

  if (process.env.NODE_ENV === 'development') {
    console.log('[Analytics]', event);
  }
}

/**
 * Track page views for client-side navigation
 */
export function trackPageView(url: string, title?: string): void {
  if (typeof window === 'undefined') {
    return;
  }

  window.dataLayer = window.dataLayer || [];

  window.dataLayer.push({
    event: 'page_view',
    page_path: url,
    page_title: title || document.title,
  });

  if (process.env.NODE_ENV === 'development') {
    console.log('[Analytics] Page view:', url);
  }
}

/**
 * Helper functions for common tracking scenarios
 */
export const analytics = {
  trackCTAClick(
    ctaName: string,
    location: CTAClickEvent['cta_location'],
    pagePath: string,
    language: string
  ) {
    trackEvent({
      event: 'cta_click',
      cta_name: ctaName,
      cta_location: location,
      page_path: pagePath,
      language,
    });
  },

  trackNavigationClick(
    linkText: string,
    linkDestination: string,
    language: string
  ) {
    trackEvent({
      event: 'navigation_click',
      link_text: linkText,
      link_destination: linkDestination,
      language,
    });
  },

  trackLanguageSwitch(
    fromLanguage: string,
    toLanguage: string,
    pagePath: string
  ) {
    trackEvent({
      event: 'language_switch',
      from_language: fromLanguage,
      to_language: toLanguage,
      page_path: pagePath,
    });
  },
};
