import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { translations, type Lang, type Translations } from '../i18n';
import { localizePath, parseRoute } from '../routing';

type Theme = 'dark' | 'light';

interface AppState {
  lang: Lang;
  t: Translations;
  pathname: string;
  navigate: (to: string) => void;
  setLang: (l: Lang) => void;
  toggleLang: () => void;
  theme: Theme;
  toggleTheme: () => void;
}

const AppContext = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [pathname, setPathname] = useState(() => window.location.pathname);
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('ezga-theme');
    return saved === 'light' ? 'light' : 'dark';
  });

  useEffect(() => {
    const onPop = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const route = parseRoute(pathname);
  const lang = route.locale;

  useEffect(() => {
    document.documentElement.classList.remove('dark', 'light');
    document.documentElement.classList.add(theme);
    document.documentElement.lang = lang;
    const themeColor = document.querySelector('meta[name="theme-color"]');
    themeColor?.setAttribute('content', theme === 'dark' ? '#0a0a0c' : '#f6f6f3');
    localStorage.setItem('ezga-theme', theme);
  }, [theme, lang]);

  const navigate = useCallback((to: string) => {
    history.pushState(null, '', to);
    setPathname(window.location.pathname);
  }, []);

  const setLang = useCallback(
    (l: Lang) => {
      navigate(localizePath(route.basePath, l) + window.location.hash);
    },
    [navigate, route.basePath],
  );
  const toggleLang = useCallback(
    () => setLang(lang === 'es' ? 'en' : 'es'),
    [setLang, lang],
  );
  const toggleTheme = useCallback(() => setTheme((th) => (th === 'dark' ? 'light' : 'dark')), []);

  return (
    <AppContext.Provider
      value={{ lang, t: translations[lang], pathname, navigate, setLang, toggleLang, theme, toggleTheme }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
