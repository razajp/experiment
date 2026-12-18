# SparkPair — Studio Redesign (experiment)

BytesPlatform-style experience rebuild of [sparkpair.dev](https://www.sparkpair.dev),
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
GSAP's ticker. Typography matches the current sparkpair.dev exactly: Inter
(400–800) + Geist Mono self-hosted via @fontsource, Georgia italic light serif
accents; section heads ≤4.5rem (hero headline is fluid clamp to 6rem), max-w-7xl
container, py-24/32 section rhythm, rounded-3xl cards, orange #E8481F. Only
the look/vibe/interactions are new. Real imagery from the original site's `public/` folder (see Assets).
Anti-slop discipline from dabit3/deslop (installed as a local skill): no gradient
blobs, glow decoration, cookie-cutter cards or placeholder filler — every visual
choice is tied to the brand or the real product imagery. `deslop -a -v` score: 0/100.

## Design direction

Warm off-white `#FAF9F6`, near-black `#0A0A0A`, signature orange `#E8481F`.
Inter bold display type with Georgia italic light serif accent words, mono
labels, giant outlined ghost words behind section headings. Anti-template rules:
no generic gradients-as-decoration, no cookie-cutter cards, every interactive
element responds to hover/tap.

## Experience

- Preloader: clean minimal paper curtain — bolt mark draws itself, wordmark
  letters fade in, thin progress line + small mono percent in the corner;
  ~1.2s, then the single curtain lifts with a soft curved edge revealing the
  composed hero. Repeat visits skip fast, reduced-motion skips entirely,
  hard timeout so it can never stick
- Nav: aligned to the same centered 80rem container gutter as the page
  content (logo on the content's left edge, pills on its right edge, 20px
  block padding); borderless at the top, soft translucent paper blur +
  hairline once scrolled. Logo left; black START A PROJECT pill (orange
  fill, arrow slides in, dot exits, label shifts) and light MENU pill whose
  two dots rotate/split on hover and morph into an X with a fixed-width
  Close label
- Menu: full-page panel (whole viewport, square corners) opening by the same
  ellipse clip-path from the top-right corner (600ms); Navigation label and
  oversized links left on the content gutter, editorial meta column right
  (tagline, email/phone, Karachi clock), staggered entrance,
  staggered entrance, per-letter roll on hover, pill fill, diagonal arrow,
  active link in orange with dot. Services and Work rows slide a sub-list in
  from the right while the main list parallaxes out; back control returns.
  Work sub-list opens that project's case modal; sub-lists are full-page too,
  two columns on desktop. Bottom row spreads utility pills (Downloads, email),
  Karachi clock and social circles, all on the site-wide liquid fill (below),
  socials keeping their icon-drop. START pill fades out while open, CLOSE pill
  stays on the navbar gutter. Esc/link close, focus trap + restore, toggle
  ignored mid-animation, Lenis stop/start + body scroll lock
- Buttons: one consistent system everywhere (hero/nav/menu/downloads/contact/
  footer/modals) — cursor-origin liquid fill: the fill circle grows from the
  exact point the cursor enters and shrinks back toward the point it leaves
  (450ms), variants dark/orange/ghost-light/small; focus-visible fills from
  centre, touch fills on tap, reduced-motion swaps instantly
- Hero: minimal clean centred layout on plain paper — availability badge,
  headline (fluid clamp to 6rem, Georgia-italic accent), subtext, two liquid
  CTAs, one wide GarmentsOS PRO image (rounded-3xl, subtle shadow, small
  caption), hairline stats row with count-up on view. Calm composed reveal
  after the curtain: badge fade, headline lines mask up, subtext/buttons,
  image clip/scale settle, stats — one gentle fade-up + headline-mask
  language for section reveals site-wide, once each. No grid/ghost/line/
  chip/panel/wordmark decoration, no cursor follower/trail, no WebGL
- Manifesto word scrub; showreel panel that expands from an inset rounded
  frame to full-bleed on scroll, cycling real product screenshots with a
  Featured Work title reveal (no video asset — screenshots substitute)
- Services: sticky pinned card stack, each card scaling/tilting as the next
  covers it, alternating paper/ink/orange
- Featured Work: pinned horizontal camera journey through the 10 projects
  with progress bar and card tilt; click opens the case-study modal with
  screenshot gallery. Mobile/reduced-motion: swipeable snap row, no pin.
  GarmentsOS PRO Windows download highlight
- Closing sheet: rounded-top paper sheet sliding over Work with process
  (pinned horizontal on desktop), story with founder photos, team bio
  modals, odometer stats, client voices (generic role attributions, no
  invented names), product-name ticker, black contact card with local-only
  validated email capture
- Footer: giant SPARKPAIR letter-spread hover, live Karachi clock, back-to-top
- No cursor follower. Accessibility: semantic landmarks, aria-expanded/modal,
  focus trap + Esc in menu/modals, focus-visible outlines,
  prefers-reduced-motion respected, no content permanently hidden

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
