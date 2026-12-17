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
accents; original sizes (hero 3/4.5/6rem, section heads ≤4.5rem), max-w-7xl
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

- Preloader: 0–100 counter, status phrases, ghost S, 5-band staircase reveal
- Nav: logo left; black START A PROJECT pill (orange fill, arrow slides in,
  dot exits, label shifts) and light MENU pill whose two dots rotate/split on
  hover and morph into an X with a fixed-width Close label
- Menu: white rounded panel (432px) opening by ellipse clip-path from the
  top-right corner (600ms), backdrop dim; Navigation label, large links with
  staggered entrance, per-letter roll on hover, pill fill, diagonal arrow,
  active link in orange with dot. Services and Work rows slide a sub-list in
  from the right while the main list parallaxes out; back control returns.
  Work sub-list opens that project's case modal. Bottom utility pills
  (Downloads, email) fill upward with rolling labels; social circles bloom
  from the centre with an icon-drop. Esc/backdrop/link close, focus trap +
  restore, toggle ignored mid-animation, Lenis stop/start
- Hero: oversized headline at original scale over a giant outlined SPARKPAIR
  wordmark, floating real project cards with pointer drift and scroll
  parallax, an orange line that draws itself on scroll, mono serving line,
  hairline stats row; site-wide canvas pearl pointer trail (touch and
  reduced-motion off, DPR capped)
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

## Polish pass (deslop + WebGL)

- Deslop scan (`deslop -a -v`, staged): no slop detected, score 0/100.
- Human/editorial touch: numbered mono section labels with serif margin notes,
  hand-drawn orange section lines scrubbed on scroll, asymmetric section
  alignment, alternating card corner radii/offsets, slight rotations,
  Georgia italic pull-quote and testimonials, founder initial signatures,
  real Karachi captions, film grain overlay, orange selection, styled
  scrollbar, proper SVG social icons (no text/emoji glyphs).
- Three.js + GLSL (lazy-loaded chunk, ~193KB gzip): hero fragment-shader
  orange ink (fbm warp, pointer-reactive, alpha on paper) and per-card
  hover image distortion (wave + RGB shift) created only for the hovered
  work card and disposed on leave. DPR capped at 1.5, pauses offscreen or
  hidden, off on touch and reduced-motion, plain image fallback.
- GSAP: headline clip reveals, section line drawing, footer wordmark letter
  reveal, velocity-reactive ticker (speed/direction follow scroll), work
  track velocity skew, body background colour transitions between sections.
- Framer/micro: magnetic liquid-fill buttons, letter-roll links, card tilt,
  spring modals, hover captions, icon-drop socials. Menu mechanics unchanged.
