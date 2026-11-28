import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildOrganizationSchema,
  buildProductSchema,
  buildStoreSchema,
  buildWebSiteSchema,
  normalizeOriginUrl,
  resolveSiteUrl,
  toAbsoluteUrl,
} from './seoHelpers';

test('resolveSiteUrl prioritizes explicit env, then request host, then VERCEL_URL, then localhost', () => {
  assert.equal(
    resolveSiteUrl({
      env: {
        NEXT_PUBLIC_SITE_URL: 'https://nnmarket.rw/',
        VERCEL_URL: 'n-market-platiform.vercel.app',
      },
      headers: { host: 'other.example.com' },
    }),
    'https://nnmarket.rw'
  );

  assert.equal(
    resolveSiteUrl({
      env: { APP_URL: 'MY_APP_URL', VERCEL_URL: 'n-market-platiform-abc.vercel.app' },
      headers: {
        'x-forwarded-proto': 'https',
        'x-forwarded-host': 'n-market-platiform.vercel.app',
      },
    }),
    'https://n-market-platiform.vercel.app'
  );

  assert.equal(
    resolveSiteUrl({
      env: { VERCEL_URL: 'n-market-platiform.vercel.app' },
    }),
    'https://n-market-platiform.vercel.app'
  );

  assert.equal(
    resolveSiteUrl({
      env: {
        VERCEL_PROJECT_PRODUCTION_URL: 'nnmarket.rw',
        VERCEL_URL: 'preview-123.vercel.app',
      },
    }),
    'https://nnmarket.rw'
  );

  assert.equal(resolveSiteUrl({ env: {} }), 'http://localhost:3000');
  assert.equal(normalizeOriginUrl('localhost:3000/foo'), 'http://localhost:3000');
});

test('toAbsoluteUrl handles relative and absolute URLs cleanly', () => {
  assert.equal(
    toAbsoluteUrl('https://nnmarket.rw/', '/assets/aistudio/photo.jpeg'),
    'https://nnmarket.rw/assets/aistudio/photo.jpeg'
  );
  assert.equal(
    toAbsoluteUrl('https://nnmarket.rw', 'https://cdn.example.com/p.jpg'),
    'https://cdn.example.com/p.jpg'
  );
});

test('JSON-LD schema builders output valid Organization, WebSite, Store/LocalBusiness, and Product schemas', () => {
  const baseUrl = 'https://n-market-platiform.vercel.app';
  const website = buildWebSiteSchema(baseUrl);
  assert.equal(website['@type'], 'WebSite');
  assert.equal(
    (website.potentialAction as Record<string, string>).target,
    `${baseUrl}/products?q={search_term_string}`
  );

  const org = buildOrganizationSchema(baseUrl);
  assert.equal(org['@type'], 'Organization');
  assert.equal(org.url, baseUrl);

  const store = buildStoreSchema({ baseUrl, url: `${baseUrl}/products` });
  assert.deepEqual(store['@type'], ['Store', 'LocalBusiness']);
  assert.equal(store.currenciesAccepted, 'RWF');
  assert.equal(store.url, `${baseUrl}/products`);

  const product = buildProductSchema({
    baseUrl,
    canonicalUrl: `${baseUrl}/products/nutri-vitamin-c-zinc`,
    name: 'Vitamin C + Zinc',
    description: 'Immune defense tablets',
    category: 'Immune & Mineral Essentials',
    sku: 'nutri-vitamin-c-zinc',
    priceRwf: 20000,
    currency: 'RWF',
    availabilityStatus: 'available',
    images: ['/assets/aistudio/WhatsApp_Image_2026-11-26_at_20.23.38_a6626e09.jpeg'],
  });
  assert.equal(product['@type'], 'Product');
  assert.equal((product.offers as Record<string, unknown>).price, '20000');
  assert.equal((product.offers as Record<string, unknown>).priceCurrency, 'RWF');
  assert.equal((product.offers as Record<string, unknown>).availability, 'https://schema.org/InStock');
  assert.equal(
    product.image,
    `${baseUrl}/assets/aistudio/WhatsApp_Image_2026-11-26_at_20.23.38_a6626e09.jpeg`
  );
});
