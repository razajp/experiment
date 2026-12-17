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
the look/vibe/interactions are new. Real imagery from the original site's `public/` folder (see Assets) plus a
custom WebGL fragment-shader hero visual (one canvas, DPR capped at 1.5, pointer-reactive,
pauses offscreen, disabled under reduced-motion).

## Design direction

Warm off-white `#FAF9F6`, near-black `#0A0A0A`, signature orange `#E8481F`.
Inter bold display type with Georgia italic light serif accent words, mono
labels, giant outlined ghost words behind section headings. Anti-template rules:
no generic gradients-as-decoration, no cookie-cutter cards, every interactive
element responds to hover/tap.

## Experience

- Preloader: 0–100 counter, status phrases, ghost S, 5-band staircase reveal
- Custom cursor: dot + velocity-stretch ring, VIEW/OPEN labels; magnetic liquid-fill buttons
- Hero: centered like current site, split/blur reveal, 'that spark' serif italic +
  'growth' with animated orange hand underline, soft WebGL glow, scroll indicator, marquee,
  odometer stats (150+ projects, 8yrs, 98%, 12 awards)
- Manifesto word-by-word scrub; services expanding rows with orange fill reveal
- Work: 10 real projects, staggered parallax CSS dashboard panels, case-study modal
  with gallery (prev/next + counter), stack chips, deliverables; GarmentsOS PRO
  Windows download highlight
- Process: GSAP pinned horizontal scroll (desktop), vertical stack (mobile)
- Team: founder panels + bio modals; Contact: black card, 48h response, local-only
  email capture with validation; Footer: giant SPARKPAIR letter-spread hover,
  live Karachi clock, back-to-top
- Floating pill nav hides on scroll down / shows on up; full-screen mobile menu
- Accessibility: semantic landmarks, aria-expanded/modal, focus trap + Esc in modals,
  focus-visible outlines, prefers-reduced-motion respected, no content permanently hidden

## Notes

- Contact form is a local demo: validates and confirms in-page, sends/stores nothing.
- Project visuals are CSS dashboard mockups, not screenshots; team portraits are
  initials panels, not photos.
- Workflow: changes are pushed to `razajp/experiment`; pull to review locally.

## Assets

Real images from the original sparkpair.dev `public/` folder, imported from
`src/assets/` (not `public/` URLs) so Vite hashes/copies them into
`dist/assets/` and the production bundle stays self-contained for embedding:

- `src/assets/projects/<slug>/<slug>.webp` — cover for each of the 10 work cards
- `src/assets/projects/<slug>/screenshot_N.webp` — case-study modal gallery
- `src/assets/team/hasan.webp`, `src/assets/team/hassan_prof.webp` — founder
  portraits (grayscale, colour on hover)
- `src/assets/logo-mark.png` — original orange double-bolt mark (nav/footer,
  with SPARKPAIR wordmark text)

`public/` keeps only favicons, `icon.svg`, `manifest.json` and touch icons,
referenced from `index.html`. Unused placeholder/stock images from the
original folder were not carried over. Note: binary images cannot travel via
the text-only GitHub snapshot push — repo delivery of `src/assets/` needs a
normal git push/clone path.
