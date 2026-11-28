import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ChevronDown, Info } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Faq, Product } from '../types';
import { formatPriceRwf } from '../utils/validation';
import { ProductCard, ProductImage } from '../components/ProductCard';
import { ProductRequestForm } from '../components/ProductRequestForm';
import { SeoHead } from '../components/SeoHead';
import { fetchPublicProductDetail } from '../utils/publicCatalogClient';

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [searchParams] = useSearchParams();
  const { lang, t } = useApp();
  const requestSectionRef = useRef<HTMLElement | null>(null);

  const [product, setProduct] = useState<Product | null>(null);
  const [galleryUrls, setGalleryUrls] = useState<string[]>([]);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [faqs, setFaqs] = useState<Faq[]>([]);
  const [related, setRelated] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setLoading(true);
      setNotFound(false);
      setActiveImageIndex(0);
      try {
        const data = await fetchPublicProductDetail(slug || '');
        if (!cancelled) {
          if (!data) {
            setNotFound(true);
          } else {
            setProduct(data.product);
            const merged = Array.from(
              new Set([data.product.main_image, ...(data.images || []).map((i) => i.image_url)].filter(Boolean))
            );
            setGalleryUrls(merged);
            setFaqs(data.faqs || []);
            setRelated(data.relatedProducts || []);
          }
        }
      } catch {
        if (!cancelled) setNotFound(true);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [slug]);

  const wantsRequestFocus = searchParams.get('action') === 'request';
  useEffect(() => {
    if (!loading && product && (wantsRequestFocus || window.location.hash === '#request-form')) {
      const frame = requestAnimationFrame(() => {
        requestSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        document.getElementById('req-name')?.focus({ preventScroll: true });
      });
      return () => cancelAnimationFrame(frame);
    }
  }, [loading, product, wantsRequestFocus]);

  const structuredProductData = useMemo(() => {
    if (!product) return [];
    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    const canonicalUrl = `${origin}/products/${product.slug}`;
    const absoluteImages = galleryUrls.map((img) => (img.startsWith('http') ? img : `${origin}${img}`));
    const schema: Record<string, unknown> = {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.name_en,
      description: product.short_description_en,
      category: product.category_name_en || '',
      url: canonicalUrl,
    };
    if (absoluteImages.length > 0) {
      schema.image = absoluteImages.length === 1 ? absoluteImages[0] : absoluteImages;
    }
    if (product.price_rwf !== null && product.price_rwf !== undefined) {
      schema.offers = {
        '@type': 'Offer',
        price: String(product.price_rwf),
        priceCurrency: product.currency || 'RWF',
        availability:
          product.availability_status === 'available'
            ? 'https://schema.org/InStock'
            : 'https://schema.org/PreOrder',
        url: canonicalUrl,
      };
    }
    return [
      schema,
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: origin },
          { '@type': 'ListItem', position: 2, name: 'Products', item: `${origin}/products` },
          { '@type': 'ListItem', position: 3, name: product.name_en, item: canonicalUrl },
        ],
      },
    ];
  }, [product, galleryUrls]);

  if (loading) {
    return (
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12">
        <div className="h-96 rounded-lg bg-[#F9F5EC] animate-pulse border border-[#E5DEC9]" />
      </div>
    );
  }

  if (notFound || !product) {
    return (
      <>
        <SeoHead title="Product Not Found | NN Market Rwanda" description="Requested product could not be found." noIndex />
        <div className="max-w-[700px] mx-auto px-4 sm:px-6 py-16 text-center">
          <h1 className="text-2xl sm:text-3xl font-bold text-[#1E2420] mb-3">{t.productDetail.notFoundTitle}</h1>
          <p className="text-base text-[#5C6760] mb-6">{t.productDetail.notFoundBody}</p>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-md bg-[#1F5138] text-white text-sm font-semibold"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            {t.productDetail.backToCatalog}
          </Link>
        </div>
      </>
    );
  }

  const name = lang === 'rw' && product.name_rw ? product.name_rw : product.name_en;
  const shortDesc =
    lang === 'rw' && product.short_description_rw ? product.short_description_rw : product.short_description_en;
  const fullDesc =
    lang === 'rw' && product.full_description_rw ? product.full_description_rw : product.full_description_en;
  const ingredients =
    lang === 'rw' && product.ingredients_rw ? product.ingredients_rw : product.ingredients_en;
  const categoryName =
    lang === 'rw' && product.category_name_rw ? product.category_name_rw : product.category_name_en || '';

  const classMap = t.catalog.classification as Record<string, string>;
  const availMap = t.catalog.availability as Record<string, string>;
  const verifMap = t.catalog.verification as Record<string, string>;

  const activeImage = galleryUrls[activeImageIndex] || product.main_image;

  const scrollToForm = () => {
    requestSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    const nameInput = document.getElementById('req-name');
    nameInput?.focus({ preventScroll: true });
  };

  return (
    <>
      <SeoHead
        title={product.seo_title || `${name} | NN Market Rwanda`}
        description={product.seo_description || shortDesc}
        structuredData={structuredProductData}
      />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="text-xs text-[#5C6760] mb-6 flex flex-wrap items-center gap-2">
          <Link to="/" className="hover:text-[#1F5138]">
            {t.nav.home}
          </Link>
          <span aria-hidden="true">/</span>
          <Link to="/products" className="hover:text-[#1F5138]">
            {t.nav.products}
          </Link>
          {product.category_slug && (
            <>
              <span aria-hidden="true">/</span>
              <Link to={`/categories/${product.category_slug}`} className="hover:text-[#1F5138]">
                {categoryName}
              </Link>
            </>
          )}
          <span aria-hidden="true">/</span>
          <span className="text-[#1E2420] font-medium">{name}</span>
        </nav>

        {/* Contiguous Product Showcase + Request Module */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Product Image Gallery & Full Specs */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <div className="aspect-[4/3] rounded-lg overflow-hidden bg-[#F9F5EC] border border-[#E5DEC9]">
                <ProductImage src={activeImage} alt={name} loading="eager" />
              </div>

              {galleryUrls.length > 1 && (
                <div className="flex items-center gap-2.5 overflow-x-auto pb-1" role="group" aria-label="Product photos">
                  {galleryUrls.map((imgUrl, idx) => (
                    <button
                      key={`${imgUrl}-${idx}`}
                      type="button"
                      onClick={() => setActiveImageIndex(idx)}
                      aria-label={`View photo ${idx + 1} of ${name}`}
                      aria-pressed={activeImageIndex === idx}
                      className={`w-20 h-16 shrink-0 rounded-md overflow-hidden border-2 transition-colors ${
                        activeImageIndex === idx
                          ? 'border-[#1F5138]'
                          : 'border-[#E5DEC9] opacity-80 hover:opacity-100'
                      }`}
                    >
                      <ProductImage src={imgUrl} alt={`${name} view ${idx + 1}`} />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div>
              <div className="text-xs font-medium text-[#9C661F] mb-1.5">
                {categoryName} · {classMap[product.classification] || product.classification}
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold text-[#1E2420] mb-3">{name}</h1>
              <div className="inline-flex items-baseline gap-2.5 px-4 py-2.5 rounded-lg bg-[#EEF5F0] border border-[#1F5138]/25 mb-4">
                <span className="text-xs font-semibold uppercase tracking-wide text-[#5C6760]">
                  {t.productDetail.priceLabel}:
                </span>
                <span className="text-2xl font-bold text-[#1F5138] tabular-nums">
                  {formatPriceRwf(product.price_rwf, product.currency, lang)}
                </span>
              </div>
              <p className="text-base text-[#1E2420] leading-relaxed mb-5">{shortDesc}</p>

              <div className="mb-6">
                <button
                  type="button"
                  onClick={scrollToForm}
                  className="inline-flex items-center justify-center w-full sm:w-auto min-h-[48px] px-7 py-3.5 text-base font-semibold text-white bg-[#1F5138] hover:bg-[#173D2A] rounded-md transition-colors"
                >
                  {t.productDetail.requestButton}
                </button>
              </div>

              <p className="text-sm sm:text-base text-[#5C6760] leading-relaxed whitespace-pre-line">{fullDesc}</p>
            </div>

            {/* Specifications Table */}
            <section className="border-t border-[#E5DEC9] pt-6">
              <h2 className="text-lg font-semibold text-[#1E2420] mb-4">{t.productDetail.specsTitle}</h2>
              <dl className="divide-y divide-[#E5DEC9] border border-[#E5DEC9] rounded-lg bg-white">
                <div className="px-4 py-3 flex flex-col sm:flex-row sm:justify-between gap-1 text-sm">
                  <dt className="text-[#5C6760]">{t.productDetail.priceLabel}</dt>
                  <dd className="font-bold text-[#1F5138] tabular-nums">
                    {formatPriceRwf(product.price_rwf, product.currency, lang)}
                  </dd>
                </div>
                <div className="px-4 py-3 flex flex-col sm:flex-row sm:justify-between gap-1 text-sm">
                  <dt className="text-[#5C6760]">{t.productDetail.classificationLabel}</dt>
                  <dd className="font-medium text-[#1E2420]">
                    {classMap[product.classification] || product.classification}
                  </dd>
                </div>
                <div className="px-4 py-3 flex flex-col sm:flex-row sm:justify-between gap-1 text-sm">
                  <dt className="text-[#5C6760]">{t.productDetail.quantityLabel}</dt>
                  <dd className="font-medium text-[#1E2420]">{product.quantity_label || '—'}</dd>
                </div>
                <div className="px-4 py-3 flex flex-col sm:flex-row sm:justify-between gap-1 text-sm">
                  <dt className="text-[#5C6760]">{t.productDetail.availabilityLabel}</dt>
                  <dd className="font-medium text-[#1F5138]">
                    {availMap[product.availability_status] || product.availability_status}
                  </dd>
                </div>
                <div className="px-4 py-3 flex flex-col sm:flex-row sm:justify-between gap-1 text-sm">
                  <dt className="text-[#5C6760]">{t.productDetail.manufacturerLabel}</dt>
                  <dd className="font-medium text-[#1E2420]">{product.manufacturer_info || '—'}</dd>
                </div>
                <div className="px-4 py-3 flex flex-col sm:flex-row sm:justify-between gap-1 text-sm">
                  <dt className="text-[#5C6760]">{t.productDetail.verificationLabel}</dt>
                  <dd className="font-medium text-[#9C661F]">
                    {verifMap[product.verification_status] || product.verification_status}
                  </dd>
                </div>
              </dl>
            </section>

            {ingredients && (
              <section className="border-t border-[#E5DEC9] pt-6">
                <h2 className="text-lg font-semibold text-[#1E2420] mb-2">{t.productDetail.ingredientsTitle}</h2>
                <p className="text-sm text-[#5C6760] leading-relaxed">{ingredients}</p>
              </section>
            )}

            {/* Health & Medical Safeguard Notice */}
            <section className="p-5 rounded-lg bg-[#F9F5EC] border border-[#E5DEC9]">
              <div className="flex items-start gap-3">
                <Info className="w-5 h-5 text-[#9C661F] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h2 className="text-sm font-semibold text-[#1E2420] mb-1">
                    {t.productDetail.medicalNoticeTitle}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#5C6760] leading-relaxed">
                    {t.productDetail.medicalNoticeBody}
                  </p>
                </div>
              </div>
            </section>
          </div>

          {/* Right: Prominent Request CTA & Attached Product Request Form */}
          <aside id="request-form" ref={requestSectionRef} className="lg:col-span-5 lg:sticky lg:top-24 scroll-mt-24">
            <div className="border border-[#E5DEC9] rounded-lg p-6 bg-white">
              <div className="mb-5 pb-4 border-b border-[#E5DEC9]">
                <h2 className="text-xl font-bold text-[#1E2420]">{t.productDetail.requestButton}</h2>
                <p className="text-sm text-[#5C6760] mt-1">
                  {lang === 'rw'
                    ? 'Uzuza amazina yawe na nimero ya telefone maze uhabwe ubufasha kuri WhatsApp.'
                    : 'Enter your name and phone number below to record your request and unlock WhatsApp assistance.'}
                </p>
              </div>
              <ProductRequestForm attachedProduct={product} />
            </div>
          </aside>
        </div>

        {/* Product FAQs */}
        {faqs.length > 0 && (
          <section className="mt-16 pt-10 border-t border-[#E5DEC9]">
            <h2 className="text-2xl font-bold text-[#1E2420] mb-6">{t.productDetail.faqsTitle}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {faqs.map((faq) => {
                const q = lang === 'rw' && faq.question_rw ? faq.question_rw : faq.question_en;
                const a = lang === 'rw' && faq.answer_rw ? faq.answer_rw : faq.answer_en;
                return (
                  <details key={faq.id} className="group border border-[#E5DEC9] rounded-lg p-4 bg-white">
                    <summary className="flex items-center justify-between gap-3 cursor-pointer list-none text-sm font-semibold text-[#1E2420]">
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

        {/* Related Products */}
        {related.length > 0 && (
          <section className="mt-16 pt-10 border-t border-[#E5DEC9]">
            <h2 className="text-2xl font-bold text-[#1E2420] mb-6">{t.productDetail.relatedTitle}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
};
