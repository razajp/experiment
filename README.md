# SparkPair — Studio Landing

One-page, studio-level animated landing for SparkPair (creative software studio, Karachi).
Built per the Sheryians frontend playbook: effect is the product, motion inventory first.

## Stack
Vite + React, GSAP + ScrollTrigger (primary), Framer Motion (component interactions),
Lenis smooth scroll synced to ScrollTrigger on one ticker. Syne + Space Grotesk self-hosted via @fontsource. No external images — CSS/SVG visuals only.

## Run
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production dist/
npm run preview  # preview production build
```

## Interactions
- Choreographed loader: 0–100 counter, cycling DESIGN/CODE/MOTION/SPARKPAIR, progress line, staircase band reveal (~2.2s, reduced-motion skips)
- Custom cursor: dot + lagging ring, velocity stretch, VIEW/DRAG/OPEN labels
- Magnetic buttons with liquid fill sweep; nav roll-hover links; full-screen staggered menu overlay
- Hero: enormous fluid type, split masked stagger reveal with rotate settle, outlined word, pointer-reactive gradient blob, rotating badge, marquee strip (speeds up on hover)
- Manifesto word-by-word gray-to-black scrub with inline shape chips
- Work panels: clip reveal, parallax CSS dashboard mockups, hover scale/rotate, cursor VIEW
- Services accordion: hover/tap expand, lime fill sweep, animated tags
- Stats odometer count-ups; Process pinned horizontal scroll (desktop), vertical mobile
- Quote reveal; footer LET'S TALK letter wave, magnetic circular CTA, Karachi live clock, marquee, roll-hover links
- Reduced-motion respected, content never permanently hidden, mobile no-overflow, aria on menu/accordion
