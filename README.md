# SwatchVintage — Used Swatches (Recreation)

A pixel-focused recreation of [swatchvintage.nl/pages/used-swatches](https://swatchvintage.nl/pages/used-swatches),
built for a recruitment practical assessment. React + Vite + TypeScript, plain CSS, no backend.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check (tsc) + production build to dist/
npm run preview    # serve the production build
```

## What's implemented

- All 11 page sections in original order: header, hero, mood cards, color grid,
  Swatch Finder by year, Beyond Pre-Loved promos, story icons, Just Arrived,
  testimonial marquee, trust bar, footer.
- Desktop mega-menus (Used / Color / Swatch Finder), sticky black navigation.
- Working search with live product filtering across the embedded catalog.
- Interactive year finder — dropdown and pills fully synchronized (32 years).
- Cart + wishlist drawer with tab switching, quantity controls, subtotals and
  empty states; wishlist hearts and Add-to-Bag on every product card.
- Mobile header, slide-in drawer menu, fixed bottom tab bar; tablet/mobile
  responsive layouts at 1024px / 768px breakpoints.
- Newsletter form with frontend success feedback; back-to-top button.

Catalog data lives in `src/data.ts`, separate from UI components in `src/components/`.
Product/lifestyle imagery is hotlinked from the original Shopify CDN for visual
fidelity. Prices are shown in BDT (Tk) as on the original.

## Local navigation (fully self-contained)

All internal navigation stays on this site — no link sends visitors to the
original store. Routes are handled by a small History-API router
(`src/router.ts`) with an SPA rewrite in `vercel.json`:

- `/` — homepage (all 11 sections)
- `/product/:id` — local product detail pages
- `/collections/:slug` — used-swatch, classic/bold/funky/sporty, colour
  collections (`redused`, `blueused`, …), `new`, `accessories`, `year-YYYY`
- `/search?q=…` — search results page (header search filters locally too)
- `/swatch-finder?year=YYYY` — standalone year finder
- `/cart`, `/checkout` — local cart and **demonstration** checkout (no payment
  is taken and no order is sent; clearly labelled in the UI)
- `/account`, `/contact`, `/swatch-care`, `/blogs`, `/blogs/:slug`,
  `/policies/:slug` — local account/contact/care/blog/policy pages

The only external links are intentional: Facebook, Instagram, Etsy
("Reviews from Etsy"), the "Follow on shop" pill, and the public
`mailto:contact@swatchvintage.nl` address.

## Deploy (GitHub + live URL)

```bash
git init
git add .
git commit -m "Recreate SwatchVintage used-swatches page"
git branch -M main
git remote add origin https://github.com/<you>/swatchvintage-recreation.git
git push -u origin main
```

Then deploy `dist/` (`npm run build`) to Vercel / Netlify / GitHub Pages
(framework preset: Vite, build command `npm run build`, output `dist`).
