# Build brief: marketing site in `site/` (2026-07-07)

## Context

Repo: `/Users/openclaw/Projects/adsbledmatrix`, branch `site/marketing-design` (work on this branch).
The design contract is `docs/superpowers/specs/2026-07-07-marketing-site-mockup.html` - a signed-off,
self-contained mockup. Open and read it fully before writing any code: every colour, font, spacing
decision, copy string and behaviour you need is in that file. The design doc
`docs/superpowers/specs/2026-07-07-marketing-site-design.md` records the reasoning.

Your job: port that mockup 1:1 into a production Next.js app in a new top-level `site/` directory.
This is a faithful port, not a redesign. Do not change copy, colours, type, layout or motion.

## Hard constraints

- Everything lives in `site/`. Touch NOTHING outside `site/` (the rest of the repo is the
  device's firmware/software - root `package.json` belongs to it, leave it alone).
- Next.js (App Router, latest stable) + TypeScript (strict, no `any`) + Tailwind (latest stable).
- Must build with `output: 'export'` in `next.config.ts` (static export - the owner may host on
  a plain web server). Therefore: no server actions, no API routes, no next/image optimisation
  (use `images: { unoptimized: true }`).
- Fonts via `next/font/google`: Space Grotesk (500/700), Inter (400/500), JetBrains Mono (400/600).
- All placeholder values centralised in ONE file `site/src/content/product.ts`, exported as a
  typed const: productName ('[PRODUCT_NAME]'), price ('[PRICE]'), ordersEmail, githubUrl
  ('https://github.com/BChenery/adsbledmatrix'), formEndpoint (read from
  `process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? null`). Components read from this file only -
  the launch-day swap must be a one-file edit (plus photos).
- Section copy: transcribe from the mockup exactly, including the SWAP comments' intent.
  Keep copy co-located with each section component; only swappable values go in product.ts.
- Layout gallery images: copy these six files from `docs/superpowers/specs/` into
  `site/public/layouts/` with these names:
  - preview_flight_tracker.png -> flight-tracker.png
  - preview_data_dump.png -> data-dump.png
  - preview_pilot_view.png -> pilot-view.png
  - preview_route_focus.png -> route-focus.png
  - "preview_split_detail_+_list.png" -> split-detail-list.png (note the + in the source name)
  - preview_minimal.png -> minimal.png
  Render with plain `<img>` and `image-rendering: pixelated`, `width/height` attributes 256/128.
- Favicon: recreate the mockup's inline SVG favicon as `site/src/app/icon.svg`.
- Metadata: export from `layout.tsx` - title and description exactly as the mockup's
  `<title>` and meta description.

## Structure

```
site/
  package.json            # self-contained; scripts: dev, build, lint
  next.config.ts          # output: 'export', images unoptimized
  src/app/layout.tsx      # fonts, metadata, <html lang="en"> dark body
  src/app/page.tsx        # composes the sections in mockup order
  src/app/globals.css     # CSS custom properties from the mockup's :root + base styles
  src/content/product.ts  # swap-point constants (see above)
  src/components/
    Nav.tsx  Hero.tsx  LedPanel.tsx  StatsStrip.tsx  Overview.tsx  PhotoSlot.tsx
    SignalPath.tsx  Features.tsx  LayoutGallery.tsx  Specs.tsx  Pricing.tsx
    Faq.tsx  OrderForm.tsx  Footer.tsx  Reveal.tsx
```

Styling: Tailwind utilities for layout/spacing; keep the mockup's exact colour values as CSS
custom properties in globals.css (--void, --panel, --line, --led-cyan, --led-amber, --text,
--dim, --faint) and reference them from Tailwind via arbitrary values or a small theme extension.
Match the mockup pixel-for-pixel at 1440 and 390 wide, including hover states, hairline grid
borders on the features section, and the photo-slot corner-tick treatment.

## Behaviour to port (client components)

1. `LedPanel.tsx` ('use client') - port the mockup's LED digital twin verbatim: offscreen
   256x128 canvas, dot-mask pattern blit, glow canvas, power-on red/green/blue flash, 1200 ms
   data ticks, 9 s acquisition sweep between the four aircraft, resize rebuild,
   prefers-reduced-motion -> static single readout. Same FLEET data, same drawing code.
   Attach the canvases via refs; clean up all intervals/rAF/listeners on unmount.
2. `Reveal.tsx` ('use client') - IntersectionObserver reveal wrapper reproducing the mockup's
   .reveal/.in behaviour (threshold 0.12, unobserve after reveal, disabled under
   prefers-reduced-motion). Server components wrap section content in it.
3. `Faq.tsx` - native `<details>/<summary>` exactly as the mockup (no JS accordion).
4. `OrderForm.tsx` ('use client') - if `formEndpoint` is set, POST JSON {name, email, country,
   message} to it and show the mockup's success block on 2xx, inline error text on failure;
   if null, on submit show the success block with the mockup's copy (current mock behaviour)
   so the site works before an endpoint exists. Client-side required validation as per mockup.
5. Smooth scroll + scroll-margin-top for anchor nav, as mockup.

## Acceptance gate (all must pass before you finish)

1. `cd site && npm run build` succeeds and emits the static export in `site/out/`.
2. `npm run lint` clean.
3. `npx tsc --noEmit` clean, strict mode, zero `any`.
4. Serve `site/out` locally (e.g. `python3 -m http.server`) and confirm with curl that
   `index.html` contains: the h1 copy, all six layout `<img>` srcs, the specs rows and the
   order form - i.e. all sections present in the static HTML.
5. All six PNGs exist in `site/public/layouts/` and are byte-identical to their sources.
6. `git status` shows changes only under `site/` (plus the copied PNGs inside `site/public/`).
7. Commit everything on `site/marketing-design` with a descriptive message and REPORT THE
   COMMIT SHA in your final summary. Uncommitted work is rejected.

## Report back

Final summary must include: commit SHA, `npm run build` result, lint/tsc result, the curl
checks from gate item 4, any deviations from the mockup with one-line justification each
(deviations without justification are rejected), and anything you deliberately did not do.
