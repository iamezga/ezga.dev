import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { translations, type Lang, type Translations } from '../i18n';

type Theme = 'dark' | 'light';

interface AppState {
  lang: Lang;
  t: Translations;
  setLang: (l: Lang) => void;
  toggleLang: () => void;
  theme: Theme;
  toggleTheme: () => void;
}

const AppContext = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    const saved = localStorage.getItem('ezga-lang');
    return saved === 'en' ? 'en' : 'es';
  });
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('ezga-theme');
    return saved === 'light' ? 'light' : 'dark';
  });

  useEffect(() => {
    document.documentElement.classList.remove('dark', 'light');
    document.documentElement.classList.add(theme);
    document.documentElement.lang = lang;
    const themeColor = document.querySelector('meta[name="theme-color"]');
    themeColor?.setAttribute('content', theme === 'dark' ? '#0a0a0c' : '#f6f6f3');
    localStorage.setItem('ezga-theme', theme);
    localStorage.setItem('ezga-lang', lang);
  }, [theme, lang]);

  const setLang = useCallback((l: Lang) => setLangState(l), []);
  const toggleLang = useCallback(() => setLangState((l) => (l === 'es' ? 'en' : 'es')), []);
  const toggleTheme = useCallback(() => setTheme((th) => (th === 'dark' ? 'light' : 'dark')), []);

  return (
    <AppContext.Provider
      value={{ lang, t: translations[lang], setLang, toggleLang, theme, toggleTheme }}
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
