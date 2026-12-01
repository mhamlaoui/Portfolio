import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { content } from './data/content.js';

const STORAGE_KEY = 'portfolio-language';
const LangContext = createContext(null);

function initialLang() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    // Only accept known values: never trust what comes back from storage.
    if (saved && saved.expires > Date.now() && saved.value in content) return saved.value;
    localStorage.removeItem(STORAGE_KEY);
  } catch { /* storage blocked or corrupted: fall back to the browser language */ }
  return (navigator.language || 'fr').toLowerCase().startsWith('fr') ? 'fr' : 'en';
}

export function LangProvider({ children }) {
  const [lang, setLangState] = useState(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo(() => ({
    lang,
    t: content[lang],
    setLang(next) {
      if (!(next in content)) return;
      setLangState(next);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ value: next, expires: Date.now() + 180 * 86400000 }));
      } catch { /* preference still applies to this visit */ }
    }
  }), [lang]);

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
}
