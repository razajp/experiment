# SparkPair — Studio Redesign (experiment)

Studio-level experience rebuild of [sparkpair.dev](https://www.sparkpair.dev),
built in this repo (`razajp/experiment`) for review before it replaces the live site.
Structure, feel and motion follow the reference pattern; all code, copy and imagery
are SparkPair originals — services, 10 projects, founders, contact.

## Run

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production dist/
npm run preview   # serve production build
```

## Stack

Vite + React, GSAP + ScrollTrigger (primary motion), Framer Motion (loader, menu,
accordion, modals, magnetic springs), Lenis smooth scroll synced to ScrollTrigger on
GSAP's ticker. Typography: Plus Jakarta Sans
(300–800) + IBM Plex Mono self-hosted via @fontsource, Plus Jakarta Sans italic light
accents; no serif font anywhere; section heads ≤4.5rem (hero headline is fluid clamp to 6rem), max-w-7xl
container, py-24/32 section rhythm, rounded-3xl cards, orange #E8481F. Only
the look/vibe/interactions are new. Real imagery from the original site's `public/` folder (see Assets).
Anti-slop discipline from dabit3/deslop (installed as a local skill): no gradient
blobs, glow decoration, cookie-cutter cards or placeholder filler — every visual
choice is tied to the brand or the real product imagery. `deslop -a -v` score: 0/100.

## Design direction

Warm off-white `#FAF9F6`, near-black `#0A0A0A`, signature orange `#E8481F`.
Plus Jakarta Sans bold display type with italic light accent words, IBM Plex Mono
labels, giant outlined ghost words behind section headings. Anti-template rules:
no generic gradients-as-decoration, no cookie-cutter cards, every interactive
element responds to hover/tap.

## Experience

Full rebuild (27 Dec 2026): one clean editorial system, no patch layers.
Warm paper `#FAF9F6`, near-black ink, signature orange `#E8481F`, Plus Jakarta Sans +
IBM Plex Mono + italic accents. No serif font anywhere. Flat only — no gradients, glow or
glass; no cursor follower/trail; scrollbar hidden site-wide.

- Loader "The Index": paper sheet, one huge word at a time in a fixed
  masked slot (ERP. → APPS. → AUTOMATION. → SPARKPAIR., orange full-stop),
  mono meta, tabular counter, hairline progress; the sheet lifts and the
  hero rises underneath in the same gesture. Click skips, reduced-motion
  skips entirely.
- Topbar: brand, mono section links with orange underline sweep, Karachi
  clock, liquid START A PROJECT pill, BytesPlatform MENU pill (dots morph
  to X). Menu is a full-page ellipse reveal with per-letter roll links,
  Services/Work sub-lists, editorial meta column, Esc to close.
- Hero: giant SOFTWARE / THAT RUNS (outlined, live image chip inside the
  headline) / THE *floor.* — masked line reveals, cursor depth parallax
  (type against, stage tilts toward), GLSL stage cycling 4 real systems
  with numbered thumbs, count-up stats (150+ / 8 yrs / 98%), velocity-
  leaning ticker.
- Manifesto: word-by-word scrub — registers/WhatsApp/memory patchwork vs
  *one system*.
- Signature "One lot, drawn": a lot card travels a drawn production line
  (Order → Cutting → Stitching → QC → Packing) beside a live record
  readout — the object is the explanation.
- Services: dark chapter, six accordion rows, orange sweep on hover.
- Work: Surya-style P.01–P.10 index, GLSL preview rides the pointer
  (lens bulge + ripple + velocity RGB smear, never plain scale), tap a
  row for gallery + deliverables + stack.
- GarmentsOS PRO v1.0.1 flat-orange download chapter with parallax shot.
- Studio: pinned horizontal process (desktop) with outlined numerals,
  founder portraits (grayscale → colour, parallax in frame), bio expand.
- Contact: giant LET'S *talk*↗, "I need…" service chips + mailto starter,
  hello@sparkpair.dev / +92 316 5825495 / Karachi clock.
- Footer: giant SPARKPAIR, letters lift on hover, parallax rise.
- Motion: Lenis + GSAP ScrollTrigger on one ticker, masked section
  heads, one reveal language, magnetic liquid buttons everywhere,
  prefers-reduced-motion respected throughout.

## Notes

- Contact form is a local demo: validates and confirms in-page, sends/stores nothing.
- Substitutes vs the reference: showreel uses cycling product screenshots
  (no video asset); testimonials carry generic role attributions only;
  social links are placeholders.
- Workflow: changes are pushed to `razajp/experiment`; pull to review locally.

## Assets

All images live in `public/` exactly as pushed by the owner (the original
sparkpair.dev public folder structure), and the code references them by
public path. Vite copies `public/` into `dist/` as-is, so a clone runs
as-is — no extra asset step:

- `public/images/<slug>/<slug>.webp` → `/images/<slug>/<slug>.webp` — cover
  for each of the 10 work cards
- `public/images/<slug>/screenshot_N.webp` — case-study modal gallery
  (counts per project are listed in `src/data.js`)
- `public/hasan.webp`, `public/hassan_prof.webp` — founder portraits
  (grayscale, colour on hover)
- `public/images/spark-pair.png` — original orange double-bolt logo mark
  (nav/footer, with SPARKPAIR wordmark text)
- Favicons, `icon.svg`, `manifest.json` and touch icons sit at the
  `public/` root and are linked from `index.html`

For the Space embed, copy the whole `dist/` — images, favicons and manifest
sit at its root alongside `index.html` and `assets/`.
