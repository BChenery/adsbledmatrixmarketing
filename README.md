# ADS-B LED Matrix — Marketing Site

Marketing site for the [ADS-B LED aircraft display](https://github.com/BChenery/adsbledmatrix).
Next.js (App Router) + TypeScript + Tailwind, static-export capable — the build emits plain
static files, so it deploys to any web hosting. No node server required.

The design is signed off. The contract is `docs/2026-07-07-marketing-site-mockup.html`
(open it in a browser) — the site should keep matching it. The hero's LED panel is a live
canvas simulation of the real display; it is the product demo, don't replace it with an image.

## Run it

```bash
npm install
npm run dev        # local dev at localhost:3000
npm run build      # static export into out/
```

## Before launch

1. `src/content/product.ts` — the single swap-point file: real product name, price, orders email.
2. Order form backend: set `NEXT_PUBLIC_FORM_ENDPOINT` at build time to an endpoint accepting
   a JSON POST of `{name, email, country, message}` (Formspree or similar). Until set, the form
   shows a success state without sending anywhere.
3. Photos: two marked slots rendered by `src/components/PhotoSlot.tsx` — device front
   (Overview section) and a wide on-the-wall shot (band after the layout gallery).
   Replace each PhotoSlot with an `<img>` in place.
4. Warranty/shipping answer in `src/components/Faq.tsx` — marked placeholder.

Design decisions: `docs/2026-07-07-marketing-site-design.md`.
Build brief the site was built against: `docs/2026-07-07-marketing-site-build.md`
(paths in it reference the original repo layout; the app now lives at this repo's root).
