'use client';

import dynamic from 'next/dynamic';
import type { ComponentType } from 'react';

import type { BlogArtKey } from './art-keys';

export type ArtProps = { label: string };

/**
 * Yazinin `translationKey`'i → hero sahnesi. Sahneler dil bagimsizdir (kelime icermezler),
 * bu yuzden tr/en/ru ayni sahneyi paylasir. Her sahne `next/dynamic` ile ayri chunk:
 * bir yazi sayfasi yalnizca kendi sahnesini indirir. Sahnesi olmayan yazi eski duzende kalir.
 */
export const BLOG_ART: Record<BlogArtKey, ComponentType<ArtProps>> = {
  'accessible-web-design-forms': dynamic(() => import('./art/accessible-web-design-forms')),
  'agency-vs-freelancer': dynamic(() => import('./art/agency-vs-freelancer')),
  'ai-automation-roi': dynamic(() => import('./art/ai-automation-roi')),
  'ai-impact-on-web-design-and-coding': dynamic(() => import('./art/ai-impact-on-web-design-and-coding')),
  'android-developer-verification-2027': dynamic(() => import('./art/android-developer-verification-2027')),
  'b2b-landing-page-lead-generation': dynamic(() => import('./art/b2b-landing-page-lead-generation')),
  'bot-traffic-2026': dynamic(() => import('./art/bot-traffic-2026')),
  'e-archive-invoice-2027': dynamic(() => import('./art/e-archive-invoice-2027')),
  'ecommerce-cro': dynamic(() => import('./art/ecommerce-cro')),
  'erp-vs-excel': dynamic(() => import('./art/erp-vs-excel')),
  'fast-website': dynamic(() => import('./art/fast-website')),
  'google-ads-ai-max-migration': dynamic(() => import('./art/google-ads-ai-max-migration')),
  'google-ads-vs-seo': dynamic(() => import('./art/google-ads-vs-seo')),
  'kvkk-processor-breaches-2026': dynamic(() => import('./art/kvkk-processor-breaches-2026')),
  'meta-ads-2026-changes': dynamic(() => import('./art/meta-ads-2026-changes')),
  'multilingual-site': dynamic(() => import('./art/multilingual-site')),
  'nextjs-vs-wordpress': dynamic(() => import('./art/nextjs-vs-wordpress')),
  'project-process': dynamic(() => import('./art/project-process')),
  'pwa-vs-native-app': dynamic(() => import('./art/pwa-vs-native-app')),
  'search-behavior-2026': dynamic(() => import('./art/search-behavior-2026')),
  'seo-to-geo': dynamic(() => import('./art/seo-to-geo')),
  'shopify-vs-custom-ecommerce': dynamic(() => import('./art/shopify-vs-custom-ecommerce')),
  'site-builder-vs-professional-website': dynamic(() => import('./art/site-builder-vs-professional-website')),
  'turkiye-accessibility-circular': dynamic(() => import('./art/turkiye-accessibility-circular')),
  'turkiye-e-export-support-2027': dynamic(() => import('./art/turkiye-e-export-support-2027')),
  'turkiye-ecommerce-fines-2027': dynamic(() => import('./art/turkiye-ecommerce-fines-2027')),
  'turkiye-ecommerce-review-discount-rules': dynamic(() => import('./art/turkiye-ecommerce-review-discount-rules')),
  'website-cost': dynamic(() => import('./art/website-cost')),
  'website-maintenance': dynamic(() => import('./art/website-maintenance')),
  'website-redesign-seo-migration': dynamic(() => import('./art/website-redesign-seo-migration')),
  'whatsapp-business-api': dynamic(() => import('./art/whatsapp-business-api')),
  'whatsapp-service-message-pricing': dynamic(() => import('./art/whatsapp-service-message-pricing')),
};

/**
 * Yazi govdesinde `<BlogFigure name="…" />` ile kullanilan ikinci sema.
 * Yalnizca semasi anlam tasiyan konularda var — her yaziya zorlanmaz.
 */
export const BLOG_FIGURES: Record<string, ComponentType<ArtProps>> = {
  'accessible-web-design-forms': dynamic(() => import('./art/accessible-web-design-forms-figure')),
  'ai-automation-roi': dynamic(() => import('./art/ai-automation-roi-figure')),
  'android-developer-verification-2027': dynamic(() => import('./art/android-developer-verification-2027-figure')),
  'b2b-landing-page-lead-generation': dynamic(() => import('./art/b2b-landing-page-lead-generation-figure')),
  'bot-traffic-2026': dynamic(() => import('./art/bot-traffic-2026-figure')),
  'e-archive-invoice-2027': dynamic(() => import('./art/e-archive-invoice-2027-figure')),
  'ecommerce-cro': dynamic(() => import('./art/ecommerce-cro-figure')),
  'fast-website': dynamic(() => import('./art/fast-website-figure')),
  'google-ads-ai-max-migration': dynamic(() => import('./art/google-ads-ai-max-migration-figure')),
  'kvkk-processor-breaches-2026': dynamic(() => import('./art/kvkk-processor-breaches-2026-figure')),
  'meta-ads-2026-changes': dynamic(() => import('./art/meta-ads-2026-changes-figure')),
  'multilingual-site': dynamic(() => import('./art/multilingual-site-figure')),
  'nextjs-vs-wordpress': dynamic(() => import('./art/nextjs-vs-wordpress-figure')),
  'search-behavior-2026': dynamic(() => import('./art/search-behavior-2026-figure')),
  'turkiye-accessibility-circular': dynamic(() => import('./art/turkiye-accessibility-circular-figure')),
  'turkiye-e-export-support-2027': dynamic(() => import('./art/turkiye-e-export-support-2027-figure')),
  'turkiye-ecommerce-fines-2027': dynamic(() => import('./art/turkiye-ecommerce-fines-2027-figure')),
  'turkiye-ecommerce-review-discount-rules': dynamic(() => import('./art/turkiye-ecommerce-review-discount-rules-figure')),
  'website-redesign-seo-migration': dynamic(() => import('./art/website-redesign-seo-migration-figure')),
  'whatsapp-business-api': dynamic(() => import('./art/whatsapp-business-api-figure')),
  'whatsapp-service-message-pricing': dynamic(() => import('./art/whatsapp-service-message-pricing-figure')),
};
