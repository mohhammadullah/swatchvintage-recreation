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
fidelity; links point to the real store. Prices are shown in BDT (Tk) as on the original.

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
