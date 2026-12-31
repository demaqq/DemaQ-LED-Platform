import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { Language, translations } from '../i18n/translations';
import { safeStorage } from '../lib/safeStorage';
import { whenIdle } from '../lib/idle';
import { parseRoutePath, syncPageToLanguage } from '../lib/seo';
import { sanitizeStockOverrides, type StockOverrides } from '../data/ledModules';

export type Theme = 'dark' | 'light';

interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  t: typeof translations['en'];
  logoUrl: string;
  setLogoUrl: (url: string) => void;
  resetLogo: () => void;
  /** Admin stock / lead-time overrides for catalog modules (siteSettings/moduleStock). */
  stockOverrides: StockOverrides;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Official Logo URL state with persistence
  const [logoUrl, setLogoUrlState] = useState<string>(() => {
    const saved = safeStorage.getItem('demaq_custom_logo');
    // Sanitize any stale local references to the deleted fake png
    if (saved && saved !== '/demaq-official-logo.png') {
      return saved;
    }
    return '';
  });

  const setLogoUrl = (url: string) => {
    setLogoUrlState(url);
    if (url) {
      safeStorage.setItem('demaq_custom_logo', url);
    } else {
      safeStorage.removeItem('demaq_custom_logo');
    }
  };

  const resetLogo = () => {
    setLogoUrlState('');
    safeStorage.removeItem('demaq_custom_logo');
  };

  // 1. Language state with persistence
  const [language, setLanguageState] = useState<Language>(() => {
    // An address such as /am/products names its language; it wins over the saved choice.
    const route = typeof window === 'undefined' ? null : parseRoutePath(window.location.pathname);
    if (route?.explicitLanguage) return route.language;
    const saved = safeStorage.getItem('demaq_language');
    if (saved && ['en', 'am', 'om', 'ti', 'so'].includes(saved)) {
      return saved as Language;
    }
    return 'en';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    safeStorage.setItem('demaq_language', lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = 'ltr';
  };

  // 2. Theme state with persistence and a short transition.
  const [theme, setThemeState] = useState<Theme>(() => {
    const saved = safeStorage.getItem('demaq_theme');
    if (saved === 'light' || saved === 'dark') {
      return saved as Theme;
    }
    return 'dark'; // default to dark cyber-LED aesthetic
  });
  const themeTransitionTimeout = useRef<number | null>(null);

  const setTheme = (newTheme: Theme) => {
    const root = document.documentElement;
    if (themeTransitionTimeout.current !== null) {
      window.clearTimeout(themeTransitionTimeout.current);
    }
    root.classList.add('theme-switching');
    if (newTheme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
      root.style.colorScheme = 'dark';
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
      root.style.colorScheme = 'light';
    }
    root.setAttribute('data-theme', newTheme);
    setThemeState(newTheme);
    safeStorage.setItem('demaq_theme', newTheme);
    themeTransitionTimeout.current = window.setTimeout(() => {
      root.classList.remove('theme-switching');
      themeTransitionTimeout.current = null;
    }, 100);
  };

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
  };

  // Initial sync on mount
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
      root.style.colorScheme = 'dark';
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
      root.style.colorScheme = 'light';
    }
    root.setAttribute('data-theme', theme);
  }, []);

  const [stockOverrides, setStockOverrides] = useState<StockOverrides>({});

  useEffect(() => {
    let active = true;
    let unsubscribe = () => {};
    void whenIdle().then(() => import('../lib/firebase')).then(({ db, doc, onSnapshot }) => {
      if (!active) return;
      const unsubscribeStock = onSnapshot(doc(db, 'siteSettings', 'moduleStock'), snapshot => {
        setStockOverrides(snapshot.exists() ? sanitizeStockOverrides(snapshot.get('overrides')) : {});
      }, error => console.warn('Module stock settings are unavailable:', error));
      const unsubscribeBrand = onSnapshot(doc(db, 'siteSettings', 'brand'), snapshot => {
        if (!snapshot.exists()) return;
        const savedLogo = snapshot.get('logoUrl');
        if (typeof savedLogo === 'string') {
          setLogoUrlState(savedLogo);
          safeStorage.setItem('demaq_custom_logo', savedLogo);
        } else {
          setLogoUrlState('');
          safeStorage.removeItem('demaq_custom_logo');
        }
      }, error => console.error('Unable to load public brand settings:', error));
      unsubscribe = () => { unsubscribeBrand(); unsubscribeStock(); };
    }).catch(error => console.warn('Public brand settings are unavailable:', error));
    return () => { active = false; unsubscribe(); };
  }, []);

  // Sync lang attribute
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = 'ltr';
    safeStorage.setItem('demaq_language', language);
    syncPageToLanguage(language);
  }, [language]);

  const currentTranslations = translations[language];

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        theme,
        setTheme,
        toggleTheme,
        t: currentTranslations,
        logoUrl,
        setLogoUrl,
        resetLogo,
        stockOverrides
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = (): AppContextType => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
