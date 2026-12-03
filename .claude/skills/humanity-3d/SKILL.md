---
name: humanity-3d
description: Three.js / React Three Fiber / Drei rules for HUMANITY 2050 — scene structure, lighting, materials, camera controls, interaction, performance budgets, lazy loading and WebGL fallbacks. Use when building or modifying anything in src/scenes/ or any code that imports three, @react-three/fiber or @react-three/drei.
---

# HUMANITY 2050 — 3D

Visual direction (colors, era moods) comes from the `humanity-design` skill; this skill covers implementation.

## Scene structure
- Every file under `src/scenes/` is `"use client"`. One folder per scene: `src/scenes/<Name>/` with `Scene.tsx` and `parts/`.
- `<Canvas>` lives once in `src/scenes/Stage.tsx`, mounted in the root layout so it persists across route changes; scenes swap inside it — never mount multiple Canvases.
- Scene state that the DOM needs (active event, era) goes through a shared context driven by the route, not prop drilling through the Canvas.
- Scenes receive event data as serializable props from Server Components; they never import from `src/server/` or query the DB. No hardcoded content.

## Rendering defaults
```tsx
<Canvas
  frameloop="demand"            // render only on change; call invalidate() after updates
  dpr={[1, 1.75]}
  gl={{ antialias: true, powerPreference: "high-performance" }}
  camera={{ fov: 40, near: 0.1, far: 200 }}
/>
```
- Use `frameloop="always"` only inside scenes that animate continuously, and only while visible.
- Wrap scenes in `<Suspense>` with a lightweight DOM fallback; use Drei `<AdaptiveDpr pixelated />` and `<PerformanceMonitor>` to step quality down.

## Lighting & materials
- Prefer baked lighting / Drei `<Environment>` with a small HDR (≤ 1k) over many real-time lights. Max 1 shadow-casting light; prefer `<ContactShadows>` or baked AO.
- `MeshStandardMaterial` by default; `MeshPhysicalMaterial` (transmission, clearcoat) only for hero objects.
- Reuse geometries and materials; define them once outside components or with `useMemo`.

## Camera & interaction
- Guided camera between timeline stops (Drei `<CameraControls>`), with optional constrained orbit; never free-fly.
- Clamp distance/polar angles; damping on. Keyboard equivalents for every 3D interaction (arrow keys = prev/next event).
- Pointer events via R3F `onClick/onPointerOver`; set cursor; keep raycast targets simple (invisible low-poly hit meshes).

## Performance budget (mid-range phone must hold ~60fps)
- ≤ 100 draw calls, ≤ 300k triangles on screen, textures ≤ 2k (KTX2/Basis), models as Draco/Meshopt GLB.
- Repeated objects → `<Instances>`/`InstancedMesh`. Text → Drei `<Text>` (SDF) sparingly.
- No per-frame allocations in `useFrame`; mutate refs, never `setState` in `useFrame`.
- Postprocessing: at most bloom + vignette, disabled on low tier and mobile. No SSR, SSAO, DOF by default.
- Dispose of unmounted textures/geometries not managed by R3F. Preload next scene's assets with `useGLTF.preload`.

## Loading & fallbacks
- Load `Stage` and each scene with `next/dynamic(..., { ssr: false })` from a client component; three/R3F must not be in the server render or initial route JS.
- Detect WebGL (`WebGLRenderingContext` + context creation) before mounting the Canvas. Without WebGL, on `prefers-reduced-motion`, or on low-tier devices, render the static fallback (poster image + DOM timeline). Content must be fully reachable without 3D.
- Pause rendering when the tab is hidden or the canvas is off-screen.

## Before finishing
- [ ] Checked with r3f-perf or `renderer.info` (calls, triangles) and Chrome Performance on 4× CPU throttle
- [ ] Fallback path tested with WebGL disabled
- [ ] No console warnings (THREE deprecations, context loss)
