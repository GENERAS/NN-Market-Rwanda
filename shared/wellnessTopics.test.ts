import test from 'node:test';
import assert from 'node:assert/strict';
import { SEED_CATEGORIES, SEED_PRODUCTS } from './catalogSeed';
import {
  WELLNESS_TOPICS,
  getWellnessTopicBySlug,
  getWellnessTopicsForCategory,
  matchesProductHealthSearch,
} from './wellnessTopics';

test('WELLNESS_TOPICS covers all 6 active product categories with valid product slugs', () => {
  const categorySlugs = new Set(WELLNESS_TOPICS.map((t) => t.categorySlug));
  for (const cat of SEED_CATEGORIES) {
    assert.ok(categorySlugs.has(cat.slug), `Missing wellness topic for category ${cat.slug}`);
  }

  const publishedSlugs = new Set(
    SEED_PRODUCTS.filter((p) => p.is_published === 1 && p.is_archived === 0).map((p) => p.slug)
  );
  for (const topic of WELLNESS_TOPICS) {
    assert.ok(topic.productSlugs.length >= 1, `Topic ${topic.slug} should list products`);
    assert.ok(topic.faqs.length >= 1, `Topic ${topic.slug} should have FAQs`);
    for (const slug of topic.productSlugs) {
      assert.ok(publishedSlugs.has(slug), `Unknown product slug ${slug} in topic ${topic.slug}`);
    }
  }
});

test('getWellnessTopicBySlug and getWellnessTopicsForCategory resolve accurately', () => {
  const immune = getWellnessTopicBySlug('immune-mineral-essentials');
  assert.ok(immune);
  assert.equal(immune.categorySlug, 'immune-minerals');

  const womensTopics = getWellnessTopicsForCategory('womens-personal-care');
  assert.ok(womensTopics.length >= 2);
});

test('matchesProductHealthSearch finds products by disease, symptom, and Kinyarwanda health intent', () => {
  const matchNames = (query: string) =>
    SEED_PRODUCTS.filter(
      (p) => p.is_published === 1 && p.is_archived === 0 && matchesProductHealthSearch(p, query)
    ).map((p) => p.slug);

  assert.ok(matchNames('constipation').includes('colon-cleanse'));
  assert.ok(matchNames('hemorrhoid').includes('veine-integrity'));
  assert.ok(matchNames('fibroid').includes('fibroid-tablet-candy'));
  assert.ok(matchNames('uburumbuke').includes('indian-fertility-booster'));
  assert.ok(matchNames('umunuko').includes('sp6-probiotic-toothpaste'));
  assert.ok(matchNames('blood pressure').includes('omega-3-heart-health'));
  assert.ok(matchNames('inflammation').includes('nutri-vitamin-c-zinc'));
});
