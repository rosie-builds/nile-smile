import './globals.css';
import Providers from '../lib/providers';
import { Footer, Header, ScrollProgress } from '../components/chrome';

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || '';

export const metadata = {
  title: 'Nile Smile — Dental Studio, Zamalek',
  description:
    'Nile Smile is a demo dental studio site: calm rooms, written plans, prices before treatment. English and Arabic, installable as an app.',
  manifest: `${BASE}/manifest.webmanifest`,
  applicationName: 'Nile Smile',
  appleWebApp: { capable: true, title: 'Nile Smile', statusBarStyle: 'default' },
  icons: {
    icon: [{ url: `${BASE}/icons/icon-192.png`, sizes: '192x192', type: 'image/png' }],
    apple: [{ url: `${BASE}/icons/apple-touch-icon.png`, sizes: '180x180' }],
  },
};

export const viewport = {
  themeColor: '#0b2e2a',
  width: 'device-width',
  initialScale: 1,
};

const bootScript = `(function(){try{var l=localStorage.getItem('ns-lang');if(l!=='ar'&&l!=='en'){l=(navigator.language||'').toLowerCase().indexOf('ar')===0?'ar':'en';}var d=document.documentElement;d.lang=l;d.dir=l==='ar'?'rtl':'ltr';d.setAttribute('data-lang',l);}catch(e){}})();`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <link rel="stylesheet" href={`${BASE}/fonts/fonts.css`} />
        <link rel="preload" as="image" href={`${BASE}/img/hero-studio.webp`} />
        <noscript>
          <style>{'[style*="opacity:0"]{opacity:1 !important;transform:none !important}'}</style>
        </noscript>
      </head>
      <body>
        <Providers>
          <ScrollProgress />
          <Header />
          {children}
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
