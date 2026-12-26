import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { CartDrawer } from './components/cart/CartDrawer';
import { ErrorBoundary } from './components/layout/ErrorBoundary';
import { AmbientBackground } from './components/ui/AmbientBackground';
import { PerfumeCursor } from './components/cursor/PerfumeCursor';
import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { InspiredPopup } from './components/layout/InspiredPopup';
import { ScrollToTop } from './components/layout/ScrollToTop';
import { SiteLoader } from './components/layout/SiteLoader';
import { OrderPanel } from './components/order/OrderPanel';
import { RouteFallback } from './components/ui/RouteFallback';
import { ToastProvider } from './components/ui/Toast';
import { CartProvider } from './features/cart/CartContext';
import { OrderProvider } from './features/order/OrderContext';
import Home from './pages/Home';

const Shop = lazy(() => import('./pages/Shop'));
const AttarDetail = lazy(() => import('./pages/AttarDetail'));
const Combos = lazy(() => import('./pages/Combos'));
const Inspired = lazy(() => import('./pages/Inspired'));
const Story = lazy(() => import('./pages/Story'));
const Delivery = lazy(() => import('./pages/Delivery'));
const Faq = lazy(() => import('./pages/Faq'));
const Contact = lazy(() => import('./pages/Contact'));
const Checkout = lazy(() => import('./pages/Checkout'));
const Confirmation = lazy(() => import('./pages/Confirmation'));
const Privacy = lazy(() => import('./pages/Privacy'));
const NotFound = lazy(() => import('./pages/NotFound'));

export default function App() {
  const { pathname } = useLocation();

  return (
    <ToastProvider>
      <CartProvider>
        <OrderProvider>
          <SiteLoader />
        <ScrollToTop />
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:bg-forest focus:px-4 focus:py-3 focus:text-[13px] focus:font-semibold focus:text-paper"
          >
            Skip to content
          </a>

          <AmbientBackground />
          <div className="relative z-[1] flex min-h-screen flex-col">
            <Header />
            <main id="main" className="flex-1">
              <ErrorBoundary resetKey={pathname}>
              <Suspense fallback={<RouteFallback />}>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/shop" element={<Shop />} />
                  <Route path="/attar/:slug" element={<AttarDetail />} />
                  <Route path="/combos" element={<Combos />} />
                  <Route path="/inspired" element={<Inspired />} />
                  <Route path="/story" element={<Story />} />
                  <Route path="/delivery" element={<Delivery />} />
                  <Route path="/faq" element={<Faq />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/checkout" element={<Checkout />} />
                  <Route path="/order/confirmation" element={<Confirmation />} />
                  <Route path="/privacy" element={<Privacy />} />

                  <Route path="/packages" element={<Navigate to="/combos" replace />} />
                  <Route path="/about" element={<Navigate to="/story" replace />} />
                  <Route path="/policy" element={<Navigate to="/delivery" replace />} />
                  <Route path="/attars/:slug" element={<RedirectAttar />} />

                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
              </ErrorBoundary>
            </main>
            <Footer />
          </div>

          <CartDrawer />
          <InspiredPopup />
          <OrderPanel />
          <PerfumeCursor />
        </OrderProvider>
      </CartProvider>
    </ToastProvider>
  );
}

function RedirectAttar() {
  const { slug } = useParams();
  return <Navigate to={slug ? `/attar/${slug}` : '/shop'} replace />;
}
