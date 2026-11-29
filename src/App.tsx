import React, { useEffect } from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { JoinHubPage } from './pages/JoinPages';
import { JoinConfirmedPage, RequestConfirmedPage } from './pages/ConfirmationPages';
import { AboutPage, FaqPage, LegalPage, RequestAndContactPage } from './pages/StaticAndInfoPages';
import { WellnessGuidePage } from './pages/WellnessGuidePage';
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';
import { SeoHead } from './components/SeoHead';

const ScrollToTopAndTrack: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });

    if (
      pathname.startsWith('/admin') ||
      pathname === '/request/confirmed' ||
      pathname === '/join/confirmed'
    ) {
      return;
    }

    const isProductDetail = pathname.startsWith('/products/') && pathname.length > '/products/'.length;
    const productSlug = isProductDetail ? pathname.slice('/products/'.length) : undefined;

    fetch('/api/public/analytics/view', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        eventType: isProductDetail ? 'product_view' : 'page_view',
        path: pathname,
        productSlug,
      }),
    }).catch(() => {
      // non-blocking anonymous view counter
    });
  }, [pathname]);
  return null;
};

const NotFoundPage: React.FC = () => (
  <>
    <SeoHead title="Page Not Found | NN Market Rwanda" description="Requested page could not be found." noIndex />
    <div className="max-w-[640px] mx-auto px-4 sm:px-6 py-20 text-center">
      <h1 className="text-3xl font-bold text-[#1E2420] mb-3">Page Not Found</h1>
      <p className="text-base text-[#5C6760] mb-6">
        The page you are looking for is unavailable or has moved.
      </p>
      <div className="flex justify-center gap-3">
        <Link
          to="/"
          className="px-5 py-3 min-h-[44px] rounded-md bg-[#1F5138] text-white text-sm font-semibold"
        >
          Back to Home
        </Link>
        <Link
          to="/products"
          className="px-5 py-3 min-h-[44px] rounded-md bg-[#F9F5EC] border border-[#E5DEC9] text-[#1E2420] text-sm font-semibold"
        >
          Browse Products
        </Link>
      </div>
    </div>
  </>
);

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <ScrollToTopAndTrack />
        <Routes>
          <Route path="/admin/*" element={<AdminDashboardPage />} />
          <Route
            path="*"
            element={
              <Layout>
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/products" element={<ProductsPage />} />
                  <Route path="/categories/:categorySlug" element={<ProductsPage />} />
                  <Route path="/products/:slug" element={<ProductDetailPage />} />
                  <Route path="/wellness" element={<WellnessGuidePage />} />
                  <Route path="/wellness/:topicSlug" element={<WellnessGuidePage />} />
                  <Route path="/join" element={<JoinHubPage section="overview" />} />
                  <Route path="/join/requirements" element={<JoinHubPage section="requirements" />} />
                  <Route path="/join/how-it-works" element={<JoinHubPage section="how-it-works" />} />
                  <Route path="/join/confirmed" element={<JoinConfirmedPage />} />
                  <Route path="/faq" element={<FaqPage />} />
                  <Route path="/about" element={<AboutPage />} />
                  <Route path="/request" element={<RequestAndContactPage mode="request" />} />
                  <Route path="/request/confirmed" element={<RequestConfirmedPage />} />
                  <Route path="/contact" element={<RequestAndContactPage mode="contact" />} />
                  <Route path="/privacy-policy" element={<LegalPage type="privacy" />} />
                  <Route path="/terms" element={<LegalPage type="terms" />} />
                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </Layout>
            }
          />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
