import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

// Isolate DB in a temp file for API integration test
const tmpDbPath = path.join(os.tmpdir(), `nn_market_test_${Date.now()}.db`);
process.env.NN_DB_PATH = tmpDbPath;

import { createApp } from './app';

let server: http.Server;
let baseUrl = '';

async function requestJson(urlPath: string, options: RequestInit = {}) {
  const res = await fetch(`${baseUrl}${urlPath}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
  });
  const text = await res.text();
  let json: Record<string, unknown> = {};
  try {
    json = JSON.parse(text);
  } catch {
    // non-json response
  }
  return { status: res.status, text, json };
}

test('API end-to-end security, contact gating, product visibility, and admin workflow', async (t) => {
  const app = createApp();
  await new Promise<void>((resolve) => {
    server = app.listen(0, '127.0.0.1', () => {
      const addr = server.address() as { port: number };
      baseUrl = `http://127.0.0.1:${addr.port}`;
      resolve();
    });
  });

  t.after(async () => {
    await new Promise<void>((resolve) => server.close(() => resolve()));
    try {
      fs.unlinkSync(tmpDbPath);
    } catch {
      // ignore
    }
  });

  // 1. Public bootstrap never exposes private contact settings
  const boot = await requestJson('/api/public/bootstrap');
  assert.equal(boot.status, 200);
  const settings = boot.json.settings as Record<string, string>;
  assert.equal(settings.agent_whatsapp, undefined);
  assert.equal(settings.agent_phone, undefined);
  assert.equal(settings.business_email, undefined);
  assert.equal(settings.n_nutrition_referral_url, undefined);
  assert.equal(boot.text.includes('794144738'), false);

  // 2. Unpublished products remain hidden from public catalog & detail endpoints, while all 15 real published products load
  const catalog = await requestJson('/api/public/products?limit=24');
  assert.equal(catalog.status, 200);
  const items = catalog.json.items as Array<{ slug: string }>;
  assert.equal(catalog.json.total, 15);
  assert.equal(items.length, 15);
  assert.equal(items.some((p) => p.slug === 'internal-catalog-draft'), false);
  const hiddenDetail = await requestJson('/api/public/products/internal-catalog-draft');
  assert.equal(hiddenDetail.status, 404);

  // Seeded multi-image detail returns 3 high-resolution photos for Vitamin C + Zinc
  const vitCDetail = await requestJson('/api/public/products/nutri-vitamin-c-zinc');
  assert.equal(vitCDetail.status, 200);
  assert.equal((vitCDetail.json.images as unknown[]).length, 3);

  // 3. Unauthorized admin request is blocked
  const unauthAdmin = await requestJson('/api/admin/overview');
  assert.equal(unauthAdmin.status, 401);

  // 3b. Default seeded admin WhatsApp (+250794144738) unlocks ONLY after valid product request
  const seededReq = await requestJson('/api/public/product-requests', {
    method: 'POST',
    body: JSON.stringify({
      name: 'Claude Habimana',
      phone: '078 111 2233',
      productId: 'prod-vitamin-c-zinc',
      consentProcessing: true,
      sourcePage: '/products/nutri-vitamin-c-zinc',
    }),
  });
  assert.equal(seededReq.status, 201);
  assert.ok(String(seededReq.json.whatsappUrl).startsWith('https://wa.me/250794144738?text='));

  // 4. Configured admin login with email (generaskagiraneza@gmail.com) and phone (0794144738) using password 123456
  const emailLogin = await requestJson('/api/admin/auth/login', {
    method: 'POST',
    body: JSON.stringify({
      identifier: 'generaskagiraneza@gmail.com',
      password: '123456',
    }),
  });
  assert.equal(emailLogin.status, 200);
  const adminToken = String(emailLogin.json.token);

  const phoneLogin = await requestJson('/api/admin/auth/login', {
    method: 'POST',
    body: JSON.stringify({
      identifier: '0794144738',
      password: '123456',
    }),
  });
  assert.equal(phoneLogin.status, 200);
  assert.ok(phoneLogin.json.token);

  // 4b. Pre-live unlocked entry works when LOCK_ADMIN !== 'true', and blocks when LOCK_ADMIN === 'true'
  const preliveRes = await requestJson('/api/admin/auth/prelive-enter', {
    method: 'POST',
  });
  assert.equal(preliveRes.status, 200);
  assert.ok(preliveRes.json.token);

  process.env.LOCK_ADMIN = 'true';
  const preliveBlocked = await requestJson('/api/admin/auth/prelive-enter', {
    method: 'POST',
  });
  assert.equal(preliveBlocked.status, 403);
  delete process.env.LOCK_ADMIN;

  // 4c. Admin can update credentials anytime
  const updateCreds = await requestJson('/api/admin/auth/credentials', {
    method: 'PUT',
    headers: { Authorization: `Bearer ${adminToken}` },
    body: JSON.stringify({
      fullName: 'Agent Kigali',
      email: 'generaskagiraneza@gmail.com',
      phone: '0794144738',
      newPassword: 'UpdatedPass2026',
    }),
  });
  assert.equal(updateCreds.status, 200);

  const loginUpdated = await requestJson('/api/admin/auth/login', {
    method: 'POST',
    body: JSON.stringify({
      identifier: '0794144738',
      password: 'UpdatedPass2026',
    }),
  });
  assert.equal(loginUpdated.status, 200);

  const saveSettings = await requestJson('/api/admin/settings', {
    method: 'PUT',
    headers: { Authorization: `Bearer ${adminToken}` },
    body: JSON.stringify({
      settings: {
        agent_whatsapp: '078 812 3456',
        agent_phone: '+250 788 123 456',
        n_nutrition_referral_url: 'https://portal.example.org/join/rw-agent',
      },
    }),
  });
  assert.equal(saveSettings.status, 200);

  // Verify public bootstrap STILL hides private contact & referral URL even after configured!
  const bootAfter = await requestJson('/api/public/bootstrap');
  const settingsAfter = bootAfter.json.settings as Record<string, string>;
  assert.equal(settingsAfter.agent_whatsapp, undefined);
  assert.equal(settingsAfter.agent_phone, undefined);
  assert.equal(settingsAfter.n_nutrition_referral_url, undefined);

  // 5. Failed product request NEVER reveals contact details
  const badReq = await requestJson('/api/public/product-requests', {
    method: 'POST',
    body: JSON.stringify({
      name: 'Jean',
      phone: '12345',
      consentProcessing: true,
    }),
  });
  assert.equal(badReq.status, 400);
  assert.equal(badReq.json.whatsappUrl, undefined);
  assert.equal(badReq.json.contactAuthorized, undefined);

  // 5b. Invalid optional email is rejected cleanly
  const badEmailReq = await requestJson('/api/public/product-requests', {
    method: 'POST',
    body: JSON.stringify({
      name: 'Jean',
      phone: '078 965 4321',
      email: 'not-an-email',
      consentProcessing: true,
    }),
  });
  assert.equal(badEmailReq.status, 400);
  assert.equal(badEmailReq.json.field, 'email');

  // 6. Valid product request with optional email saves to DB and reveals updated WhatsApp URL
  const goodReq = await requestJson('/api/public/product-requests', {
    method: 'POST',
    body: JSON.stringify({
      name: 'Marie Claire',
      phone: '078 965 4321',
      email: 'Marie.Claire@Example.RW',
      productId: 'prod-vitamin-c-zinc',
      consentProcessing: true,
      sourcePage: '/products/nutri-vitamin-c-zinc',
    }),
  });
  assert.equal(goodReq.status, 201);
  assert.equal(goodReq.json.contactAuthorized, true);
  assert.match(String(goodReq.json.referenceCode), /^NNR-/);
  assert.ok(String(goodReq.json.whatsappUrl).startsWith('https://wa.me/250788123456?text='));

  // 7. Valid joining application with optional email saves to DB and returns configured referral URL
  const goodJoin = await requestJson('/api/public/joining-applications', {
    method: 'POST',
    body: JSON.stringify({
      fullName: 'Eric Ndayisaba',
      phone: '+250722334455',
      email: 'eric.ndayisaba@example.com',
      consentProcessing: true,
      sourcePage: '/join',
    }),
  });
  assert.equal(goodJoin.status, 201);
  assert.match(String(goodJoin.json.referenceCode), /^NNJ-/);
  assert.equal(goodJoin.json.referralUrl, 'https://portal.example.org/join/rw-agent');

  // Verify public bootstrap STILL leaks zero customer emails
  const bootFinalCheck = await requestJson('/api/public/bootstrap');
  assert.equal(bootFinalCheck.text.includes('marie.claire@example.rw'), false);
  assert.equal(bootFinalCheck.text.includes('eric.ndayisaba@example.com'), false);

  // 8. Admin overview shows real database-driven counts
  const overview = await requestJson('/api/admin/overview', {
    headers: { Authorization: `Bearer ${adminToken}` },
  });
  assert.equal(overview.status, 200);
  const stats = overview.json.stats as Record<string, number>;
  assert.equal(stats.totalRequests, 2);
  assert.equal(stats.newRequests, 2);
  assert.equal(stats.totalApplications, 1);
  assert.equal(stats.newApplications, 1);

  // 9. Sitemap excludes unpublished draft and includes published products
  const sitemapRes = await fetch(`${baseUrl}/sitemap.xml`);
  const sitemapXml = await sitemapRes.text();
  assert.equal(sitemapRes.status, 200);
  assert.ok(sitemapXml.includes('/products/nutri-vitamin-c-zinc'));
  assert.equal(sitemapXml.includes('/products/internal-catalog-draft'), false);

  // 10. Anonymous analytics view tracking + referral click + status completion -> real funnel metrics
  await requestJson('/api/public/analytics/view', {
    method: 'POST',
    body: JSON.stringify({ eventType: 'page_view', path: '/' }),
  });
  await requestJson('/api/public/analytics/view', {
    method: 'POST',
    body: JSON.stringify({
      eventType: 'product_view',
      path: '/products/nutri-vitamin-c-zinc',
      productSlug: 'nutri-vitamin-c-zinc',
    }),
  });

  // Repeat request from same customer phone triggers repeat customer detection
  const repeatReq = await requestJson('/api/public/product-requests', {
    method: 'POST',
    body: JSON.stringify({
      name: 'Marie Claire',
      phone: '078 965 4321',
      productId: 'prod-golden-defense-tea',
      consentProcessing: true,
      sourcePage: '/products/golden-defense-tea',
    }),
  });
  assert.equal(repeatReq.status, 201);

  const reqList = await requestJson('/api/admin/requests', {
    headers: { Authorization: `Bearer ${adminToken}` },
  });
  const reqItems = reqList.json.items as Array<{ id: string }>;
  assert.equal(reqItems.length, 3);

  const markCompleted = await requestJson(`/api/admin/requests/${reqItems[0].id}`, {
    method: 'PATCH',
    headers: { Authorization: `Bearer ${adminToken}` },
    body: JSON.stringify({ status: 'Completed', internal_notes: 'Confirmed delivery in Kigali' }),
  });
  assert.equal(markCompleted.status, 200);

  // Track referral click and mark joining application Completed
  const refClick = await requestJson(`/api/public/joining-applications/${goodJoin.json.referenceCode}/referral-click`, {
    method: 'POST',
  });
  assert.equal(refClick.status, 200);

  const appList = await requestJson('/api/admin/applications', {
    headers: { Authorization: `Bearer ${adminToken}` },
  });
  const appItems = appList.json.items as Array<{ id: string; referral_clicked: number }>;
  assert.equal(appItems[0].referral_clicked, 1);

  const overviewAfter = await requestJson('/api/admin/overview', {
    headers: { Authorization: `Bearer ${adminToken}` },
  });
  const statsAfter = overviewAfter.json.stats as Record<string, number>;
  assert.equal(statsAfter.totalSiteViews, 2);
  assert.equal(statsAfter.productViews, 1);
  assert.equal(statsAfter.referralClickCount, 1);
  assert.equal(statsAfter.referralClickRate, 100);
  assert.equal(statsAfter.completedRequests, 1);
  assert.equal(statsAfter.repeatCustomerCount, 1);
  assert.equal(statsAfter.emailsCollectedCount, 2);
  assert.ok(Array.isArray(overviewAfter.json.topRequestedProducts));

  // 11. Customer search (by name and by email) & privacy deletion workflow
  const custSearch = await requestJson('/api/admin/customers?q=Marie', {
    headers: { Authorization: `Bearer ${adminToken}` },
  });
  const custItems = custSearch.json.items as Array<{ latest_email: string }>;
  assert.equal(custItems.length, 1);
  assert.equal(custItems[0].latest_email, 'marie.claire@example.rw');

  const emailSearch = await requestJson('/api/admin/customers?q=eric.ndayisaba@example.com', {
    headers: { Authorization: `Bearer ${adminToken}` },
  });
  assert.equal((emailSearch.json.items as unknown[]).length, 1);

  const delCust = await requestJson(`/api/admin/customers/${encodeURIComponent('+250789654321')}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${adminToken}` },
  });
  assert.equal(delCust.status, 200);
  assert.equal(delCust.json.deletedRequests, 2);

  // Confirm deleted customer no longer appears in directory
  const custAfter = await requestJson('/api/admin/customers?q=Marie', {
    headers: { Authorization: `Bearer ${adminToken}` },
  });
  assert.equal((custAfter.json.items as unknown[]).length, 0);

  // 12. Multi-image upload (/api/admin/uploads) + multi-image product creation & retrieval
  const form = new FormData();
  const tinyPng = Buffer.from(
    'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=',
    'base64'
  );
  form.append('images', new Blob([tinyPng], { type: 'image/png' }), 'photo1.png');
  form.append('images', new Blob([tinyPng], { type: 'image/png' }), 'photo2.png');

  const multiUploadRes = await fetch(`${baseUrl}/api/admin/uploads`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${adminToken}` },
    body: form,
  });
  const multiUploadJson = (await multiUploadRes.json()) as { urls: string[] };
  assert.equal(multiUploadRes.status, 201);
  assert.equal(multiUploadJson.urls.length, 2);

  const createMultiProd = await requestJson('/api/admin/products', {
    method: 'POST',
    headers: { Authorization: `Bearer ${adminToken}` },
    body: JSON.stringify({
      category_id: 'cat-nutrition',
      name_en: 'Multi Photo Herbal Complex',
      name_rw: 'Multi Photo Herbal Complex RW',
      short_description_en: 'Test multi-image product',
      main_image: multiUploadJson.urls[0],
      gallery_images: multiUploadJson.urls,
      price_rwf: 18500,
      is_published: true,
    }),
  });
  assert.equal(createMultiProd.status, 201);
  const createdProd = createMultiProd.json.product as { id: string; slug: string; gallery_images: string[] };
  assert.equal(createdProd.gallery_images.length, 2);

  const publicMultiDetail = await requestJson(`/api/public/products/${createdProd.slug}`);
  assert.equal(publicMultiDetail.status, 200);
  const detailImages = publicMultiDetail.json.images as Array<{ image_url: string }>;
  assert.equal(detailImages.length, 2);
  assert.equal(detailImages[0].image_url, multiUploadJson.urls[0]);
  assert.equal(detailImages[1].image_url, multiUploadJson.urls[1]);

  // Clean up test uploaded files
  for (const relUrl of multiUploadJson.urls) {
    const filename = path.basename(relUrl);
    for (const dir of [path.resolve(process.cwd(), 'public', 'uploads'), path.join(os.tmpdir(), 'uploads')]) {
      try {
        fs.unlinkSync(path.join(dir, filename));
      } catch {
        // ignore missing
      }
    }
  }
});

test('Technical SEO: robots.txt, sitemap.xml, canonical URLs, social meta, JSON-LD, and crawlable HTML', async (t) => {
  const seoApp = createApp({ serveSeoHtml: true });
  let seoServer: http.Server;
  let seoBaseUrl = '';

  await new Promise<void>((resolve) => {
    seoServer = seoApp.listen(0, '127.0.0.1', () => {
      const addr = seoServer.address() as { port: number };
      seoBaseUrl = `http://127.0.0.1:${addr.port}`;
      resolve();
    });
  });

  t.after(async () => {
    await new Promise<void>((resolve) => seoServer.close(() => resolve()));
  });

  // 1. robots.txt allows storefronts and disallows admin/API routes with dynamic Sitemap URL
  const robotsRes = await fetch(`${seoBaseUrl}/robots.txt`, {
    headers: { 'x-forwarded-host': 'shop.nnmarket.rw', 'x-forwarded-proto': 'https' },
  });
  assert.equal(robotsRes.status, 200);
  const robotsText = await robotsRes.text();
  assert.ok(robotsText.includes('Allow: /products'));
  assert.ok(robotsText.includes('Disallow: /admin'));
  assert.ok(robotsText.includes('Disallow: /api/'));
  assert.ok(robotsText.includes('Sitemap: https://shop.nnmarket.rw/sitemap.xml'));

  // 2. sitemap.xml uses active host/domain and lists core routes, categories, and published products
  const sitemapRes = await fetch(`${seoBaseUrl}/sitemap.xml`, {
    headers: { 'x-forwarded-host': 'shop.nnmarket.rw', 'x-forwarded-proto': 'https' },
  });
  assert.equal(sitemapRes.status, 200);
  const sitemapXml = await sitemapRes.text();
  assert.ok(sitemapXml.includes('<loc>https://shop.nnmarket.rw/</loc>'));
  assert.ok(sitemapXml.includes('<loc>https://shop.nnmarket.rw/products</loc>'));
  assert.ok(sitemapXml.includes('<loc>https://shop.nnmarket.rw/categories/womens-personal-care</loc>'));
  assert.ok(sitemapXml.includes('<loc>https://shop.nnmarket.rw/products/nutri-vitamin-c-zinc</loc>'));
  assert.equal(sitemapXml.includes('/products/internal-catalog-draft'), false);

  // 3. Homepage SSR HTML includes canonical, og:image, twitter:image, WebSite+Organization+Store JSON-LD, and crawlable H1 + product prices
  const homeRes = await fetch(`${seoBaseUrl}/`, {
    headers: { 'x-forwarded-host': 'shop.nnmarket.rw', 'x-forwarded-proto': 'https' },
  });
  assert.equal(homeRes.status, 200);
  const homeHtml = await homeRes.text();
  assert.ok(homeHtml.includes('<link rel="canonical" href="https://shop.nnmarket.rw" />'));
  assert.ok(homeHtml.includes('property="og:image" content="https://shop.nnmarket.rw/'));
  assert.ok(homeHtml.includes('name="twitter:image" content="https://shop.nnmarket.rw/'));
  assert.ok(homeHtml.includes('"@type":"WebSite"'));
  assert.ok(homeHtml.includes('"@type":"SearchAction"'));
  assert.ok(homeHtml.includes('"@type":"Organization"'));
  assert.ok(homeHtml.includes('"@type":["Store","LocalBusiness"]'));
  assert.ok(homeHtml.includes('<header>') && homeHtml.includes('<main>') && homeHtml.includes('<h1>'));
  assert.ok(homeHtml.includes('20,000 RWF'));

  // 4. Category page SSR HTML includes CollectionPage + ItemList + BreadcrumbList and category heading
  const catRes = await fetch(`${seoBaseUrl}/categories/womens-personal-care`, {
    headers: { 'x-forwarded-host': 'shop.nnmarket.rw', 'x-forwarded-proto': 'https' },
  });
  assert.equal(catRes.status, 200);
  const catHtml = await catRes.text();
  assert.ok(catHtml.includes('<link rel="canonical" href="https://shop.nnmarket.rw/categories/womens-personal-care" />'));
  assert.ok(catHtml.includes('"@type":"CollectionPage"'));
  assert.ok(catHtml.includes('"@type":"ItemList"'));
  assert.ok(catHtml.includes('<h1>'));

  // 5. Product page SSR HTML includes Product schema (price, RWF, InStock, image), og:type="product", and crawlable details
  const prodRes = await fetch(`${seoBaseUrl}/products/nutri-vitamin-c-zinc`, {
    headers: { 'x-forwarded-host': 'shop.nnmarket.rw', 'x-forwarded-proto': 'https' },
  });
  assert.equal(prodRes.status, 200);
  const prodHtml = await prodRes.text();
  assert.ok(prodHtml.includes('<link rel="canonical" href="https://shop.nnmarket.rw/products/nutri-vitamin-c-zinc" />'));
  assert.ok(prodHtml.includes('property="og:type" content="product"'));
  assert.ok(prodHtml.includes('"@type":"Product"'));
  assert.ok(prodHtml.includes('"priceCurrency":"RWF"'));
  assert.ok(prodHtml.includes('"price":"20000"'));
  assert.ok(prodHtml.includes('https://schema.org/InStock'));
  assert.ok(prodHtml.includes('<h1>Vitamin C + Zinc (Effervescent 1000mg + 10mg)</h1>'));
  assert.ok(prodHtml.includes('20,000 RWF'));

  // 6. Admin routes receive noindex, nofollow
  const adminRes = await fetch(`${seoBaseUrl}/admin`, {
    headers: { 'x-forwarded-host': 'shop.nnmarket.rw', 'x-forwarded-proto': 'https' },
  });
  assert.equal(adminRes.status, 200);
  const adminHtml = await adminRes.text();
  assert.ok(adminHtml.includes('<meta name="robots" content="noindex, nofollow" />'));

  // 7. /wellness hub & topic landing pages appear in robots.txt, sitemap.xml, and render rich crawlable HTML + FAQPage schema
  assert.ok(robotsText.includes('Allow: /wellness'));
  assert.ok(sitemapXml.includes('<loc>https://shop.nnmarket.rw/wellness</loc>'));
  assert.ok(sitemapXml.includes('<loc>https://shop.nnmarket.rw/wellness/digestive-wellness</loc>'));
  assert.ok(sitemapXml.includes('<loc>https://shop.nnmarket.rw/wellness/womens-fibroid-fertility-support</loc>'));

  const wellnessHubRes = await fetch(`${seoBaseUrl}/wellness`, {
    headers: { 'x-forwarded-host': 'shop.nnmarket.rw', 'x-forwarded-proto': 'https' },
  });
  assert.equal(wellnessHubRes.status, 200);
  const wellnessHubHtml = await wellnessHubRes.text();
  assert.ok(wellnessHubHtml.includes('<link rel="canonical" href="https://shop.nnmarket.rw/wellness" />'));
  assert.ok(wellnessHubHtml.includes('<h1>Health &amp; Wellness Support Guides in Rwanda</h1>'));

  const wellnessTopicRes = await fetch(`${seoBaseUrl}/wellness/digestive-wellness`, {
    headers: { 'x-forwarded-host': 'shop.nnmarket.rw', 'x-forwarded-proto': 'https' },
  });
  assert.equal(wellnessTopicRes.status, 200);
  const wellnessTopicHtml = await wellnessTopicRes.text();
  assert.ok(
    wellnessTopicHtml.includes('<link rel="canonical" href="https://shop.nnmarket.rw/wellness/digestive-wellness" />')
  );
  assert.ok(wellnessTopicHtml.includes('"@type":"FAQPage"'));
  assert.ok(wellnessTopicHtml.includes('Colon Cleanse Capsule'));
  assert.ok(wellnessTopicHtml.includes('24,000 RWF'));

  // 8. Health-concern API search matches English & Kinyarwanda symptoms/keywords
  const searchConstipation = await fetch(`${seoBaseUrl}/api/public/products?q=constipation`);
  const constipationJson = (await searchConstipation.json()) as { items: Array<{ slug: string }> };
  assert.ok(constipationJson.items.some((item) => item.slug === 'colon-cleanse'));

  const searchHemorrhoid = await fetch(`${seoBaseUrl}/api/public/products?q=hemorrhoid`);
  const hemorrhoidJson = (await searchHemorrhoid.json()) as { items: Array<{ slug: string }> };
  assert.ok(hemorrhoidJson.items.some((item) => item.slug === 'veine-integrity'));

  const searchFertilityRw = await fetch(`${seoBaseUrl}/api/public/products?q=uburumbuke`);
  const fertilityRwJson = (await searchFertilityRw.json()) as { items: Array<{ slug: string }> };
  assert.ok(fertilityRwJson.items.some((item) => item.slug === 'indian-fertility-booster'));
});
