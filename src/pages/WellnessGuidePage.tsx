import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowRight, ChevronDown, Info, Search } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Product } from '../types';
import { ProductCard } from '../components/ProductCard';
import { SeoHead, getClientSiteOrigin } from '../components/SeoHead';
import { SEED_PRODUCTS } from '../../shared/catalogSeed';
import { WELLNESS_TOPICS, getWellnessTopicBySlug } from '../../shared/wellnessTopics';
import { fetchPublicProducts } from '../utils/publicCatalogClient';

export const WellnessGuidePage: React.FC = () => {
  const { topicSlug } = useParams<{ topicSlug?: string }>();
  const navigate = useNavigate();
  const { lang, t } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [catalogProducts, setCatalogProducts] = useState<Product[]>(
    SEED_PRODUCTS.filter((p) => p.is_published === 1 && p.is_archived === 0)
  );

  useEffect(() => {
    let cancelled = false;
    fetchPublicProducts({ limit: 24, sort: 'featured' })
      .then((res) => {
        if (!cancelled && res.items && res.items.length > 0) {
          setCatalogProducts(res.items);
        }
      })
      .catch(() => {
        // Keep seeded fallback catalog on offline/transient error
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const topic = topicSlug ? getWellnessTopicBySlug(topicSlug) : undefined;

  const matchingProducts = useMemo(() => {
    if (!topic) return [];
    const bySlug = new Map<string, Product>();
    for (const p of catalogProducts) {
      bySlug.set(p.slug, p);
    }
    const ordered: Product[] = [];
    for (const slug of topic.productSlugs) {
      const found = bySlug.get(slug);
      if (found) ordered.push(found);
    }
    for (const p of catalogProducts) {
      if (p.category_slug === topic.categorySlug && !ordered.some((o) => o.slug === p.slug)) {
        ordered.push(p);
      }
    }
    return ordered;
  }, [topic, catalogProducts]);

  const hubStructuredData = useMemo(() => {
    const origin = getClientSiteOrigin();
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Wellness & Health Support Guides in Rwanda | NN Market Rwanda',
        description:
          'Browse N-Nutrition wellness guides in Rwanda across Daily Nutrition, Digestive Wellness, Herbal Infusions, Immune & Mineral Essentials, Vitality & Circulation, and Women’s & Personal Care.',
        url: `${origin}/wellness`,
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: WELLNESS_TOPICS.map((item, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: item.title_en,
            url: `${origin}/wellness/${item.slug}`,
          })),
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: origin },
          { '@type': 'ListItem', position: 2, name: 'Wellness Guides', item: `${origin}/wellness` },
        ],
      },
    ];
  }, []);

  const topicStructuredData = useMemo(() => {
    if (!topic) return [];
    const origin = getClientSiteOrigin();
    const pageUrl = `${origin}/wellness/${topic.slug}`;
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: topic.seoTitle,
        description: topic.seoDescription,
        url: pageUrl,
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: matchingProducts.map((p, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: p.name_en,
            url: `${origin}/products/${p.slug}`,
          })),
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: topic.faqs.map((f) => ({
          '@type': 'Question',
          name: f.question_en,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.answer_en,
          },
        })),
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: origin },
          { '@type': 'ListItem', position: 2, name: 'Wellness Guides', item: `${origin}/wellness` },
          { '@type': 'ListItem', position: 3, name: topic.shortLabel_en, item: pageUrl },
        ],
      },
    ];
  }, [topic, matchingProducts]);

  const handleSymptomSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = searchTerm.trim();
    if (!clean) {
      navigate('/products');
      return;
    }
    navigate(`/products?q=${encodeURIComponent(clean)}`);
  };

  if (topicSlug && !topic) {
    return (
      <>
        <SeoHead
          title="Wellness Guide Not Found | NN Market Rwanda"
          description="Requested wellness guide could not be found."
          noIndex
        />
        <div className="max-w-[700px] mx-auto px-4 sm:px-6 py-16 text-center">
          <h1 className="text-2xl sm:text-3xl font-bold text-[#1E2420] mb-3">
            {lang === 'rw' ? 'Iyi nyoborabuzima ntabwo ibonetse' : 'Wellness Guide Not Found'}
          </h1>
          <p className="text-base text-[#5C6760] mb-6">
            {lang === 'rw'
              ? 'Reba ibindi byiciro by’ubuzima cyangwa ushakishe mu bicuruzwa byose.'
              : 'Browse our wellness guides or search across all available N-Nutrition products.'}
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              to="/wellness"
              className="px-5 py-3 min-h-[44px] rounded-md bg-[#1F5138] text-white text-sm font-semibold"
            >
              {lang === 'rw' ? 'Reba Inyoborabuzima Zose' : 'All Wellness Guides'}
            </Link>
            <Link
              to="/products"
              className="px-5 py-3 min-h-[44px] rounded-md bg-[#F9F5EC] border border-[#E5DEC9] text-[#1E2420] text-sm font-semibold"
            >
              {t.nav.products}
            </Link>
          </div>
        </div>
      </>
    );
  }

  if (!topic) {
    const hubTitle =
      lang === 'rw'
        ? 'Inyoborabuzima n’Inyunganiramubiri mu Rwanda'
        : 'Health & Wellness Support Guides in Rwanda';
    const hubSubtitle =
      lang === 'rw'
        ? 'Shakisha ibicuruzwa bya N-Nutrition hakurikijwe icyiciro cy’ubuzima cyangwa ikibazo ushaka kwitaho.'
        : 'Find clear RWF prices, ingredients, and product labels organized by wellness field and everyday health needs.';

    return (
      <>
        <SeoHead
          title="Health & Wellness Guides in Rwanda (Nutrition, Digestion, Immunity, Women's Care) | NN Market Rwanda"
          description="Find N-Nutrition supplements, herbal infusions, and personal care products in Rwanda across Daily Nutrition, Digestive Wellness, Immune Essentials, Circulation, and Women's Care."
          ogImage={catalogProducts[0]?.main_image}
          ogImageAlt="NN Market Rwanda Wellness & Health Support Guides"
          structuredData={hubStructuredData}
        />

        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 sm:py-12">
          <nav aria-label="Breadcrumb" className="text-xs text-[#5C6760] mb-4 flex items-center gap-2">
            <Link to="/" className="hover:text-[#1F5138]">
              {t.nav.home}
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#1E2420] font-medium">
              {lang === 'rw' ? 'Inyoborabuzima' : 'Wellness Guides'}
            </span>
          </nav>

          <header className="mb-8">
            <h1 className="text-3xl sm:text-4xl font-bold text-[#1E2420] mb-3">{hubTitle}</h1>
            <p className="text-base text-[#5C6760] max-w-3xl leading-relaxed">{hubSubtitle}</p>
          </header>

          <form
            onSubmit={handleSymptomSearch}
            className="bg-[#F9F5EC] border border-[#E5DEC9] rounded-lg p-4 sm:p-5 mb-8 flex flex-col sm:flex-row gap-3"
          >
            <div className="relative flex-1">
              <label htmlFor="wellness-search" className="sr-only">
                {t.catalog.searchPlaceholder}
              </label>
              <Search
                className="w-4 h-4 text-[#5C6760] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="wellness-search"
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={
                  lang === 'rw'
                    ? 'Andika ikibazo cyangwa igicuruzwa (urugero: igifu, ubudahangarwa, fibroids, amaraso)...'
                    : 'Search a health need or product (e.g. immunity, constipation, fibroid, circulation, skin)...'
                }
                className="w-full min-h-[44px] pl-10 pr-4 py-2 text-sm bg-white border border-[#E5DEC9] rounded-md text-[#1E2420]"
              />
            </div>
            <button
              type="submit"
              className="px-5 py-2.5 min-h-[44px] rounded-md bg-[#1F5138] hover:bg-[#173D2A] text-white text-sm font-semibold whitespace-nowrap shrink-0"
            >
              {lang === 'rw' ? 'Shakisha' : 'Search Products'}
            </button>
          </form>

          <section aria-labelledby="wellness-topics-list">
            <h2 id="wellness-topics-list" className="text-xl sm:text-2xl font-bold text-[#1E2420] mb-5">
              {lang === 'rw'
                ? 'Ibyiciro 6 by’Ubuzima n’Inyoborabuzima Zihariye'
                : 'Wellness Fields & Specific Health-Need Guides'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {WELLNESS_TOPICS.map((item) => {
                const title = lang === 'rw' ? item.title_rw : item.title_en;
                const summary = lang === 'rw' ? item.summary_rw : item.summary_en;
                const label = lang === 'rw' ? item.shortLabel_rw : item.shortLabel_en;
                const needs = lang === 'rw' ? item.commonSearches_rw : item.commonSearches_en;
                return (
                  <article
                    key={item.slug}
                    className="bg-white border border-[#E5DEC9] rounded-lg p-6 flex flex-col justify-between hover:border-[#1F5138] transition-colors"
                  >
                    <div>
                      <div className="text-xs font-semibold text-[#9C661F] mb-1.5">{label}</div>
                      <h3 className="text-lg font-bold text-[#1E2420] mb-2">
                        <Link to={`/wellness/${item.slug}`} className="hover:text-[#1F5138]">
                          {title}
                        </Link>
                      </h3>
                      <p className="text-sm text-[#5C6760] leading-relaxed mb-4">{summary}</p>
                      <ul className="space-y-1 text-xs text-[#1E2420] mb-5">
                        {needs.slice(0, 3).map((need) => (
                          <li key={need} className="flex items-start gap-1.5">
                            <span className="text-[#1F5138] font-bold" aria-hidden="true">•</span>
                            <span>{need}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-[#E5DEC9] gap-3">
                      <Link
                        to={`/wellness/${item.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1F5138] hover:underline"
                      >
                        <span>{lang === 'rw' ? 'Reba Ibicuruzwa' : 'Open Guide & Products'}</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                      <Link
                        to={`/categories/${item.categorySlug}`}
                        className="text-xs font-medium text-[#5C6760] hover:text-[#9C661F]"
                      >
                        {lang === 'rw' ? 'Icyiciro' : 'Category'}
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          <section className="mt-10 p-5 rounded-lg bg-[#F9F5EC] border border-[#E5DEC9]">
            <div className="flex items-start gap-3">
              <Info className="w-5 h-5 text-[#9C661F] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h2 className="text-sm font-semibold text-[#1E2420] mb-1">{t.productDetail.medicalNoticeTitle}</h2>
                <p className="text-xs sm:text-sm text-[#5C6760] leading-relaxed">
                  {t.productDetail.medicalNoticeBody}
                </p>
              </div>
            </div>
          </section>
        </div>
      </>
    );
  }

  const pageTitle = lang === 'rw' ? topic.title_rw : topic.title_en;
  const pageSummary = lang === 'rw' ? topic.summary_rw : topic.summary_en;
  const pageGuidance = lang === 'rw' ? topic.guidance_rw : topic.guidance_en;
  const shortLabel = lang === 'rw' ? topic.shortLabel_rw : topic.shortLabel_en;
  const commonSearches = lang === 'rw' ? topic.commonSearches_rw : topic.commonSearches_en;
  const siblingTopics = WELLNESS_TOPICS.filter((item) => item.slug !== topic.slug).slice(0, 4);

  return (
    <>
      <SeoHead
        title={topic.seoTitle}
        description={topic.seoDescription}
        ogImage={matchingProducts[0]?.main_image}
        ogImageAlt={`${topic.title_en} — NN Market Rwanda`}
        structuredData={topicStructuredData}
      />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <nav aria-label="Breadcrumb" className="text-xs text-[#5C6760] mb-4 flex flex-wrap items-center gap-2">
          <Link to="/" className="hover:text-[#1F5138]">
            {t.nav.home}
          </Link>
          <span aria-hidden="true">/</span>
          <Link to="/wellness" className="hover:text-[#1F5138]">
            {lang === 'rw' ? 'Inyoborabuzima' : 'Wellness Guides'}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#1E2420] font-medium">{shortLabel}</span>
        </nav>

        <header className="mb-8 pb-6 border-b border-[#E5DEC9]">
          <div className="text-xs font-semibold text-[#9C661F] mb-2">{shortLabel}</div>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#1E2420] mb-3">{pageTitle}</h1>
          <p className="text-base text-[#1E2420] max-w-3xl leading-relaxed mb-3">{pageSummary}</p>
          <p className="text-sm text-[#5C6760] max-w-3xl leading-relaxed">{pageGuidance}</p>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Link
              to={`/categories/${topic.categorySlug}`}
              className="px-4 py-2.5 min-h-[44px] rounded-md bg-[#1F5138] hover:bg-[#173D2A] text-white text-sm font-semibold inline-flex items-center gap-2"
            >
              {lang === 'rw' ? 'Reba Icyiciro Cyose' : 'Browse Full Category'}
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              to="/request"
              className="px-4 py-2.5 min-h-[44px] rounded-md bg-[#F9F5EC] border border-[#E5DEC9] hover:border-[#9C661F] text-[#1E2420] text-sm font-semibold inline-flex items-center"
            >
              {t.nav.requestAction}
            </Link>
          </div>
        </header>

        {/* Health needs & questions addressed */}
        <section className="mb-8 p-5 rounded-lg bg-[#F9F5EC] border border-[#E5DEC9]">
          <h2 className="text-base font-bold text-[#1E2420] mb-3">
            {lang === 'rw' ? 'Ibibazo by’Ubuzima Bikunze Gushakishwa:' : 'Key Wellness Needs Covered in This Guide'}
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#1E2420]">
            {commonSearches.map((need) => (
              <li key={need} className="flex items-start gap-2">
                <span className="text-[#1F5138] font-bold" aria-hidden="true">•</span>
                <span>{need}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Matching Products */}
        <section aria-labelledby="topic-products-heading" className="mb-12">
          <div className="flex items-end justify-between gap-4 mb-5">
            <div>
              <h2 id="topic-products-heading" className="text-2xl font-bold text-[#1E2420]">
                {lang === 'rw' ? 'Ibicuruzwa Bihuye n’Iki Cyiciro' : 'Available N-Nutrition Products'}
              </h2>
              <p className="text-sm text-[#5C6760] mt-1">
                {lang === 'rw'
                  ? 'Ibiciro byose biragaragara mu Mafaranganga y’u Rwanda (RWF). Kanda ku gicuruzwa usome amafoto yose.'
                  : 'Clear RWF prices shown upfront. Open any item to zoom in on full bottle/box labels.'}
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {matchingProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* Topic FAQs */}
        {topic.faqs.length > 0 && (
          <section className="mb-10 pt-8 border-t border-[#E5DEC9]">
            <h2 className="text-2xl font-bold text-[#1E2420] mb-5">
              {lang === 'rw' ? 'Ibibazo Bikunze Kubazwa' : 'Common Questions'}
            </h2>
            <div className="space-y-3">
              {topic.faqs.map((faq) => {
                const q = lang === 'rw' ? faq.question_rw : faq.question_en;
                const a = lang === 'rw' ? faq.answer_rw : faq.answer_en;
                return (
                  <details key={faq.question_en} className="group border border-[#E5DEC9] rounded-lg p-4 bg-white">
                    <summary className="flex items-center justify-between gap-3 cursor-pointer list-none text-sm sm:text-base font-semibold text-[#1E2420]">
                      <span>{q}</span>
                      <ChevronDown className="w-4 h-4 text-[#5C6760] shrink-0 group-open:rotate-180 transition-transform" />
                    </summary>
                    <p className="mt-2.5 pt-2.5 border-t border-[#E5DEC9] text-sm text-[#5C6760] leading-relaxed">
                      {a}
                    </p>
                  </details>
                );
              })}
            </div>
          </section>
        )}

        {/* Medical Notice */}
        <section className="mb-10 p-5 rounded-lg bg-[#F9F5EC] border border-[#E5DEC9]">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-[#9C661F] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h2 className="text-sm font-semibold text-[#1E2420] mb-1">{t.productDetail.medicalNoticeTitle}</h2>
              <p className="text-xs sm:text-sm text-[#5C6760] leading-relaxed">
                {t.productDetail.medicalNoticeBody}
              </p>
            </div>
          </div>
        </section>

        {/* Other Wellness Guides */}
        <section className="pt-8 border-t border-[#E5DEC9]">
          <h2 className="text-xl font-bold text-[#1E2420] mb-4">
            {lang === 'rw' ? 'Izindi Nyoborabuzima' : 'Explore Other Wellness Areas'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {siblingTopics.map((item) => (
              <Link
                key={item.slug}
                to={`/wellness/${item.slug}`}
                className="p-4 rounded-lg border border-[#E5DEC9] bg-white hover:border-[#1F5138] transition-colors"
              >
                <div className="text-xs font-semibold text-[#9C661F] mb-1">
                  {lang === 'rw' ? item.shortLabel_rw : item.shortLabel_en}
                </div>
                <div className="text-sm font-bold text-[#1E2420] line-clamp-2">
                  {lang === 'rw' ? item.title_rw : item.title_en}
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
};
