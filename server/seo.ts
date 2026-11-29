import fs from 'node:fs';
import path from 'node:path';
import { Request, Response } from 'express';
import { getDb } from './db';
import { GENERATED_INDEX_HTML } from './generatedIndexHtml';
import {
  DEFAULT_BRAND_NAME,
  DEFAULT_STORE_IMAGE_PATH,
  buildOrganizationSchema,
  buildProductSchema,
  buildStoreSchema,
  buildWebSiteSchema,
  escapeHtml,
  escapeHtmlAttr,
  escapeXml,
  resolveSiteUrl,
  toAbsoluteUrl,
} from '../shared/seoHelpers';
import {
  WELLNESS_TOPICS,
  getWellnessTopicBySlug,
  getWellnessTopicsForCategory,
} from '../shared/wellnessTopics';

export function getBaseUrl(req: Request): string {
  return resolveSiteUrl({
    headers: req.headers,
    protocol: req.protocol,
    host: req.get('host'),
  });
}

export function getHtmlTemplate(): string {
  const candidates = [
    path.resolve(process.cwd(), 'dist', 'index.html'),
    path.resolve(process.cwd(), 'index.html'),
  ];
  for (const filePath of candidates) {
    try {
      if (fs.existsSync(filePath)) {
        const content = fs.readFileSync(filePath, 'utf-8');
        if (content.includes('<div id="root">')) {
          return content;
        }
      }
    } catch {
      // fall through to embedded template
    }
  }
  return GENERATED_INDEX_HTML;
}

export function handleRobotsTxt(req: Request, res: Response): void {
  const baseUrl = getBaseUrl(req);
  const content = [
    'User-agent: *',
    'Allow: /',
    'Allow: /products',
    'Allow: /categories/',
    'Allow: /wellness',
    'Allow: /wellness/',
    'Allow: /join',
    'Allow: /faq',
    'Allow: /about',
    'Allow: /contact',
    'Disallow: /admin',
    'Disallow: /admin/',
    'Disallow: /api/',
    'Disallow: /request/confirmed',
    'Disallow: /join/confirmed',
    '',
    `Sitemap: ${baseUrl}/sitemap.xml`,
    '',
  ].join('\n');
  res.setHeader('Cache-Control', 'public, max-age=300, s-maxage=300');
  res.type('text/plain; charset=utf-8').send(content);
}

export function handleSitemapXml(req: Request, res: Response): void {
  const db = getDb();
  const baseUrl = getBaseUrl(req);
  const today = new Date().toISOString().split('T')[0];

  const staticPaths = [
    { path: '/', priority: '1.0', changefreq: 'weekly' },
    { path: '/products', priority: '0.9', changefreq: 'daily' },
    { path: '/wellness', priority: '0.9', changefreq: 'weekly' },
    { path: '/request', priority: '0.8', changefreq: 'monthly' },
    { path: '/join', priority: '0.9', changefreq: 'weekly' },
    { path: '/join/requirements', priority: '0.8', changefreq: 'monthly' },
    { path: '/join/how-it-works', priority: '0.8', changefreq: 'monthly' },
    { path: '/faq', priority: '0.7', changefreq: 'monthly' },
    { path: '/about', priority: '0.7', changefreq: 'monthly' },
    { path: '/contact', priority: '0.6', changefreq: 'monthly' },
    { path: '/privacy-policy', priority: '0.4', changefreq: 'yearly' },
    { path: '/terms', priority: '0.4', changefreq: 'yearly' },
  ];

  const categories = db
    .prepare('SELECT slug, updated_at FROM product_categories WHERE is_active = 1 ORDER BY sort_order ASC, name_en ASC')
    .all() as Array<{ slug: string; updated_at: string }>;

  const products = db
    .prepare('SELECT slug, updated_at FROM products WHERE is_published = 1 AND is_archived = 0 ORDER BY is_featured DESC, name_en ASC')
    .all() as Array<{ slug: string; updated_at: string }>;

  const urls: string[] = [];

  for (const item of staticPaths) {
    urls.push(
      `  <url>\n    <loc>${escapeXml(baseUrl + item.path)}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${item.changefreq}</changefreq>\n    <priority>${item.priority}</priority>\n  </url>`
    );
  }

  for (const cat of categories) {
    const lastmod = (cat.updated_at || today).split('T')[0];
    urls.push(
      `  <url>\n    <loc>${escapeXml(`${baseUrl}/categories/${cat.slug}`)}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.85</priority>\n  </url>`
    );
  }

  for (const topic of WELLNESS_TOPICS) {
    urls.push(
      `  <url>\n    <loc>${escapeXml(`${baseUrl}/wellness/${topic.slug}`)}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.85</priority>\n  </url>`
    );
  }

  for (const prod of products) {
    const lastmod = (prod.updated_at || today).split('T')[0];
    urls.push(
      `  <url>\n    <loc>${escapeXml(`${baseUrl}/products/${prod.slug}`)}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.9</priority>\n  </url>`
    );
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
  res.setHeader('Cache-Control', 'public, max-age=300, s-maxage=300');
  res.type('application/xml; charset=utf-8').send(xml);
}

interface ProductRow {
  id: string;
  name_en: string;
  slug: string;
  short_description_en: string;
  full_description_en: string;
  ingredients_en: string;
  quantity_label: string;
  manufacturer_info: string;
  seo_title: string;
  seo_description: string;
  price_rwf: number | null;
  currency: string;
  availability_status: string;
  main_image: string;
  category_name_en: string;
  category_slug: string;
}

interface CategoryRow {
  id: string;
  name_en: string;
  slug: string;
  description_en: string;
}

function formatPriceText(priceRwf: number | null, currency = 'RWF'): string {
  if (priceRwf === null || priceRwf === undefined) return 'Price confirmed on request';
  return `${Number(priceRwf).toLocaleString('en-US')} ${currency || 'RWF'}`;
}

function renderCrawlableShell(options: {
  siteName: string;
  categories: CategoryRow[];
  mainHtml: string;
}): string {
  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/products', label: 'Products' },
    { href: '/wellness', label: 'Wellness Guides' },
    { href: '/join', label: 'Join N-Nutrition' },
    { href: '/faq', label: 'FAQ' },
    { href: '/about', label: 'About' },
    { href: '/request', label: 'Request Product' },
  ];
  const navHtml = navLinks
    .map((l) => `<a href="${escapeHtmlAttr(l.href)}">${escapeHtml(l.label)}</a>`)
    .join(' ');
  const catLinksHtml = options.categories
    .map((c) => `<a href="/categories/${escapeHtmlAttr(c.slug)}">${escapeHtml(c.name_en)}</a>`)
    .join(' ');

  return [
    `<header>`,
    `  <a href="/">${escapeHtml(options.siteName)}</a>`,
    `  <nav aria-label="Main navigation">${navHtml}</nav>`,
    `</header>`,
    `<main>`,
    options.mainHtml,
    `</main>`,
    `<footer>`,
    `  <p>${escapeHtml(options.siteName)} — Independent N-Nutrition product catalog, RWF pricing, and referral assistance across Rwanda.</p>`,
    `  <nav aria-label="Storefront categories">${catLinksHtml}</nav>`,
    `</footer>`,
  ].join('\n');
}

export function injectSeoHtml(html: string, reqPath: string, baseUrl: string): string {
  const db = getDb();
  const cleanPath = (reqPath || '/').split('?')[0] || '/';
  const normalizedPath = cleanPath === '/' ? '/' : cleanPath.replace(/\/+$/, '');
  const canonicalUrl = `${baseUrl}${normalizedPath === '/' ? '' : normalizedPath}`;

  const seoTitleSetting = db
    .prepare("SELECT value FROM website_settings WHERE key = 'seo_default_title' AND is_private = 0")
    .get() as { value?: string } | undefined;
  const seoDescSetting = db
    .prepare("SELECT value FROM website_settings WHERE key = 'seo_default_description' AND is_private = 0")
    .get() as { value?: string } | undefined;
  const gscVerificationSetting = db
    .prepare("SELECT value FROM website_settings WHERE key = 'google_site_verification' AND is_private = 0")
    .get() as { value?: string } | undefined;
  const googleVerificationToken = (gscVerificationSetting?.value || '').trim();

  let title =
    (seoTitleSetting?.value || '').trim() ||
    'NN Market Rwanda (N Market in Rwanda) — N-Nutrition Products';
  let description =
    (seoDescSetting?.value || '').trim() ||
    'Shop and request N-Nutrition products at N Market in Rwanda (NN Market Rwanda). Simple ordering, RWF pricing, and joining assistance.';
  let ogType = 'website';
  let ogImage = toAbsoluteUrl(baseUrl, DEFAULT_STORE_IMAGE_PATH);
  let ogImageAlt = `${DEFAULT_BRAND_NAME} — N-Nutrition Products in Rwanda`;
  let robotsMeta = 'index, follow';

  const categories = db
    .prepare('SELECT id, name_en, slug, description_en FROM product_categories WHERE is_active = 1 ORDER BY sort_order ASC, name_en ASC')
    .all() as CategoryRow[];

  const allPublishedProducts = db
    .prepare(
      `SELECT p.*, c.name_en as category_name_en, c.slug as category_slug
       FROM products p
       JOIN product_categories c ON p.category_id = c.id
       WHERE p.is_published = 1 AND p.is_archived = 0
       ORDER BY p.is_featured DESC, p.name_en ASC`
    )
    .all() as ProductRow[];

  const jsonLdObjects: Array<Record<string, unknown>> = [
    buildWebSiteSchema(baseUrl),
    buildOrganizationSchema(baseUrl),
    buildStoreSchema({
      baseUrl,
      url: canonicalUrl,
      description,
      image: ogImage,
    }),
  ];

  let ssrBody = '';

  const isNoIndexRoute =
    normalizedPath.startsWith('/admin') ||
    normalizedPath === '/request/confirmed' ||
    normalizedPath === '/join/confirmed';

  if (isNoIndexRoute) {
    robotsMeta = 'noindex, nofollow';
  } else if (normalizedPath === '/') {
    const featured = allPublishedProducts.filter((p) => (p as unknown as { is_featured: number }).is_featured === 1).slice(0, 6);
    const shelf = featured.length > 0 ? featured : allPublishedProducts.slice(0, 6);
    const heroBlock = db
      .prepare("SELECT title_en, body_en FROM website_content WHERE key = 'hero'")
      .get() as { title_en?: string; body_en?: string } | undefined;
    const generalFaqs = db
      .prepare('SELECT question_en, answer_en FROM faqs WHERE is_published = 1 AND product_id IS NULL ORDER BY sort_order ASC LIMIT 5')
      .all() as Array<{ question_en: string; answer_en: string }>;

    if (generalFaqs.length > 0) {
      jsonLdObjects.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: generalFaqs.map((f) => ({
          '@type': 'Question',
          name: f.question_en,
          acceptedAnswer: { '@type': 'Answer', text: f.answer_en },
        })),
      });
    }

    const heroTitle = heroBlock?.title_en || 'Discover N-Nutrition Products. Find Your Next Opportunity.';
    const heroBody =
      heroBlock?.body_en ||
      'Explore available nutrition and wellness products, request what you need and discover how to join the N-Nutrition business network with assistance from an independent marketing agent.';

    const cardsHtml = shelf
      .map(
        (p) =>
          `<article>` +
          `<a href="/products/${escapeHtmlAttr(p.slug)}">` +
          `<img src="${escapeHtmlAttr(p.main_image)}" alt="${escapeHtmlAttr(`${p.name_en} — ${DEFAULT_BRAND_NAME}`)}" />` +
          `<h3>${escapeHtml(p.name_en)}</h3>` +
          `</a>` +
          `<p>${escapeHtml(p.short_description_en)}</p>` +
          `<p>${escapeHtml(formatPriceText(p.price_rwf, p.currency))}</p>` +
          `</article>`
      )
      .join('\n');

    ssrBody = renderCrawlableShell({
      siteName: DEFAULT_BRAND_NAME,
      categories,
      mainHtml: [
        `<section>`,
        `  <h1>${escapeHtml(heroTitle)}</h1>`,
        `  <p>${escapeHtml(heroBody)}</p>`,
        `</section>`,
        `<section>`,
        `  <h2>Featured N-Nutrition Products in Rwanda</h2>`,
        cardsHtml,
        `</section>`,
      ].join('\n'),
    });
  } else if (normalizedPath === '/products') {
    title = 'N-Nutrition Products in Rwanda | NN Market Rwanda';
    description =
      'Browse all authentic N-Nutrition products, supplements, teas, and personal care items in Rwanda with transparent RWF pricing.';
    ogImageAlt = 'N-Nutrition Products Storefront — NN Market Rwanda';

    jsonLdObjects.push({
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: title,
      description,
      url: canonicalUrl,
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: allPublishedProducts.map((p, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          url: `${baseUrl}/products/${p.slug}`,
          name: p.name_en,
        })),
      },
    });
    jsonLdObjects.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
        { '@type': 'ListItem', position: 2, name: 'Products', item: canonicalUrl },
      ],
    });

    const cardsHtml = allPublishedProducts
      .map(
        (p) =>
          `<article>` +
          `<a href="/products/${escapeHtmlAttr(p.slug)}">` +
          `<img src="${escapeHtmlAttr(p.main_image)}" alt="${escapeHtmlAttr(`${p.name_en} — ${DEFAULT_BRAND_NAME}`)}" />` +
          `<h3>${escapeHtml(p.name_en)}</h3>` +
          `</a>` +
          `<p>${escapeHtml(p.short_description_en)}</p>` +
          `<p>${escapeHtml(formatPriceText(p.price_rwf, p.currency))}</p>` +
          `</article>`
      )
      .join('\n');

    ssrBody = renderCrawlableShell({
      siteName: DEFAULT_BRAND_NAME,
      categories,
      mainHtml: [
        `<h1>N-Nutrition Products in Rwanda</h1>`,
        `<p>${escapeHtml(description)}</p>`,
        `<section>`,
        `  <h2>Available Products (${allPublishedProducts.length})</h2>`,
        cardsHtml,
        `</section>`,
      ].join('\n'),
    });
  } else if (normalizedPath.startsWith('/categories/')) {
    const catSlug = normalizedPath.slice('/categories/'.length).trim();
    const cat = categories.find((c) => c.slug === catSlug);
    if (cat) {
      const catProducts = allPublishedProducts.filter((p) => p.category_slug === catSlug);
      const catTopics = getWellnessTopicsForCategory(catSlug);
      const catFaqs = catTopics.flatMap((t) => t.faqs);
      title = `${cat.name_en} — N-Nutrition Products | NN Market Rwanda`;
      description = cat.description_en || description;
      if (catProducts[0]?.main_image) {
        ogImage = toAbsoluteUrl(baseUrl, catProducts[0].main_image);
      }
      ogImageAlt = `${cat.name_en} — ${DEFAULT_BRAND_NAME}`;

      jsonLdObjects.push({
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: title,
        description,
        url: canonicalUrl,
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: catProducts.map((p, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            url: `${baseUrl}/products/${p.slug}`,
            name: p.name_en,
          })),
        },
      });
      if (catFaqs.length > 0) {
        jsonLdObjects.push({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: catFaqs.map((f) => ({
            '@type': 'Question',
            name: f.question_en,
            acceptedAnswer: { '@type': 'Answer', text: f.answer_en },
          })),
        });
      }
      jsonLdObjects.push({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
          { '@type': 'ListItem', position: 2, name: 'Products', item: `${baseUrl}/products` },
          { '@type': 'ListItem', position: 3, name: cat.name_en, item: canonicalUrl },
        ],
      });

      const cardsHtml = catProducts
        .map(
          (p) =>
            `<article>` +
            `<a href="/products/${escapeHtmlAttr(p.slug)}">` +
            `<img src="${escapeHtmlAttr(p.main_image)}" alt="${escapeHtmlAttr(`${p.name_en} — ${DEFAULT_BRAND_NAME}`)}" />` +
            `<h3>${escapeHtml(p.name_en)}</h3>` +
            `</a>` +
            `<p>${escapeHtml(p.short_description_en)}</p>` +
            `<p>${escapeHtml(formatPriceText(p.price_rwf, p.currency))}</p>` +
            `</article>`
        )
        .join('\n');

      const guidanceHtml =
        catTopics.length > 0
          ? `<section><h2>${escapeHtml(cat.name_en)} Guides</h2><p>${escapeHtml(catTopics[0].guidance_en)}</p></section>`
          : '';

      ssrBody = renderCrawlableShell({
        siteName: DEFAULT_BRAND_NAME,
        categories,
        mainHtml: [
          `<h1>${escapeHtml(cat.name_en)}</h1>`,
          `<p>${escapeHtml(description)}</p>`,
          `<section>`,
          `  <h2>${escapeHtml(cat.name_en)} Catalog (${catProducts.length})</h2>`,
          cardsHtml,
          `</section>`,
          guidanceHtml,
        ]
          .filter(Boolean)
          .join('\n'),
      });
    } else {
      robotsMeta = 'noindex, nofollow';
      title = 'Category Not Found | NN Market Rwanda';
    }
  } else if (normalizedPath === '/wellness') {
    title = "Health & Wellness Guides in Rwanda (Nutrition, Digestion, Immunity, Women's Care) | NN Market Rwanda";
    description =
      'Find N-Nutrition supplements, herbal infusions, and personal care products in Rwanda across Daily Nutrition, Digestive Wellness, Immune Essentials, Circulation, and Women’s Care.';
    jsonLdObjects.push({
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: title,
      description,
      url: canonicalUrl,
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: WELLNESS_TOPICS.map((topic, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: topic.title_en,
          url: `${baseUrl}/wellness/${topic.slug}`,
        })),
      },
    });
    jsonLdObjects.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
        { '@type': 'ListItem', position: 2, name: 'Wellness Guides', item: canonicalUrl },
      ],
    });
    const topicsHtml = WELLNESS_TOPICS.map(
      (topic) =>
        `<article>` +
        `<a href="/wellness/${escapeHtmlAttr(topic.slug)}"><h2>${escapeHtml(topic.title_en)}</h2></a>` +
        `<p>${escapeHtml(topic.summary_en)}</p>` +
        `</article>`
    ).join('\n');
    ssrBody = renderCrawlableShell({
      siteName: DEFAULT_BRAND_NAME,
      categories,
      mainHtml: [
        `<h1>Health &amp; Wellness Support Guides in Rwanda</h1>`,
        `<p>${escapeHtml(description)}</p>`,
        `<section>${topicsHtml}</section>`,
      ].join('\n'),
    });
  } else if (normalizedPath.startsWith('/wellness/')) {
    const topicSlug = normalizedPath.slice('/wellness/'.length).trim();
    const topic = getWellnessTopicBySlug(topicSlug);
    if (topic) {
      const bySlug = new Map(allPublishedProducts.map((p) => [p.slug, p]));
      const topicProducts = topic.productSlugs
        .map((s) => bySlug.get(s))
        .filter((p): p is ProductRow => Boolean(p));
      title = topic.seoTitle;
      description = topic.seoDescription;
      if (topicProducts[0]?.main_image) {
        ogImage = toAbsoluteUrl(baseUrl, topicProducts[0].main_image);
      }
      ogImageAlt = `${topic.title_en} — ${DEFAULT_BRAND_NAME}`;

      jsonLdObjects.push({
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: topic.seoTitle,
        description: topic.seoDescription,
        url: canonicalUrl,
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: topicProducts.map((p, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: p.name_en,
            url: `${baseUrl}/products/${p.slug}`,
          })),
        },
      });
      if (topic.faqs.length > 0) {
        jsonLdObjects.push({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: topic.faqs.map((f) => ({
            '@type': 'Question',
            name: f.question_en,
            acceptedAnswer: { '@type': 'Answer', text: f.answer_en },
          })),
        });
      }
      jsonLdObjects.push({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
          { '@type': 'ListItem', position: 2, name: 'Wellness Guides', item: `${baseUrl}/wellness` },
          { '@type': 'ListItem', position: 3, name: topic.shortLabel_en, item: canonicalUrl },
        ],
      });

      const cardsHtml = topicProducts
        .map(
          (p) =>
            `<article>` +
            `<a href="/products/${escapeHtmlAttr(p.slug)}">` +
            `<img src="${escapeHtmlAttr(p.main_image)}" alt="${escapeHtmlAttr(`${p.name_en} — ${DEFAULT_BRAND_NAME}`)}" />` +
            `<h3>${escapeHtml(p.name_en)}</h3>` +
            `</a>` +
            `<p>${escapeHtml(p.short_description_en)}</p>` +
            `<p>${escapeHtml(formatPriceText(p.price_rwf, p.currency))}</p>` +
            `</article>`
        )
        .join('\n');

      const faqsHtml = topic.faqs
        .map((f) => `<section><h3>${escapeHtml(f.question_en)}</h3><p>${escapeHtml(f.answer_en)}</p></section>`)
        .join('\n');

      ssrBody = renderCrawlableShell({
        siteName: DEFAULT_BRAND_NAME,
        categories,
        mainHtml: [
          `<h1>${escapeHtml(topic.title_en)}</h1>`,
          `<p>${escapeHtml(topic.summary_en)}</p>`,
          `<p>${escapeHtml(topic.guidance_en)}</p>`,
          `<section><h2>Available N-Nutrition Products</h2>${cardsHtml}</section>`,
          faqsHtml ? `<section><h2>Common Questions</h2>${faqsHtml}</section>` : '',
        ]
          .filter(Boolean)
          .join('\n'),
      });
    } else {
      robotsMeta = 'noindex, nofollow';
      title = 'Wellness Guide Not Found | NN Market Rwanda';
    }
  } else if (normalizedPath.startsWith('/products/')) {
    const slug = normalizedPath.slice('/products/'.length).trim();
    const product = allPublishedProducts.find((p) => p.slug === slug);

    if (product) {
      title = product.seo_title || `${product.name_en} | NN Market Rwanda`;
      description = product.seo_description || product.short_description_en;
      ogType = 'product';
      const galleryRows = db
        .prepare('SELECT image_url, alt_text FROM product_images WHERE product_id = ? ORDER BY sort_order ASC')
        .all(product.id) as Array<{ image_url: string; alt_text: string }>;
      const imageUrls = Array.from(
        new Set([product.main_image, ...galleryRows.map((g) => g.image_url)].filter(Boolean))
      );
      if (imageUrls[0]) {
        ogImage = toAbsoluteUrl(baseUrl, imageUrls[0]);
      }
      ogImageAlt = `${product.name_en} — ${DEFAULT_BRAND_NAME}`;

      jsonLdObjects.push(
        buildProductSchema({
          baseUrl,
          canonicalUrl,
          name: product.name_en,
          description: product.short_description_en,
          category: product.category_name_en,
          brand: product.manufacturer_info || 'N-Nutrition & Market',
          sku: product.slug,
          priceRwf: product.price_rwf,
          currency: product.currency,
          availabilityStatus: product.availability_status,
          images: imageUrls,
        })
      );
      jsonLdObjects.push({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
          { '@type': 'ListItem', position: 2, name: 'Products', item: `${baseUrl}/products` },
          {
            '@type': 'ListItem',
            position: 3,
            name: product.category_name_en,
            item: `${baseUrl}/categories/${product.category_slug}`,
          },
          { '@type': 'ListItem', position: 4, name: product.name_en, item: canonicalUrl },
        ],
      });

      const galleryHtml = imageUrls
        .map((url, idx) => {
          const matchedAlt = galleryRows.find((g) => g.image_url === url)?.alt_text;
          const alt = matchedAlt || `${product.name_en} — ${DEFAULT_BRAND_NAME} view ${idx + 1}`;
          return `<img src="${escapeHtmlAttr(url)}" alt="${escapeHtmlAttr(alt)}" />`;
        })
        .join('\n');

      ssrBody = renderCrawlableShell({
        siteName: DEFAULT_BRAND_NAME,
        categories,
        mainHtml: [
          `<article>`,
          `  <h1>${escapeHtml(product.name_en)}</h1>`,
          `  <p>${escapeHtml(formatPriceText(product.price_rwf, product.currency))}</p>`,
          `  <div>${galleryHtml}</div>`,
          `  <p>${escapeHtml(product.short_description_en)}</p>`,
          `  <section>`,
          `    <h2>Product Specifications</h2>`,
          `    <p>${escapeHtml(product.full_description_en)}</p>`,
          `    <p>Package Size: ${escapeHtml(product.quantity_label || '')}</p>`,
          product.ingredients_en ? `    <p>Ingredients: ${escapeHtml(product.ingredients_en)}</p>` : '',
          `  </section>`,
          `</article>`,
        ]
          .filter(Boolean)
          .join('\n'),
      });
    } else {
      robotsMeta = 'noindex, nofollow';
      title = 'Product Not Found | NN Market Rwanda';
    }
  } else if (normalizedPath === '/join') {
    title = 'Join N-Nutrition in Rwanda — Requirements & Referral Guide | NN Market Rwanda';
    description =
      'Learn how joining N-Nutrition works in Rwanda, review requirements and costs, and submit your joining interest for guided referral assistance.';
    ssrBody = renderCrawlableShell({
      siteName: DEFAULT_BRAND_NAME,
      categories,
      mainHtml: `<h1>Join N-Nutrition in Rwanda</h1><p>${escapeHtml(description)}</p>`,
    });
  } else if (normalizedPath === '/join/requirements') {
    title = 'N-Nutrition Distributor Joining Requirements | NN Market Rwanda';
    description =
      'Clear checklist of verified and pending N-Nutrition distributor requirements and onboarding costs in Rwanda.';
    ssrBody = renderCrawlableShell({
      siteName: DEFAULT_BRAND_NAME,
      categories,
      mainHtml: `<h1>N-Nutrition Distributor Joining Requirements</h1><p>${escapeHtml(description)}</p>`,
    });
  } else if (normalizedPath === '/join/how-it-works') {
    title = 'How Joining N-Nutrition Works | NN Market Rwanda';
    description =
      'Step-by-step guide to learning about N-Nutrition, recording your joining interest, and continuing via an authorized referral link.';
    ssrBody = renderCrawlableShell({
      siteName: DEFAULT_BRAND_NAME,
      categories,
      mainHtml: `<h1>How Joining N-Nutrition Works</h1><p>${escapeHtml(description)}</p>`,
    });
  } else if (normalizedPath === '/faq') {
    title = 'Frequently Asked Questions | NN Market Rwanda';
    description =
      'Answers to common questions about NN Market Rwanda (N Market in Rwanda), ordering N-Nutrition products, and joining.';
    const faqs = db
      .prepare('SELECT question_en, answer_en FROM faqs WHERE is_published = 1 AND product_id IS NULL ORDER BY sort_order ASC')
      .all() as Array<{ question_en: string; answer_en: string }>;
    if (faqs.length > 0) {
      jsonLdObjects.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.question_en,
          acceptedAnswer: { '@type': 'Answer', text: f.answer_en },
        })),
      });
    }
    const faqsHtml = faqs
      .map((f) => `<section><h2>${escapeHtml(f.question_en)}</h2><p>${escapeHtml(f.answer_en)}</p></section>`)
      .join('\n');
    ssrBody = renderCrawlableShell({
      siteName: DEFAULT_BRAND_NAME,
      categories,
      mainHtml: `<h1>Frequently Asked Questions</h1>\n${faqsHtml}`,
    });
  } else if (normalizedPath === '/about') {
    title = 'About NN Market Rwanda — Independent Marketing Platform';
    description =
      'Learn how NN Market Rwanda assists customers in Rwanda with authentic N-Nutrition product discovery, requests, and referral guidance.';
    ssrBody = renderCrawlableShell({
      siteName: DEFAULT_BRAND_NAME,
      categories,
      mainHtml: `<h1>About NN Market Rwanda</h1><p>${escapeHtml(description)}</p>`,
    });
  } else if (normalizedPath === '/request' || normalizedPath === '/contact') {
    title =
      normalizedPath === '/contact'
        ? 'Contact & Customer Assistance | NN Market Rwanda'
        : 'Request Product Assistance | NN Market Rwanda';
    description =
      'Submit your name and Rwandan phone number to record a product request and connect on WhatsApp for personal delivery assistance.';
    ssrBody = renderCrawlableShell({
      siteName: DEFAULT_BRAND_NAME,
      categories,
      mainHtml: `<h1>${escapeHtml(title.split('|')[0].trim())}</h1><p>${escapeHtml(description)}</p>`,
    });
  } else if (normalizedPath === '/privacy-policy' || normalizedPath === '/terms') {
    title =
      normalizedPath === '/privacy-policy'
        ? 'Privacy Policy | NN Market Rwanda'
        : 'Terms & Conditions | NN Market Rwanda';
    ssrBody = renderCrawlableShell({
      siteName: DEFAULT_BRAND_NAME,
      categories,
      mainHtml: `<h1>${escapeHtml(title.split('|')[0].trim())}</h1><p>${escapeHtml(description)}</p>`,
    });
  }

  let out = html
    .replace(/<title>[\s\S]*?<\/title>/, () => `<title>${escapeHtmlAttr(title)}</title>`)
    .replace(
      /<meta\s+name="description"[^>]*>/,
      () => `<meta name="description" content="${escapeHtmlAttr(description)}" />`
    )
    .replace(
      /<meta\s+property="og:type"[^>]*>/,
      () => `<meta property="og:type" content="${escapeHtmlAttr(ogType)}" />`
    )
    .replace(
      /<meta\s+property="og:title"[^>]*>/,
      () => `<meta property="og:title" content="${escapeHtmlAttr(title)}" />`
    )
    .replace(
      /<meta\s+property="og:description"[^>]*>/,
      () => `<meta property="og:description" content="${escapeHtmlAttr(description)}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"[^>]*>/,
      () => `<meta name="twitter:title" content="${escapeHtmlAttr(title)}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"[^>]*>/,
      () => `<meta name="twitter:description" content="${escapeHtmlAttr(description)}" />`
    )
    .replace(/<link\s+rel="canonical"[^>]*>\s*/g, '')
    .replace(/<meta\s+property="og:url"[^>]*>\s*/g, '')
    .replace(/<meta\s+property="og:image(?::alt)?"[^>]*>\s*/g, '')
    .replace(/<meta\s+name="twitter:image(?::alt)?"[^>]*>\s*/g, '')
    .replace(/<meta\s+name="robots"[^>]*>\s*/g, '')
    .replace(/<meta\s+name="google-site-verification"[^>]*>\s*/g, '')
    .replace(/<script\s+id="nn-seo-jsonld"[^>]*>[\s\S]*?<\/script>\s*/g, '');

  const extraHeadLines = [
    `    <link rel="canonical" href="${escapeHtmlAttr(canonicalUrl)}" />`,
    `    <meta property="og:url" content="${escapeHtmlAttr(canonicalUrl)}" />`,
    `    <meta property="og:image" content="${escapeHtmlAttr(ogImage)}" />`,
    `    <meta property="og:image:alt" content="${escapeHtmlAttr(ogImageAlt)}" />`,
    `    <meta name="twitter:image" content="${escapeHtmlAttr(ogImage)}" />`,
    `    <meta name="twitter:image:alt" content="${escapeHtmlAttr(ogImageAlt)}" />`,
    `    <meta name="robots" content="${robotsMeta}" />`,
    googleVerificationToken
      ? `    <meta name="google-site-verification" content="${escapeHtmlAttr(googleVerificationToken)}" />`
      : '',
    `    <script id="nn-seo-jsonld" type="application/ld+json">${JSON.stringify(jsonLdObjects)}</script>`,
  ].filter(Boolean);

  const extraHead = extraHeadLines.join('\n');

  out = out.replace('</head>', () => `${extraHead}\n  </head>`);

  if (ssrBody) {
    out = out.replace('<div id="root"></div>', () => `<div id="root">${ssrBody}</div>`);
  }

  return out;
}
