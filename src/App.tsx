import { Suspense, lazy, useEffect, useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { useDocumentMeta } from './hooks/useDocumentMeta';
import { isCookiesPath, parseRoute, projectPath } from './routing';
import { CookieConsentBanner } from './analytics/CookieConsentBanner';
import { usePageTracking } from './analytics/usePageTracking';
import { Backdrop } from './components/Backdrop';
import { Cursor } from './components/Cursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Stack } from './components/Stack';
import { Projects } from './components/Projects';
import { Contact } from './components/Contact';
import { CookiePolicyPage } from './components/CookiePolicyPage';
import { Footer } from './components/Footer';

const ProjectDetail = lazy(() =>
  import('./components/ProjectDetail').then((m) => ({ default: m.ProjectDetail })),
);

function SkipLink() {
  const { t } = useApp();
  return (
    <a href="#main" className="skip-link">
      {t.nav.skip}
    </a>
  );
}

function SeoManager() {
  useDocumentMeta();
  return null;
}

function PageTracker() {
  usePageTracking();
  return null;
}

function Main() {
  const { pathname } = useApp();
  if (isCookiesPath(pathname)) return <CookiePolicyPage />;
  return (
    <main id="main">
      <Hero />
      <About />
      <Stack />
      <Projects />
      <Contact />
    </main>
  );
}

// Code-split the case-study view: the chunk (diagrams, inspector, playground)
// is only fetched the first time a project route is opened. Once mounted it
// stays mounted so the AnimatePresence exit animation still plays.
function LazyProjectDetail() {
  const { pathname } = useApp();
  const isProjectRoute = parseRoute(pathname).slug !== null;
  const [mounted, setMounted] = useState(isProjectRoute);

  useEffect(() => {
    if (isProjectRoute) setMounted(true);
  }, [isProjectRoute]);

  if (!mounted) return null;
  return (
    <Suspense fallback={null}>
      <ProjectDetail />
    </Suspense>
  );
}

function RouterEffects() {
  const { pathname, navigate } = useApp();

  // Legacy `#project/<slug>` links → real `/projects/<slug>` paths
  useEffect(() => {
    const legacy = window.location.hash.match(/^#project\/(.+)$/);
    if (legacy) {
      navigate(projectPath(legacy[1], parseRoute(window.location.pathname).locale));
    }
  }, [navigate]);

  // SPA navigation: intercept same-origin <a> clicks and route them client-side
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }
      const a = (e.target as HTMLElement).closest('a');
      if (!a || a.target === '_blank' || a.hasAttribute('download')) return;
      const href = a.getAttribute('href');
      if (!href || href.startsWith('#')) {
        // pure hash link — let the browser handle it natively
        if (href) return;
      }
      const url = new URL(href ?? '', window.location.href);
      if (url.origin !== window.location.origin) return;
      e.preventDefault();
      const to = url.pathname + url.search + url.hash;
      if (url.pathname === window.location.pathname && url.search === window.location.search) {
        if (url.hash && url.hash !== window.location.hash) {
          history.pushState(null, '', to);
          const id = decodeURIComponent(url.hash.slice(1));
          requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
        }
        return;
      }
      navigate(to);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [navigate]);

  // Scroll to the hash target (or top) whenever the path changes
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    requestAnimationFrame(() => {
      if (id) document.getElementById(id)?.scrollIntoView();
      else window.scrollTo(0, 0);
    });
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <AppProvider>
      <RouterEffects />
      <PageTracker />
      <SeoManager />
      <SkipLink />
      <Backdrop />
      <Cursor />
      <Navbar />
      <Main />
      <LazyProjectDetail />
      <Footer />
      <CookieConsentBanner />
    </AppProvider>
  );
}
