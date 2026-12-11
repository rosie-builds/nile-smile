# Nile Smile

A bilingual English and Egyptian Arabic dental clinic website and booking demo built with Next.js.

**Live demo:** https://rosie-builds.github.io/nile-smile/

## Screenshots

| Desktop home | Full desktop page |
|---|---|
| ![Desktop hero showing the Nile Smile homepage](screenshots/01-desktop-hero.jpg) | ![Full desktop page showing the site sections](screenshots/02-desktop-full.jpg) |
| Desktop homepage | Full page overview |

| Mobile homepage | Arabic RTL layout |
|---|---|
| ![Nile Smile homepage on mobile](screenshots/03-mobile-hero.jpg) | ![Arabic right-to-left version of the homepage](screenshots/04-arabic-rtl.jpg) |
| Mobile hero | Arabic layout |

| Booking flow | Mobile results |
|---|---|
| ![The appointment booking flow](screenshots/05-booking.jpg) | ![Mobile view of dental services and results](screenshots/06-mobile-results.jpg) |
| Booking demo | Mobile services/results |

## What is in it

- **Home page** — parallax hero with a live "next opening" card, animated stat counters, four value cards, six service cards that open a detail dialog (what is included, how it runs, price, duration), a scroll-progress "your visit" timeline, a draggable before/after comparison with three cases, the team, package pricing plus a single-treatment price table, testimonials, an accordion FAQ, contact details and a styled map placeholder.
- **Booking flow** (`/book`) — four steps: service, date and time (simulated availability, 14 days, closed hours respected), details with validation, review and confirmation with a reference code and an `.ics` download. Nothing is sent anywhere; it is a demo.
- **Bilingual** — a header toggle switches the whole site between English and Egyptian Arabic, including a full RTL layout. Copy is written separately in each language, not translated word for word. The choice is remembered in `localStorage` and applied before first paint.
- **PWA** — web manifest, maskable icons, a service worker with an offline shell (`/offline`), and an install prompt.
- **Motion** — framer-motion for scroll reveals, staggered cards, hover states, counters, hero parallax, page transitions and the comparison slider. Everything honours `prefers-reduced-motion`.
- **Accessibility** — skip link, focus styles, keyboard-operable comparison slider, `aria-expanded` accordions, labelled form fields, `aria-live` step changes.

## Demo data

Nile Smile is not a real clinic. Names, prices, reviews, the address, phone numbers and every photograph are invented or AI-generated. No booking is sent anywhere and no payment is taken. This is stated in the footer of every page.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:3000/nile-smile/
npm run build      # static export into ./out
```

The site is exported with `basePath: '/nile-smile'` (see `next.config.mjs`), which is what GitHub Pages project sites need. Change that constant to deploy under a different path.

## Structure

```
app/
  layout.jsx        root layout, language boot script, fonts, metadata
  page.jsx          home page composition
  book/page.jsx     booking route (client wizard in components/booking.jsx)
  offline/page.jsx  service-worker offline shell
  globals.css       design tokens and all styles (logical properties for RTL)
components/
  chrome.jsx        header, footer, scroll progress, install bar, back to top
  sections.jsx      every home page section
  booking.jsx       booking wizard
  ui.jsx            Reveal, Counter, Modal, icons
lib/
  content.js        all copy, both languages
  providers.jsx     language context + service-worker registration
public/
  img/              AI-generated imagery (webp)
  icons/            app icons
  fonts/            self-hosted Manrope + El Messiri
  sw.js, manifest.webmanifest
screenshots/         verified desktop and mobile screenshots used above
```

## Deploy

```bash
npm run build
touch out/.nojekyll          # keep Next.js asset folders intact on Pages
# push the contents of out/ to a gh-pages branch
```
