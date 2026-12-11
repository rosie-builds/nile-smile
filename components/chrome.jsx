'use client';

import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useLang } from '../lib/providers';
import { BASE, clinic } from '../lib/content';
import { Icon } from './ui';

const NAV_KEYS = ['services', 'journey', 'results', 'team', 'pricing', 'faq', 'contact'];
const NAV_HREF = {
  services: '#services',
  journey: '#journey',
  results: '#results',
  team: '#team',
  pricing: '#pricing',
  faq: '#faq',
  contact: '#contact',
};

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  return <motion.div className="scroll-bar" style={{ scaleX }} aria-hidden="true" />;
}

export function Header() {
  const { t, lang, toggle } = useLang();
  const [stuck, setStuck] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const close = () => setOpen(false);
    window.addEventListener('resize', close);
    return () => window.removeEventListener('resize', close);
  }, [open]);

  return (
    <>
      <a className="skip-link" href="#main">
        {lang === 'ar' ? 'تخطَّ للمحتوى' : 'Skip to content'}
      </a>
      <header className="hdr" data-stuck={stuck}>
        <div className="wrap hdr-in">
          <Link href="/" className="brand" aria-label="Nile Smile">
            <span className="brand-mark">
              <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
                <path d="M12 6.2c1.6-1.5 3.3-2 4.8-1.4 2 .8 2.7 3 2.3 5.4-.4 2.6-1.7 5-2.4 7.2-.3 1-.6 2.1-1.4 2.1-.9 0-1-1.4-1.3-2.9-.2-1.2-.5-2.3-2-2.3s-1.8 1.1-2 2.3c-.3 1.5-.4 2.9-1.3 2.9-.8 0-1.1-1.1-1.4-2.1-.7-2.2-2-4.6-2.4-7.2-.4-2.4.3-4.6 2.3-5.4 1.5-.6 3.2-.1 4.8 1.4z" />
              </svg>
            </span>
            <span className="brand-txt">
              <span className="brand-name">{lang === 'ar' ? 'نايل سمايل' : 'Nile Smile'}</span>
              <span className="brand-sub">{lang === 'ar' ? 'ستوديو أسنان · الزمالك' : 'Dental studio · Zamalek'}</span>
            </span>
          </Link>

          <nav className="nav" aria-label={lang === 'ar' ? 'التنقل' : 'Primary'}>
            {NAV_KEYS.map((key) => (
              <a key={key} href={NAV_HREF[key]}>
                {t.nav[key]}
              </a>
            ))}
          </nav>

          <div className="hdr-actions">
            <button type="button" className="lang-btn" onClick={toggle} aria-label={t.langAria}>
              <Icon.Globe />
              {t.langLabel}
            </button>
            <Link href="/book" className="btn btn--sm btn--desk">
              {t.nav.book}
            </Link>
            <button
              type="button"
              className="burger"
              data-open={open}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t.nav.close : t.nav.menu}
              onClick={() => setOpen((v) => !v)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            className="drawer"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            {NAV_KEYS.map((key) => (
              <a key={key} href={NAV_HREF[key]} onClick={() => setOpen(false)}>
                {t.nav[key]}
              </a>
            ))}
            <Link href="/book" className="btn btn--block" onClick={() => setOpen(false)}>
              {t.nav.book}
            </Link>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

export function Footer() {
  const { t, lang } = useLang();
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="ftr-grid">
          <div className="ftr-brand-col">
            <div className="ftr-brand">
              <span className="brand-mark">
                <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
                  <path d="M12 6.2c1.6-1.5 3.3-2 4.8-1.4 2 .8 2.7 3 2.3 5.4-.4 2.6-1.7 5-2.4 7.2-.3 1-.6 2.1-1.4 2.1-.9 0-1-1.4-1.3-2.9-.2-1.2-.5-2.3-2-2.3s-1.8 1.1-2 2.3c-.3 1.5-.4 2.9-1.3 2.9-.8 0-1.1-1.1-1.4-2.1-.7-2.2-2-4.6-2.4-7.2-.4-2.4.3-4.6 2.3-5.4 1.5-.6 3.2-.1 4.8 1.4z" />
                </svg>
              </span>
              <span className="brand-txt">
                <span className="brand-name" style={{ color: 'var(--sand)' }}>
                  {lang === 'ar' ? 'نايل سمايل' : 'Nile Smile'}
                </span>
                <span className="brand-sub">{lang === 'ar' ? 'ستوديو أسنان · الزمالك' : 'Dental studio · Zamalek'}</span>
              </span>
            </div>
            <p className="ftr-tagline">{t.footer.tagline}</p>
          </div>

          <div>
            <h4>{t.footer.navTitle}</h4>
            {NAV_KEYS.map((key) => (
              <a key={key} href={NAV_HREF[key]}>
                {t.nav[key]}
              </a>
            ))}
          </div>

          <div>
            <h4>{t.footer.contactTitle}</h4>
            <a href={clinic.phoneHref}>{clinic.phone}</a>
            <a href={`mailto:${clinic.email}`}>{clinic.email}</a>
            <a href={clinic.mapHref} target="_blank" rel="noreferrer noopener">
              {t.contact.address}
            </a>
            <Link href="/book">{t.nav.book}</Link>
          </div>
        </div>

        <div className="demo-box">
          <strong>{t.footer.demoTitle}</strong>
          <p>{t.footer.demo}</p>
        </div>

        <div className="ftr-bottom">
          <span>
            © {new Date().getFullYear()} {lang === 'ar' ? 'نايل سمايل' : 'Nile Smile'} · {t.footer.rights}
          </span>
          <span>{t.footer.built}</span>
        </div>
      </div>
    </footer>
  );
}

export function ToTop() {
  const { t } = useLang();
  const [show, setShow] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 900);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show ? (
        <motion.button
          type="button"
          className="to-top"
          aria-label={t.scrollTop}
          onClick={() => window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.25 }}
        >
          <Icon.Up />
        </motion.button>
      ) : null}
    </AnimatePresence>
  );
}

export function InstallBar() {
  const { t } = useLang();
  const [prompt, setPrompt] = useState(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onPrompt = (e) => {
      e.preventDefault();
      setPrompt(e);
      let dismissed = false;
      try {
        dismissed = sessionStorage.getItem('ns-install-dismissed') === '1';
      } catch {
        dismissed = false;
      }
      if (!dismissed) setTimeout(() => setVisible(true), 6000);
    };
    window.addEventListener('beforeinstallprompt', onPrompt);
    return () => window.removeEventListener('beforeinstallprompt', onPrompt);
  }, []);

  const dismiss = () => {
    setVisible(false);
    try {
      sessionStorage.setItem('ns-install-dismissed', '1');
    } catch {
      /* ignore */
    }
  };

  return (
    <AnimatePresence>
      {visible && prompt ? (
        <motion.div
          className="install-bar"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="brand-mark" aria-hidden="true" style={{ width: 34, height: 34 }}>
            <Icon.Download />
          </span>
          <span className="ib-txt">
            <strong>{t.install.title}</strong>
            <span>{t.install.body}</span>
          </span>
          <span className="ib-actions">
            <button type="button" onClick={dismiss}>
              {t.install.dismiss}
            </button>
            <button
              type="button"
              className="solid"
              onClick={async () => {
                setVisible(false);
                prompt.prompt();
                try {
                  await prompt.userChoice;
                } catch {
                  /* ignore */
                }
                setPrompt(null);
              }}
            >
              {t.install.cta}
            </button>
          </span>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export { BASE };
