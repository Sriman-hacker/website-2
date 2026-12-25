import { AnimatePresence, motion } from 'framer-motion';
import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { ScrollProgressLine } from './components/layout/ScrollProgressLine';
import { initDesktopLenis, prefersReducedMotion, scrollToIdOrTop, ScrollTrigger } from './lib/motion';

const HomeRoute = lazy(() => import('./routes/HomeRoute'));
const PublicationsRoute = lazy(() => import('./routes/PublicationsRoute'));
const ArchiveRoute = lazy(() => import('./routes/ArchiveRoute'));
const CvRoute = lazy(() => import('./routes/CvRoute'));
const NotFoundRoute = lazy(() => import('./routes/NotFoundRoute'));

function AppShell() {
  const location = useLocation();

  useEffect(() => initDesktopLenis(), []);

  return (
    <>
      <ScrollProgressLine />
      <Header />
      <AnimatePresence
        mode="wait"
        onExitComplete={() => {
          scrollToIdOrTop(0, true);
          ScrollTrigger.refresh();
        }}
      >
        <motion.main
          key={location.pathname}
          id="main"
          initial={prefersReducedMotion ? false : { opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: -10 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <Suspense
            fallback={
              <div className="surface-dark" style={{ minHeight: '105svh' }} aria-busy="true" />
            }
          >
            <Routes location={location}>
              <Route path="/" element={<HomeRoute />} />
              <Route path="/publications" element={<PublicationsRoute />} />
              <Route path="/archive" element={<ArchiveRoute />} />
              <Route path="/cv" element={<CvRoute />} />
              <Route path="*" element={<NotFoundRoute />} />
            </Routes>
          </Suspense>
        </motion.main>
      </AnimatePresence>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
