---
name: humanity-3d
description: Three.js / React Three Fiber / Drei rules for HUMANITY 2050 — scene structure, lighting, materials, camera controls, interaction, performance budgets, lazy loading and WebGL fallbacks. Use when building or modifying anything in src/scenes/ or any code that imports three, @react-three/fiber or @react-three/drei.
---

# HUMANITY 2050 — 3D

Visual direction (colors, era moods) comes from the `humanity-design` skill; this skill covers implementation.

## Scene structure
- Every file under `src/scenes/` is `"use client"`. One folder per scene: `src/scenes/<Name>/` with `Scene.tsx` and `parts/`.
- One Canvas per page: `src/scenes/Museum/Museum.tsx` (the immersive museum, home route `/[lang]`).
- Museum: `Museum.tsx` (Canvas + DOM HUD), `Scene.tsx`, `parts/`, `artifacts/` (procedural shapes per kind, optional `/public/models/<kind>.glb`), `store.ts` (phase timeline, nearest stop, near/open exhibit). Tunables live in `src/config/museum.ts`, layout math in `src/lib/corridor.ts`.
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
- No downloaded HDRs: `<Environment>` built from `<Lightformer>`s. No shadow maps and no AO pass (N8AO was dropped); contact darkening is baked into the procedural surface maps (`surfaces.ts`: plaster, stone, floor-edge aoMap).
- Museum lighting follows `stage.dim` (hemisphere, ambient, environment, ceiling strips, spot pool, background/fog). Sequences write `stage` (dim, door, flood, fov); parts read it in `useFrame`.
- Only the gallery floor uses `MeshReflectorMaterial` (each reflector renders the scene again). The starfield exists only in space.
- Real lights are a fixed pool (`LightPool`: current stop ± `lightNeighbours`) plus the always-mounted FUTURE door light, so the light count never changes (no shader recompiles). Never mount or unmount a light mid-walk. Other exhibits keep beam, lamp and dust only.
- Render only stops within `renderRadius` of the current one (exhibits, wall segments, ruler).
- `MeshStandardMaterial` by default; `MeshPhysicalMaterial` (transmission, clearcoat) only for hero objects.
- Reuse geometries and materials; define them once outside components or with `useMemo`.

## Camera & interaction
- Museum camera: first-person walk in the lobby and gallery (`Walker`: damped velocity, Shift run, head bob and run FOV off under reduced motion, `lib/rooms.ts` collisions), damped flight in space (`Flyer`, soft bounds), scripted camera during the door and intro sequences. Pointer lock with drag fallback (`PointerLook`).
- Keyboard and touch equivalents for every 3D interaction (WASD/arrows, E, Esc, Space; on-screen buttons on touch screens).
- Pointer events via R3F `onClick/onPointerOver`; set cursor; keep raycast targets simple (invisible low-poly hit meshes).

## Performance budget (mid-range phone must hold ~60fps)
- ≤ 100 draw calls, ≤ 300k triangles on screen, textures ≤ 2k (KTX2/Basis), models as Draco/Meshopt GLB.
- Repeated objects → `<Instances>`/`InstancedMesh`. Text → Drei `<Text>` (SDF) sparingly.
- No per-frame allocations in `useFrame`; mutate refs, never `setState` in `useFrame`.
- Postprocessing (`@react-three/postprocessing`): high tier = bloom, DoF (only while an exhibit is open), noise, vignette, ACES tone mapping; low tier = bloom, vignette, tone mapping. Bloom picks up colors > 1 (`toneMapped={false}`).
- Quality tier: `detectTier()` then `PerformanceMonitor` steps down to low; `AdaptiveDpr` + `performance.regress()` while the camera moves.
- React Compiler lint: never mutate memoized three objects in `useFrame`; hold materials/lights in refs (`<shaderMaterial ref args>`).
- Dispose of unmounted textures/geometries not managed by R3F. Preload next scene's assets with `useGLTF.preload`.

## Loading & fallbacks
- Load `Museum` with `next/dynamic(..., { ssr: false })` from a client component; three/R3F must not be in the server render or initial route JS.
- Detect WebGL before mounting the Canvas; without it render the DOM fallback (exhibit list). Reduced motion keeps 3D but cuts camera moves, breathing, parallax, flicker and dust drift. Content must be fully reachable without 3D.
- Pause rendering when the tab is hidden or the canvas is off-screen.

## Before finishing
- [ ] Checked with r3f-perf or `renderer.info` (calls, triangles) and Chrome Performance on 4× CPU throttle
- [ ] Fallback path tested with WebGL disabled
- [ ] No console warnings (THREE deprecations, context loss)
