# Deeniyat

A small, fast storefront for alcohol-free attar in Bangladesh. Built with React 19, TypeScript,
Vite and Tailwind CSS v4.

**Direct-buy:** every product card and product page has a **Buy now** button that opens an order
form. The customer enters a name, phone and address — no account, password or app — and the order
is posted to a Google Sheet. **Add to cart** is available next to it for people who want to combine
items.

## Stack

- React 19 + TypeScript + Vite 8
- Tailwind CSS v4 with an ivory / forest / brass token set
- Radix UI primitives for dialogs and accordions
- Zod for order validation
- Google Apps Script as the order receiver (no database)
- Vitest for unit tests

## Run locally

```bash
npm install
npm run dev
```

## Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Vite dev server |
| `npm run build` | Typecheck, then production build |
| `npm run typecheck` | TypeScript only |
| `npm run lint` | ESLint |
| `npm test` | Vitest (catalog, phone, validation, filters) |
| `npm run preview` | Preview the production build |

## Where things live

```
src/
  data/
    catalog.ts      ← products, combos, prices, delivery, helpers (single source of truth)
    site.ts         ← phone numbers, links, FAQ, policies, story, SEO defaults
    types.ts        ← shared types
  features/
    cart/           ← cart state + localStorage persistence
    order/          ← validation, payload, Google Sheet submit, WhatsApp fallback
    search/         ← catalog filtering and sorting
  components/
    order/          ← OrderForm + slide-over OrderPanel (direct buy and cart checkout)
    home/           ← swipeable hero showcase
    product/        ← product card with Buy now / Add to cart
    combo/          ← combo card and custom five-attar builder
    cursor/         ← crescent-moon calligraphy cursor (stardust + sparks on acceleration)
    layout/         ← header, mobile menu, footer, logo
  pages/            ← one file per route, lazy-loaded except Home
  styles/globals.css← design tokens and base styles
order-sheet/
  Code.gs           ← Apps Script receiver (paste into the sheet)
  SETUP.md          ← 10-minute setup guide
brand/              ← source logo, posters and original product photos (not shipped)
public/media/       ← optimised WebP derivatives served by the site
```

## Editing products

Everything is typed and lives in `src/data/catalog.ts`. To change a price, edit the `prices`
object. To add an attar:

1. Put the original photo in `brand/source-images/`.
2. Export WebP versions at 400, 640 and 1200 px wide into `public/media/attars/`, plus a
   160 × 200 px thumbnail into `public/media/attars/thumbs/`.
3. Add an entry to `attars` with a slug, names, family, character, description and prices.

The catalog test checks that every image referenced by the data exists at every advertised width,
so a missing export fails `npm test`.

Combos reference attar slugs rather than copying names, so a renamed attar stays consistent
everywhere. Custom set pricing is automatic: ৳330 for three or fewer premium picks, ৳350 for four
or five.

## Orders and the Google Sheet

The site posts JSON to an Apps Script web app. The production endpoint is the default in
`src/data/site.ts`; override it with `VITE_ORDER_ENDPOINT` if you deploy your own sheet.
See `order-sheet/SETUP.md` for the full setup, testing and troubleshooting steps.

If the POST fails, the form shows the exact order as a WhatsApp message so the customer is never
stuck. Every success screen also offers a WhatsApp confirmation.

## Performance notes

- Route-level code splitting; Home is eager so the landing page paints immediately.
- The home hero is a swipeable attar showcase: 160 px thumbnails preview the current bottle, and
  only the active 640 px product photo is downloaded.
- Images are WebP at 160/400/500/640/800/1200/1400 px, served with `srcset` and `sizes`, lazy-loaded
  below the fold, and the hero image is preloaded with a high fetch priority.
- The crescent-moon calligraphy cursor only runs on fine pointers, respects `prefers-reduced-motion`, pauses when
  the tab is hidden, and caps particles at 90. One coalesced `requestAnimationFrame` loop drives the
  glyph's tilt/scale and the canvas trail, and stops itself when idle — there are no infinite CSS
  animations. Faster movement throws gold dust and sparks, and clicks emit a small ripple. It
  hides itself in text fields so the native I-beam takes over.
- Vercel config sets long-lived caching for hashed assets and a month for media.
- Motion is compositor-only (opacity/transform) and reduced-motion safe: hero fade-ups run once on
  load, scroll reveals share a single `IntersectionObserver` and only arm below the fold (so
  filtered shop results never flicker), and the hero typewriter mutates one text node directly —
  no per-keystroke React renders, paused while the tab is hidden.
- The loading screen is inline HTML/CSS in `index.html` (logo + wordmark paint before any JS,
  reusing the preloaded logo mark) and fades out once the app mounts, capped at ~0.95s from
  navigation start with a CSS failsafe if JS never runs. Real content renders underneath
  immediately; the splash never delays it.
- Nav links, the search shortcut, product cards and the hero stage prefetch their lazy route
  chunk on hover/focus, so clicks land on an already-loaded page.
- Hover/press effects (button lift + press scale, card image zoom, animated title underlines,
  rotating quick-add icon, cart badge pop) animate only transform/opacity/colors — never layout
  properties — and are disabled under `prefers-reduced-motion`.
- `robots.txt`, `sitemap.xml`, per-page canonical/OG/Twitter tags and JSON-LD are included.

## Brand and legal

Deeniyat is an independent Bangladeshi attar brand. Some product names (for example “Armani” and
“Cool Water”) describe a familiar scent profile; the site carries a visible disclaimer that there
is no affiliation with any designer fragrance house. Keep that disclaimer if you reuse the design.

Product photography, the logo and the name belong to Deeniyat.
# Deeniyat
# Deeniyat
Hi
