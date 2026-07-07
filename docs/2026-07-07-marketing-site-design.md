# Marketing site — design (2026-07-07)

Design contract for the customer-facing marketing site. The signed-off artefact is
`2026-07-07-marketing-site-mockup.html` (single file, shareable); this doc records the
decisions behind it. Build target: Next.js in `site/` (does not exist yet).

## Decisions

- **Home:** `site/` folder in this repo. Owner hosts it himself (node or static export both work).
- **Stack:** Next.js (App Router) + TypeScript + Tailwind, static-export capable.
- **v1 purchase flow:** order enquiry form (name / email / country / message). No payments;
  Stripe Payment Link is a later swap. Form backend TBD at build time (env-configured endpoint).
- **All product claims sourced from README.md** — nothing fabricated. No range/coverage numbers
  anywhere (line-of-sight caveat only).

## Token system

- Colour (from the device's own output): void `#05070a`, panel `#0b0f14`, hairline `#1a222c`,
  LED cyan `#35e0ff` (primary), LED amber `#ffb02e` (accent), text `#e8eef4`, dim `#8b98a5`.
- Type: Space Grotesk (display), Inter (body), JetBrains Mono (all data/labels/eyebrows).
- Dark only. No emoji, no pixel mascots. Hairline grids over cards. Motion is subtle
  reveal-on-scroll plus the hero simulation; `prefers-reduced-motion` fully respected.

## Signature element

Hero contains a canvas-simulated digital twin of the real 256×128 panel: dot-mask LED look,
glow layer, power-on runs the installer's actual red→green→blue panel test, then cycles four
realistic aircraft (readout grammar copied from the repo's layout previews: cyan callsign,
amber destination, reg · type, ALT/SPD/HDG row, distance + proximity bar, acquisition sweep
between aircraft). This is the demo — no video needed.

## Section map

Nav · Hero (twin + stats strip) · Overview (+ photo slot 01) · Signal path (4 steps:
receive/decode/rank/display) · Features (6, all real) · Layout gallery (6 real engine renders,
base64-inlined, `image-rendering: pixelated`) · Photo slot 02 (wide) · Specs (from README) ·
Pricing (one-time) · FAQ (7) · Order form · Footer.

## Swap points (all marked with `SWAP` comments in the mockup)

1. `[PRODUCT_NAME]` — everywhere, incl. wordmark/title
2. `[PRICE]` — pricing card
3. Photo slot 01 (device front), 4. photo slot 02 (on the wall)
5. Warranty/shipping FAQ copy, 6. orders email, 7. form endpoint

## Verification

Served locally, checked with Playwright at 1440×900 and 390×844: all sections render,
gallery images crisp, form success state works, 0 console errors. Screenshots in `.scratch/`.

## Next steps

1. Owner sign-off on the mockup.
2. Codex build brief (file structure, components, acceptance gate), Codex builds `site/`.
3. Adversarial review of Codex output + browser verification.
4. Swap in name, price, photos when supplied.
