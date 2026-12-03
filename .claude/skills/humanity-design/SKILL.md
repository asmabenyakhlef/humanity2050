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

## Tokens (Tailwind v4 `@theme` in `src/app/globals.css`; components use the generated utilities only)
```css
@theme {
  --color-bg-0: #07080a;  --color-bg-1: #0e1014;  --color-bg-2: #161a20;
  --color-fg-0: #ecebe6;  --color-fg-1: #a9a8a2;  --color-fg-2: #6b6b67;
  --color-line: rgb(236 235 230 / 0.12);
  --color-era-history: #d9a86c;   /* warm amber   */
  --color-era-future:  #7fd4d0;   /* cool cyan    */
  --color-signal:      #f2f0e8;   /* focus/active */
  --font-display: var(--font-fraunces), Georgia, serif;           /* headlines, years */
  --font-body: var(--font-inter-tight), system-ui, sans-serif;     /* UI + reading     */
  --font-mono: var(--font-jetbrains), ui-monospace, monospace;     /* dates, metadata  */
  --spacing: 0.25rem;      /* 4px base; prefer steps 1,2,3,4,6,8,12,16,24 */
  --radius-label: 2px;     /* `rounded-label`: near-square museum labels */
  --ease-out-expo: cubic-bezier(.16,1,.3,1);
  --ease-in-out-expo: cubic-bezier(.65,0,.35,1);
}
```
- Fonts load via `next/font` with the `variable` option on `<html>`; no font `<link>` tags.
- Type scale: fluid `clamp()`; display sizes large and tight (`line-height` 1.0–1.1, slight negative tracking); body 16–18px, `line-height` 1.55, max 68ch.
- Years and dates in `--font-mono`, tabular numerals.
- Contrast: body text ≥ 4.5:1 against its background, verify era accent colors on text.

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
