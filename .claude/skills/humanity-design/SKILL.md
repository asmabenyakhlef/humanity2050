---
name: humanity-design
description: HUMANITY 2050 visual identity and UI/UX rules — design tokens (color, type, spacing), layout, cinematic motion, responsive behavior, and anti-generic design checks. Use when creating, styling, animating, or reviewing any DOM interface, page, or component in this project.
---

# HUMANITY 2050 — Design

The interface is a museum built in 2050 looking back. It should feel **archival, calm and precise**, not sci-fi neon. Think curated exhibition + scientific instrument.

## Identity
- Mood: quiet, luminous, editorial. Darkness as gallery space; light used sparingly to direct attention.
- Two eras, one system: **History (2006–2026)** uses warm archival tones; **Speculative (2026–2046)** uses cool spectral tones. The shift must be visible at a glance.
- Never: purple-to-blue gradients, glassmorphism everywhere, glowing cards, emoji icons, stock "AI" hero layouts (centered headline + gradient blob + 3 feature cards), generic rounded-xl card grids.

## Tokens
Defined once in `src/app/globals.css` (`@theme static`; Tailwind's default palette and breakpoints are removed). Read that file for values; components use the generated utilities only.
- Color: `bg-0/1/2` surfaces, `fg-0/1/2` text (`fg-2` is the smallest allowed text color, 5.7:1), `line`/`line-strong` rules, `era-history` (amber) / `era-future` (cyan) + `-tint`, `signal` for focus/active.
- Type: `font-display` (Fraunces: headings, big years), `font-body` (Inter Tight), `font-mono` (JetBrains Mono: dates, labels). Sizes `text-display/h1/h2/h3/lede/body/label`, fluid with built-in line-height and tracking.
- Layout: `shell` (page container + gutters), `max-w-reading` (68ch), `min-h-hero`, `rounded-label` (2px).
- Motion: `animate-reveal` (CSS entrance), `reveal-on-scroll` (scroll-driven, no JS), `ease-out-expo`.
- Fonts load via `next/font` with the `variable` option on `<html>`; no font `<link>` tags.
- Years and dates in `font-mono`, tabular numerals. Speculative = dashed/hollow/cyan; history = solid/amber.
- Contrast: text ≥ 4.5:1 against its background; check any new token before adding it.

## Layout
- Editorial grid: 12 columns desktop, 4 mobile; generous asymmetric whitespace.
- Hierarchy through scale and spacing before color. One accent per view.
- Thin 1px rules (`border-line`) and museum-label metadata blocks instead of boxed cards.

## Motion (cinematic, restrained)
- Purpose: reveal, transition between eras, guide focus. Never decorative loops.
- Durations: micro 150–200ms, UI 300–450ms, scene/era transitions 800–1400ms.
- Prefer opacity, transform, clip-path, mask; never animate layout properties.
- Stagger text reveals line-by-line (40–60ms); use `ease-out-expo` for entrances.
- Use `motion/react` in client components; use `useReducedMotion()` rather than duplicating media queries.
- `prefers-reduced-motion`: replace movement with fades ≤ 200ms; disable parallax.

## Responsive
- Mobile-first; breakpoints 640 / 1024 / 1440. Test at 360px wide.
- Touch targets ≥ 44px. No hover-only information.
- On small screens the 3D layer simplifies or becomes a static backdrop; content stays fully usable.

## Review checklist
- [ ] Only token utilities, no arbitrary values (`[#hex]`, `[13px]`)
- [ ] Era (history vs. speculative) identifiable without reading
- [ ] Passes the anti-generic list above
- [ ] Keyboard focus visible (`outline-signal`), reduced motion handled
- [ ] Works at 360px and 1440px
