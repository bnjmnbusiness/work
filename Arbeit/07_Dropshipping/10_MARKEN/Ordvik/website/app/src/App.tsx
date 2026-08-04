import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { CartProvider } from '@/state/cart';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { CartDrawer } from '@/components/CartDrawer';
import { ConsentBar } from '@/components/Consent';
import { NewsletterPopup } from '@/components/Newsletter';
import { ScrollToTop } from '@/components/motion';
import { Home } from '@/pages/Home';
import { ProductPage } from '@/pages/Product';
import { LegalPage } from '@/pages/Legal';
import { NotFound } from '@/pages/NotFound';
import { legalPages, products } from '@/data/site';

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.main
        key={location.pathname}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -16 }}
        transition={{ duration: 0.45, ease: [0.19, 1, 0.22, 1] }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          {products.map((p) => (
            <Route key={p.slug} path={`/${p.slug}`} element={<ProductPage />} />
          ))}
          {legalPages.map((l) => (
            <Route key={l.slug} path={`/${l.slug}`} element={<LegalPage />} />
          ))}
          {/* Alte .html-Adressen bleiben erreichbar (SEO-/Linkbestand) */}
          {products.map((p) => (
            <Route key={`${p.slug}-html`} path={`/${p.slug}.html`} element={<ProductPage />} />
          ))}
          {legalPages.map((l) => (
            <Route key={`${l.slug}-html`} path={`/${l.slug}.html`} element={<LegalPage />} />
          ))}
          <Route path="/index.html" element={<Home />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </motion.main>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <CartProvider>
      <ScrollToTop />
      <Header />
      <AnimatedRoutes />
      <Footer />
      <CartDrawer />
      <NewsletterPopup />
      <ConsentBar />
    </CartProvider>
  );
}
