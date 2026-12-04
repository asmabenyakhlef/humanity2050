---
name: humanity-design
description: HUMANITY 2050 visual identity and UI/UX rules — design tokens (color, type, spacing), layout, cinematic motion, responsive behavior, and anti-generic design checks. Use when creating, styling, animating, or reviewing any DOM interface, page, or component in this project.
---

# HUMANITY 2050 — Design

The interface is a real museum you walk into today, whose last door opens onto 2026–2046. It should feel **cinematic, calm and precise**, not sci-fi neon. Think a modern gallery in warm evening light + a quiet instrument; the future (cyan, dark, holographic) begins only past the FUTURE door.

## Identity
- Mood: the immersive museum is a real, physical modern museum: warm plaster walls (`museum-wall`), polished stone floor, light ceiling with linear light strips, bronze-black trim (`museum-trim`), warm gallery air (`museum-air`) instead of a black void. Only the space beyond the FUTURE door is dark. The text pages keep the near-black/navy surfaces. Premium and restrained, never flashy.
- Two eras, one system: **past (2006–2026)** = warm amber (`era-history`), solid; **future (2026–2046)** = cyan (`era-future`), dashed/hollow/holographic. The present (2026) is pure white light (`museum-present`). The shift must be visible at a glance.
- The immersive museum (`/[lang]`) is the main experience; the DOM pages (event, archive, timeline…) are the accessible text pages and still use the navy `bg-*` surfaces.
- Museum HUD: text directly on the scene with `hud-legible` (void-colored text shadow, needed over the light walls), thin rules, mono labels; prompts, subtitles and the controls list sit on a flat `bg-void/70` band; solid `bg-void` side panel; no blur.
- Never: purple-to-blue gradients, glassmorphism in the museum, glowing cards, random glow, emoji icons, stock "AI" hero layouts (centered headline + gradient blob + 3 feature cards), generic rounded-xl card grids.

## Tokens
Defined once in `src/app/globals.css` (`@theme static`; Tailwind's default palette and breakpoints are removed). Read that file for values; components use the generated utilities only.
- Color: `void` and `museum-*` (wall, floor, panel, pedestal, artifact, spot, present) for the museum and its HUD; `bg-0/1/2` navy surfaces (text pages), `fg-0/1/2` text (`fg-2` is the smallest allowed text color, 6.7:1), `line`/`line-strong` cyan-tinted rules, `accent` electric cyan (links, active, focus, key lines) + `accent-tint`, `violet` sparingly (present marker, selection, exhibition indices), `era-history` (amber) / `era-future` (cyan) + `-tint`, `glass`/`glass-strong`/`glass-border(-hover)`, `grid-cell`/`grid-section` (3D floor).
- Glass: `glass` utility (or `<GlassPanel>` with `kind` for the era bar, `interactive` for hover) on cards and entries; header uses `bg-glass-strong backdrop-blur-glass`. Never put a background on `body` (it hides the canvas).
- Type: `font-display` (Sora, light/extralight: headings, big years), `font-body` (Inter Tight), `font-mono` (JetBrains Mono: dates, labels). Sizes `text-display/h1/h2/h3/lede/body/label`, fluid with built-in line-height and tracking.
- Layout: `shell` (page container + gutters), `max-w-reading` (68ch), `min-h-hero`, `rounded-label` (2px), `rounded-panel` (6px).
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
- [ ] Keyboard focus visible (accent outline), reduced motion handled
- [ ] Works at 360px and 1440px
