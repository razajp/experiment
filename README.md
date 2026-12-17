# SparkPair — Studio Redesign (experiment)

Awwwards-calibre redesign of [sparkpair.dev](https://www.sparkpair.dev), built in this
repo (`razajp/experiment`) for review before it replaces the live site. Real SparkPair
content — services, 10 projects, founders, contact — presented as a studio experience.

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
- Custom cursor: difference-blend dot + trailing ring (inverts on any background),
  subtle velocity stretch, filled labelled disc (VIEW/OPEN/MENU) on interactive
  elements, shrink on press; magnetic liquid-fill buttons
- Hero: basic clean minimal — centered availability badge, headline at original
  sizes ('that spark' Georgia italic + 'growth' orange hand underline), subtext,
  two pill buttons, hairline stats row, small scroll indicator. Plain warm
  off-white, generous whitespace, subtle fade/masked reveal only
- Manifesto word-by-word scrub; services expanding rows with orange fill reveal
- Work: 10 real projects, staggered parallax cover imagery, case-study modal
  with screenshot gallery (prev/next + counter), stack chips, deliverables;
  GarmentsOS PRO Windows download highlight
- Process: GSAP pinned horizontal scroll (desktop), vertical stack (mobile)
- Team: founder portraits + bio modals; Contact: black card, 48h response, local-only
  email capture with validation; Footer: giant SPARKPAIR letter-spread hover,
  live Karachi clock, back-to-top
- Top bar with logo left and two pills right (black Start a project with orange
  fill + text roll on hover, light grey Menu); menu opens as a white rounded
  panel sliding in from the right with a spring settle, page dimmed behind,
  Menu pill morphing to a black Close pill above the panel. Panel: Navigation
  label, large links (Home active in orange with dot) with a hover pill that
  glides between links and an arrow reveal, staggered entrance, Downloads /
  email outline pills and circular social buttons in the footer row;
  Esc/backdrop/link-click close, focus trap + restore, scroll-lock, Lenis stop/start
- Accessibility: semantic landmarks, aria-expanded/modal, focus trap + Esc in modals,
  focus-visible outlines, prefers-reduced-motion respected, no content permanently hidden

## Notes

- Contact form is a local demo: validates and confirms in-page, sends/stores nothing.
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
