export const DEFAULT_BRAND_NAME = 'NN Market Rwanda';
export const DEFAULT_STORE_IMAGE_PATH = '/assets/aistudio/WhatsApp_Image_2026-11-26_at_20.23.38_a6626e09.jpeg';

export function escapeXml(str: string): string {
  return (str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function escapeHtml(str: string): string {
  return (str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function escapeHtmlAttr(str: string): string {
  return (str || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function normalizeOriginUrl(rawUrl: string | undefined | null): string | null {
  const trimmed = (rawUrl || '').trim();
  if (!trimmed || trimmed === 'MY_APP_URL') return null;

  let candidate = trimmed;
  if (!/^https?:\/\//i.test(candidate)) {
    const isLocal = /^(localhost|127\.0\.0\.1)(:\d+)?(\/|$)/i.test(candidate);
    candidate = `${isLocal ? 'http' : 'https'}://${candidate}`;
  }

  try {
    const parsed = new URL(candidate);
    return parsed.origin;
  } catch {
    return null;
  }
}

function readHeaderValue(
  headers: Record<string, string | string[] | undefined> | undefined,
  key: string
): string | undefined {
  if (!headers) return undefined;
  const val = headers[key] ?? headers[key.toLowerCase()];
  if (Array.isArray(val)) return val[0];
  return val;
}

/**
 * Resolves the active canonical base URL across custom domains, Vercel deployments, and local dev.
 * Precedence:
 *   1. Explicit canonical URL env (`NEXT_PUBLIC_SITE_URL`, `VITE_SITE_URL`, `SITE_URL`, `APP_URL`)
 *   2. Active incoming HTTP request host/proto (`x-forwarded-host` / `host`)
 *   3. Vercel system envs (`VERCEL_PROJECT_PRODUCTION_URL`, `VERCEL_URL`)
 *   4. Fallback `http://localhost:3000`
 */
export function resolveSiteUrl(options?: {
  env?: Record<string, string | undefined>;
  headers?: Record<string, string | string[] | undefined>;
  protocol?: string;
  host?: string;
}): string {
  const env = options?.env ?? (typeof process !== 'undefined' ? process.env : {});

  const explicitEnvCandidates = [
    env.NEXT_PUBLIC_SITE_URL,
    env.VITE_SITE_URL,
    env.SITE_URL,
  ];
  for (const candidate of explicitEnvCandidates) {
    const normalized = normalizeOriginUrl(candidate);
    if (normalized) return normalized;
  }

  const forwardedHost = readHeaderValue(options?.headers, 'x-forwarded-host')?.split(',')[0]?.trim();
  const headerHost = readHeaderValue(options?.headers, 'host')?.split(',')[0]?.trim();
  const activeHost = forwardedHost || options?.host || headerHost;

  if (activeHost) {
    const forwardedProto = readHeaderValue(options?.headers, 'x-forwarded-proto')?.split(',')[0]?.trim();
    const isLocalHost = /^(localhost|127\.0\.0\.1)(:\d+)?$/i.test(activeHost);
    const proto = forwardedProto || options?.protocol || (isLocalHost ? 'http' : 'https');
    const normalized = normalizeOriginUrl(`${proto}://${activeHost}`);
    if (normalized) return normalized;
  }

  const runtimeEnvCandidates = [
    env.VERCEL_PROJECT_PRODUCTION_URL,
    env.VERCEL_URL,
    env.APP_URL,
  ];
  for (const candidate of runtimeEnvCandidates) {
    const normalized = normalizeOriginUrl(candidate);
    if (normalized) return normalized;
  }

  return 'http://localhost:3000';
}

export function toAbsoluteUrl(baseUrl: string, maybeRelativePath: string | undefined | null): string {
  const cleanBase = baseUrl.replace(/\/$/, '');
  const value = (maybeRelativePath || '').trim();
  if (!value) return `${cleanBase}${DEFAULT_STORE_IMAGE_PATH}`;
  if (/^https?:\/\//i.test(value)) return value;
  return `${cleanBase}${value.startsWith('/') ? value : `/${value}`}`;
}

export function buildWebSiteSchema(baseUrl: string): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: DEFAULT_BRAND_NAME,
    alternateName: ['N Market in Rwanda', 'N Market Rwanda', 'NN Market'],
    url: baseUrl,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${baseUrl}/products?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

export function buildOrganizationSchema(baseUrl: string): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: DEFAULT_BRAND_NAME,
    alternateName: ['N Market in Rwanda', 'N Market Rwanda', 'NN Market'],
    description:
      'Independent N-Nutrition product discovery, customer request support, and distributor joining guidance in Rwanda.',
    logo: toAbsoluteUrl(baseUrl, DEFAULT_STORE_IMAGE_PATH),
    areaServed: {
      '@type': 'Country',
      name: 'Rwanda',
    },
    url: baseUrl,
  };
}

export function buildStoreSchema(options: {
  baseUrl: string;
  url?: string;
  name?: string;
  description?: string;
  image?: string;
}): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': ['Store', 'LocalBusiness'],
    name: options.name || DEFAULT_BRAND_NAME,
    alternateName: ['N Market in Rwanda', 'N Market Rwanda', 'NN Market'],
    description:
      options.description ||
      'Shop N-Nutrition wellness supplements, herbal infusions, and personal care products in Kigali and across Rwanda with clear RWF pricing.',
    url: options.url || options.baseUrl,
    image: toAbsoluteUrl(options.baseUrl, options.image || DEFAULT_STORE_IMAGE_PATH),
    priceRange: '15,000 - 45,000 RWF',
    currenciesAccepted: 'RWF',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Kigali',
      addressCountry: 'RW',
    },
    areaServed: {
      '@type': 'Country',
      name: 'Rwanda',
    },
  };
}

export function buildProductSchema(options: {
  baseUrl: string;
  canonicalUrl: string;
  name: string;
  description: string;
  category: string;
  brand?: string;
  sku?: string;
  priceRwf?: number | null;
  currency?: string;
  availabilityStatus?: string;
  images: string[];
}): Record<string, unknown> {
  const absoluteImages = options.images
    .filter(Boolean)
    .map((img) => toAbsoluteUrl(options.baseUrl, img));

  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: options.name,
    description: options.description,
    category: options.category,
    brand: {
      '@type': 'Brand',
      name: options.brand || 'N-Nutrition & Market',
    },
    url: options.canonicalUrl,
  };

  if (options.sku) {
    schema.sku = options.sku;
  }

  if (absoluteImages.length > 0) {
    schema.image = absoluteImages.length === 1 ? absoluteImages[0] : absoluteImages;
  }

  if (options.priceRwf !== null && options.priceRwf !== undefined) {
    schema.offers = {
      '@type': 'Offer',
      price: String(options.priceRwf),
      priceCurrency: options.currency || 'RWF',
      availability:
        options.availabilityStatus === 'available'
          ? 'https://schema.org/InStock'
          : options.availabilityStatus === 'out_of_stock'
            ? 'https://schema.org/OutOfStock'
            : 'https://schema.org/PreOrder',
      url: options.canonicalUrl,
      seller: {
        '@type': 'Store',
        name: DEFAULT_BRAND_NAME,
        url: options.baseUrl,
      },
    };
  }

  return schema;
}
