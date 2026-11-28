import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ChevronDown, ChevronLeft, ChevronRight, Info, Maximize2, X, ZoomIn, ZoomOut } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Faq, Product } from '../types';
import { formatPriceRwf } from '../utils/validation';
import { ProductCard, ProductImage } from '../components/ProductCard';
import { ProductRequestForm } from '../components/ProductRequestForm';
import { SeoHead, getClientSiteOrigin } from '../components/SeoHead';
import { fetchPublicProductDetail, getFallbackProductDetail } from '../utils/publicCatalogClient';
import { buildProductSchema } from '../../shared/seoHelpers';

interface GalleryItem {
  image_url: string;
  alt_text: string;
}

function mergeProductGallery(
  prod: Product | null,
  images?: Array<{ image_url: string; alt_text?: string }>
): GalleryItem[] {
  if (!prod) return [];
  const seen = new Set<string>();
  const merged: GalleryItem[] = [];
  for (const img of images || []) {
    if (img.image_url && !seen.has(img.image_url)) {
      seen.add(img.image_url);
      merged.push({
        image_url: img.image_url,
        alt_text: img.alt_text || prod.name_en,
      });
    }
  }
  if (prod.main_image && !seen.has(prod.main_image)) {
    merged.unshift({
      image_url: prod.main_image,
      alt_text: prod.name_en,
    });
  }
  return merged;
}

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [searchParams] = useSearchParams();
  const { lang, t } = useApp();
  const requestSectionRef = useRef<HTMLElement | null>(null);

  const initialFallback = getFallbackProductDetail(slug || '');
  const [product, setProduct] = useState<Product | null>(initialFallback?.product ?? null);
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>(
    mergeProductGallery(initialFallback?.product ?? null, initialFallback?.images)
  );
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [faqs, setFaqs] = useState<Faq[]>(initialFallback?.faqs ?? []);
  const [related, setRelated] = useState<Product[]>(initialFallback?.relatedProducts ?? []);
  const [loading, setLoading] = useState(!initialFallback);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const syncFallback = getFallbackProductDetail(slug || '');

    setNotFound(false);
    setActiveImageIndex(0);
    setLightboxOpen(false);
    setZoomLevel(1);

    if (syncFallback) {
      setProduct(syncFallback.product);
      setGalleryItems(mergeProductGallery(syncFallback.product, syncFallback.images));
      setFaqs(syncFallback.faqs || []);
      setRelated(syncFallback.relatedProducts || []);
      setLoading(false);
    } else {
      setProduct(null);
      setGalleryItems([]);
      setFaqs([]);
      setRelated([]);
      setLoading(true);
    }

    async function load() {
      try {
        const data = await fetchPublicProductDetail(slug || '');
        if (!cancelled) {
          if (!data) {
            setProduct(null);
            setNotFound(true);
          } else {
            setProduct(data.product);
            setGalleryItems(mergeProductGallery(data.product, data.images));
            setFaqs(data.faqs || []);
            setRelated(data.relatedProducts || []);
          }
        }
      } catch {
        if (!cancelled && !syncFallback) setNotFound(true);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [slug]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxOpen(false);
        setZoomLevel(1);
      } else if (e.key === 'ArrowRight' && galleryItems.length > 1) {
        setActiveImageIndex((idx) => (idx + 1) % galleryItems.length);
        setZoomLevel(1);
      } else if (e.key === 'ArrowLeft' && galleryItems.length > 1) {
        setActiveImageIndex((idx) => (idx - 1 + galleryItems.length) % galleryItems.length);
        setZoomLevel(1);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxOpen, galleryItems.length]);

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
    const origin = getClientSiteOrigin();
    const canonicalUrl = `${origin}/products/${product.slug}`;
    const imageUrls = galleryItems.map((item) => item.image_url);
    const productSchema = buildProductSchema({
      baseUrl: origin,
      canonicalUrl,
      name: product.name_en,
      description: product.short_description_en,
      category: product.category_name_en || '',
      brand: product.manufacturer_info || 'N-Nutrition & Market',
      sku: product.slug,
      priceRwf: product.price_rwf,
      currency: product.currency,
      availabilityStatus: product.availability_status,
      images: imageUrls.length > 0 ? imageUrls : [product.main_image],
    });

    const breadcrumbItems = [
      { '@type': 'ListItem', position: 1, name: 'Home', item: origin },
      { '@type': 'ListItem', position: 2, name: 'Products', item: `${origin}/products` },
    ];
    if (product.category_slug && product.category_name_en) {
      breadcrumbItems.push({
        '@type': 'ListItem',
        position: 3,
        name: product.category_name_en,
        item: `${origin}/categories/${product.category_slug}`,
      });
      breadcrumbItems.push({
        '@type': 'ListItem',
        position: 4,
        name: product.name_en,
        item: canonicalUrl,
      });
    } else {
      breadcrumbItems.push({
        '@type': 'ListItem',
        position: 3,
        name: product.name_en,
        item: canonicalUrl,
      });
    }

    return [
      productSchema,
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbItems,
      },
    ];
  }, [product, galleryItems]);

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

  const activeGalleryItem = galleryItems[activeImageIndex] || {
    image_url: product.main_image,
    alt_text: name,
  };
  const activeImage = activeGalleryItem.image_url;

  const openLightbox = () => {
    setZoomLevel(1);
    setLightboxOpen(true);
  };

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
        ogType="product"
        ogImage={activeImage}
        ogImageAlt={`${name} — ${t.brand}`}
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
              <div className="rounded-xl overflow-hidden bg-white border border-[#E5DEC9]">
                <button
                  type="button"
                  onClick={openLightbox}
                  aria-label={`${t.productDetail.zoomLabel} — ${activeGalleryItem.alt_text || name}`}
                  className="group relative block w-full bg-white p-2 sm:p-4 text-left cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1F5138]"
                >
                  <ProductImage
                    src={activeImage}
                    alt={activeGalleryItem.alt_text || name}
                    className="w-full h-auto max-h-[780px] object-contain mx-auto transition-transform duration-200 group-hover:scale-[1.01]"
                    loading="eager"
                  />
                </button>

                <div className="px-3.5 py-2.5 bg-[#F9F5EC] border-t border-[#E5DEC9] flex flex-wrap items-center justify-between gap-2">
                  <div className="text-xs text-[#5C6760] min-w-0 flex-1">
                    {galleryItems.length > 1 && (
                      <span className="font-semibold text-[#1E2420] mr-1.5">
                        {t.productDetail.photoOf} {activeImageIndex + 1}/{galleryItems.length}:
                      </span>
                    )}
                    <span className="truncate">{activeGalleryItem.alt_text || t.productDetail.zoomHint}</span>
                  </div>
                  <button
                    type="button"
                    onClick={openLightbox}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] rounded-md bg-[#1F5138] hover:bg-[#173D2A] text-white text-xs font-semibold shrink-0 transition-colors"
                  >
                    <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                    {t.productDetail.zoomLabel}
                  </button>
                </div>
              </div>

              {galleryItems.length > 1 && (
                <div className="flex items-center gap-2.5 overflow-x-auto pb-1" role="group" aria-label="Product photos">
                  {galleryItems.map((item, idx) => (
                    <button
                      key={`${item.image_url}-${idx}`}
                      type="button"
                      onClick={() => setActiveImageIndex(idx)}
                      aria-label={`View photo ${idx + 1} of ${name}`}
                      aria-pressed={activeImageIndex === idx}
                      className={`w-20 h-20 shrink-0 rounded-md overflow-hidden bg-white p-1 border-2 transition-colors ${
                        activeImageIndex === idx
                          ? 'border-[#1F5138] ring-1 ring-[#1F5138]/30'
                          : 'border-[#E5DEC9] opacity-85 hover:opacity-100'
                      }`}
                    >
                      <ProductImage
                        src={item.image_url}
                        alt={item.alt_text || `${name} view ${idx + 1}`}
                        className="w-full h-full object-contain"
                      />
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

      {/* High-Resolution Zoom & Read Full Label Lightbox Modal */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeGalleryItem.alt_text || name}
          className="fixed inset-0 z-50 bg-black/90 flex flex-col"
        >
          {/* Top Controls */}
          <div className="px-3 sm:px-5 py-3 bg-[#1E2420] text-white border-b border-white/10 flex flex-wrap items-center justify-between gap-2 shrink-0">
            <div className="min-w-0 flex-1 pr-2">
              <div className="text-sm font-semibold truncate">{name}</div>
              <div className="text-xs text-white/75 truncate">
                {galleryItems.length > 1
                  ? `${t.productDetail.photoOf} ${activeImageIndex + 1}/${galleryItems.length} · `
                  : ''}
                {activeGalleryItem.alt_text}
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => setZoomLevel((z) => Math.max(1, Number((z - 0.5).toFixed(1))))}
                disabled={zoomLevel <= 1}
                aria-label={t.productDetail.zoomOut}
                className="inline-flex items-center justify-center min-w-[40px] min-h-[40px] px-2.5 rounded-md bg-white/10 hover:bg-white/20 disabled:opacity-40 text-xs font-semibold"
              >
                <ZoomOut className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => setZoomLevel(1)}
                className="inline-flex items-center gap-1 min-h-[40px] px-2.5 rounded-md bg-white/10 hover:bg-white/20 text-xs font-semibold whitespace-nowrap"
              >
                <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                {zoomLevel === 1 ? t.productDetail.fitScreen : `${Math.round(zoomLevel * 100)}%`}
              </button>

              <button
                type="button"
                onClick={() => setZoomLevel((z) => Math.min(2.5, Number((z + 0.5).toFixed(1))))}
                disabled={zoomLevel >= 2.5}
                aria-label={t.productDetail.zoomIn}
                className="inline-flex items-center justify-center min-w-[40px] min-h-[40px] px-2.5 rounded-md bg-[#1F5138] hover:bg-[#173D2A] disabled:opacity-40 text-xs font-semibold"
              >
                <ZoomIn className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => {
                  setLightboxOpen(false);
                  setZoomLevel(1);
                }}
                aria-label={t.productDetail.closeLightbox}
                className="inline-flex items-center gap-1 min-h-[40px] px-3 rounded-md bg-white text-[#1E2420] hover:bg-[#F9F5EC] text-xs font-bold ml-1"
              >
                <X className="w-4 h-4" aria-hidden="true" />
                <span className="hidden sm:inline">{t.productDetail.closeLightbox}</span>
              </button>
            </div>
          </div>

          {/* Scrollable Full-Quality Image Viewport */}
          <div
            className={`relative flex-1 min-h-0 overflow-auto p-2 sm:p-6 ${
              zoomLevel === 1 ? 'flex items-center justify-center' : 'block text-center'
            }`}
          >
            {galleryItems.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setActiveImageIndex((idx) => (idx - 1 + galleryItems.length) % galleryItems.length);
                    setZoomLevel(1);
                  }}
                  aria-label="Previous photo"
                  className="fixed left-2 sm:left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-black/70 hover:bg-black text-white border border-white/25 flex items-center justify-center"
                >
                  <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveImageIndex((idx) => (idx + 1) % galleryItems.length);
                    setZoomLevel(1);
                  }}
                  aria-label="Next photo"
                  className="fixed right-2 sm:right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-black/70 hover:bg-black text-white border border-white/25 flex items-center justify-center"
                >
                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                </button>
              </>
            )}

            <img
              src={activeImage}
              alt={activeGalleryItem.alt_text || name}
              referrerPolicy="no-referrer"
              style={
                zoomLevel === 1
                  ? undefined
                  : {
                      width: `${Math.round(zoomLevel * 100)}%`,
                      maxWidth: 'none',
                    }
              }
              className={
                zoomLevel === 1
                  ? 'max-w-full max-h-full w-auto h-auto object-contain rounded bg-white shadow-2xl'
                  : 'inline-block h-auto object-contain rounded bg-white shadow-2xl mx-auto'
              }
            />
          </div>

          {/* Bottom Thumbnail Strip for Multi-Photo Labels */}
          {galleryItems.length > 1 && (
            <div className="px-3 sm:px-5 py-2.5 bg-[#1E2420] border-t border-white/10 flex items-center justify-center gap-2 overflow-x-auto shrink-0">
              {galleryItems.map((item, idx) => (
                <button
                  key={`${item.image_url}-modal-${idx}`}
                  type="button"
                  onClick={() => {
                    setActiveImageIndex(idx);
                    setZoomLevel(1);
                  }}
                  aria-label={`Select photo ${idx + 1}`}
                  className={`w-14 h-14 shrink-0 rounded bg-white p-0.5 border-2 transition-opacity ${
                    activeImageIndex === idx ? 'border-[#6ee7b7] opacity-100' : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={item.image_url} alt={item.alt_text} className="w-full h-full object-contain" />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </>
  );
};
