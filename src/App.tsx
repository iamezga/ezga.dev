import { useEffect } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { useDocumentMeta } from './hooks/useDocumentMeta';
import { parseRoute, projectPath } from './routing';
import { Backdrop } from './components/Backdrop';
import { Cursor } from './components/Cursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Stack } from './components/Stack';
import { Projects } from './components/Projects';
import { ProjectDetail } from './components/ProjectDetail';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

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
      <SeoManager />
      <SkipLink />
      <Backdrop />
      <Cursor />
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Stack />
        <Projects />
        <Contact />
      </main>
      <ProjectDetail />
      <Footer />
    </AppProvider>
  );
}
