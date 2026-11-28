import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildFallbackBootstrap,
  getFallbackProductDetail,
  queryFallbackProducts,
} from './publicCatalogClient';

test('fallback catalog contains 15 real products across 6 categories, real asset URLs, and zero private settings', () => {
  const boot = buildFallbackBootstrap();
  assert.equal(boot.categories.length, 6);
  assert.equal(boot.settings.agent_whatsapp, undefined);
  assert.equal(boot.settings.agent_phone, undefined);
  assert.equal(boot.settings.n_nutrition_referral_url, undefined);

  const page1 = queryFallbackProducts({ page: 1, limit: 24 });
  assert.equal(page1.total, 15);
  assert.equal(page1.items.length, 15);
  assert.equal(page1.totalPages, 1);
  assert.ok(page1.items.every((p) => typeof p.price_rwf === 'number' && p.price_rwf > 0));
  assert.ok(page1.items.every((p) => p.main_image.startsWith('/assets/aistudio/')));
  assert.ok(page1.items.every((p) => !p.main_image.includes('ElevenLabs')));
  const uniqueMainImages = new Set(page1.items.map((p) => p.main_image));
  assert.equal(uniqueMainImages.size, 15);
});

test('fallback catalog search and category filtering work accurately', () => {
  const womensResults = queryFallbackProducts({ category: 'womens-personal-care', limit: 24 });
  assert.equal(womensResults.total, 5);
  assert.ok(womensResults.items.every((p) => p.category_slug === 'womens-personal-care'));

  const searchResults = queryFallbackProducts({ q: 'chlorophyll' });
  assert.equal(searchResults.total, 1);
  assert.equal(searchResults.items[0].slug, 'nutri-liquid-chlorophyll');
});

test('fallback product detail returns matching product, multi-photo gallery, and related items', () => {
  const vitC = getFallbackProductDetail('nutri-vitamin-c-zinc');
  assert.ok(vitC);
  assert.equal(vitC.images.length, 3);
  assert.ok(vitC.images.every((img) => img.image_url.startsWith('/assets/aistudio/')));

  const detail = getFallbackProductDetail('golden-defense-tea');
  assert.ok(detail);
  assert.equal(detail.product.name_en, 'Golden Defense Tea (Turmeric + Ginger + Lemon)');
  assert.equal(detail.relatedProducts.length, 3);
  assert.equal(getFallbackProductDetail('internal-catalog-draft'), null);
});
