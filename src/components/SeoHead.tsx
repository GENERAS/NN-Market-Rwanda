import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import {
  DEFAULT_BRAND_NAME,
  DEFAULT_STORE_IMAGE_PATH,
  buildOrganizationSchema,
  buildStoreSchema,
  buildWebSiteSchema,
  resolveSiteUrl,
  toAbsoluteUrl,
} from '../../shared/seoHelpers';

interface SeoHeadProps {
  title: string;
  description: string;
  noIndex?: boolean;
  ogType?: 'website' | 'product';
  ogImage?: string;
  ogImageAlt?: string;
  structuredData?: Array<Record<string, unknown>>;
}

function setMetaTag(selector: string, attrName: 'name' | 'property', attrVal: string, content: string) {
  let el = document.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrVal);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function getClientSiteOrigin(): string {
  const clientEnv = (import.meta as unknown as { env?: Record<string, string | undefined> }).env || {};
  return resolveSiteUrl({
    env: {
      NEXT_PUBLIC_SITE_URL: clientEnv.NEXT_PUBLIC_SITE_URL,
      VITE_SITE_URL: clientEnv.VITE_SITE_URL,
    },
    host: typeof window !== 'undefined' ? window.location.host : undefined,
    protocol: typeof window !== 'undefined' ? window.location.protocol.replace(':', '') : undefined,
  });
}

export function SeoHead({
  title,
  description,
  noIndex = false,
  ogType = 'website',
  ogImage,
  ogImageAlt,
  structuredData = [],
}: SeoHeadProps) {
  const location = useLocation();
  const { bootstrap } = useApp();
  const googleVerification = (bootstrap?.settings?.google_site_verification || '').trim();
  const structuredJson = JSON.stringify(structuredData);

  useEffect(() => {
    document.title = title;
    const origin = getClientSiteOrigin();
    const cleanPath = location.pathname === '/' ? '' : location.pathname;
    const canonicalUrl = `${origin}${cleanPath}`;
    const resolvedOgImage = toAbsoluteUrl(origin, ogImage || DEFAULT_STORE_IMAGE_PATH);
    const resolvedOgAlt = ogImageAlt || `${title} — ${DEFAULT_BRAND_NAME}`;

    setMetaTag('meta[name="description"]', 'name', 'description', description);
    setMetaTag('meta[property="og:type"]', 'property', 'og:type', ogType);
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', title);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMetaTag('meta[property="og:image"]', 'property', 'og:image', resolvedOgImage);
    setMetaTag('meta[property="og:image:alt"]', 'property', 'og:image:alt', resolvedOgAlt);
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    setMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', resolvedOgImage);
    setMetaTag('meta[name="twitter:image:alt"]', 'name', 'twitter:image:alt', resolvedOgAlt);
    setMetaTag('meta[name="robots"]', 'name', 'robots', noIndex ? 'noindex, nofollow' : 'index, follow');

    if (googleVerification) {
      setMetaTag(
        'meta[name="google-site-verification"]',
        'name',
        'google-site-verification',
        googleVerification
      );
    }

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    const scriptId = 'nn-seo-jsonld';
    let scriptEl = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (noIndex) {
      if (scriptEl) scriptEl.remove();
      return;
    }

    const baseSchemas: Array<Record<string, unknown>> = [
      buildWebSiteSchema(origin),
      buildOrganizationSchema(origin),
      buildStoreSchema({
        baseUrl: origin,
        url: canonicalUrl,
        description,
        image: resolvedOgImage,
      }),
    ];

    const extraSchemas = JSON.parse(structuredJson) as Array<Record<string, unknown>>;
    const allSchemas = [...baseSchemas, ...extraSchemas];

    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = scriptId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify(allSchemas);
  }, [title, description, location.pathname, noIndex, ogType, ogImage, ogImageAlt, structuredJson]);

  return null;
}
