'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { getContent } from './content';

const LangCtx = createContext(null);

export function useLang() {
  const ctx = useContext(LangCtx);
  if (!ctx) throw new Error('useLang must be used inside Providers');
  return ctx;
}

export default function Providers({ children }) {
  const [lang, setLang] = useState('en');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let stored = null;
    try {
      stored = localStorage.getItem('ns-lang');
    } catch {
      stored = null;
    }
    const attr = document.documentElement.getAttribute('data-lang');
    const initial = stored === 'ar' || stored === 'en' ? stored : attr === 'ar' ? 'ar' : 'en';
    setLang(initial);
    setReady(true);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    root.setAttribute('data-lang', lang);
    try {
      localStorage.setItem('ns-lang', lang);
    } catch {
      /* private mode */
    }
  }, [lang]);

  useEffect(() => {
    if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) return;
    const base = process.env.NEXT_PUBLIC_BASE_PATH || '';
    const register = () => {
      navigator.serviceWorker.register(`${base}/sw.js`, { scope: `${base}/` }).catch(() => {});
    };
    if (document.readyState === 'complete') register();
    else window.addEventListener('load', register, { once: true });
  }, []);

  const toggle = useCallback(() => setLang((prev) => (prev === 'ar' ? 'en' : 'ar')), []);
  const t = useMemo(() => getContent(lang), [lang]);
  const value = useMemo(
    () => ({ lang, setLang, toggle, t, ready, dir: lang === 'ar' ? 'rtl' : 'ltr', isAr: lang === 'ar' }),
    [lang, toggle, t, ready]
  );

  return <LangCtx.Provider value={value}>{children}</LangCtx.Provider>;
}
