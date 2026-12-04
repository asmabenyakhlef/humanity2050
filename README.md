# HUMANITY 2050

**An interactive 3D museum of humanity's recent past and imagined future, walkable in the browser.**

Built for **Nuit de l'Info 2026**.

**Live demo:** https://humanity2050.vercel.app/

![The history gallery, 2006 to 2026](docs/gallery.png)

![Records of the future, floating in space](docs/space.png)

![Next.js](https://img.shields.io/badge/Next.js-16.5-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19.3-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-0.187-000000?logo=threedotjs&logoColor=white)
![React Three Fiber](https://img.shields.io/badge/React_Three_Fiber-9.8-000000?logo=react&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3-06B6D4?logo=tailwindcss&logoColor=white)
![Motion](https://img.shields.io/badge/Motion-14.14-FF0055?logo=framer&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB_Atlas-Mongoose_9.13-47A248?logo=mongodb&logoColor=white)
![Zod](https://img.shields.io/badge/Zod-4.6-3E67B1?logo=zod&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?logo=vercel&logoColor=white)

## The experience

The visit is told as one continuous story rather than a menu:

1. **Start screen**: choose a language, turn the sound on and enter.
2. **Museum, 2006 to 2026**: walk from the lobby through a gallery of 22 documented events, among visitors and public-domain paintings. A guide's voice welcomes you.
3. **The exit door**: at the end of the gallery you leave the museum onto a street at nightfall.
4. **The spaceship**: the street lamps die, a ship descends and its beam lifts you up. Inside, an AI from the future speaks to you.
5. **Space, 2027 to 2046**: swim along a path of 20 records of the future, each one a hologram you can open.
6. **Ending**: a portal brings you back to 2026, with the full archive of every record.

## Features

- First-person 3D museum built with React Three Fiber, with bloom, depth of field and a reflective floor.
- Two acts: real history (2006 to 2026, sourced) and imagined futures (2027 to 2046, clearly labelled as speculative in the data).
- Every exhibit opens a side panel with its story and sources; **F** shows the full record as a hologram.
- A spoken guide and an AI voice (Web Speech API) with on-screen subtitles.
- Procedural ambient sound (Web Audio), silent until the visitor enters.
- Adaptive quality: fewer particles and a lower pixel ratio on small or slow devices.
- Data in MongoDB Atlas, validated with Zod; if the database is unreachable the site serves the validated seed data instead.

## Controls

| Action | Keyboard | Mouse | Touch |
| --- | --- | --- | --- |
| Move | `W` `A` `S` `D` (`Z` `Q` `S` `D` on AZERTY) or arrow keys | | On-screen arrows |
| Run | Hold `Shift` | | Run toggle |
| Look around | | Click the scene to capture the mouse, then move it (drag if capture is unavailable) | Turn buttons |
| Enter an exhibit / leave by the exit | `E` or `Enter` | | Enter button |
| Full record as a hologram | `F` | | |
| Turn the opened object | | Drag | Drag |
| Close / release the mouse | `Esc` | | |
| Skip the entrance or a scripted scene | `Space` | | Skip button |

## Accessibility

- **Reduced motion**: `prefers-reduced-motion` shortens or removes camera moves, fades and transitions.
- **Subtitles**: every line of the guide and the AI is shown as text; sound can be muted and the choice is remembered.
- **No-WebGL fallback**: without WebGL the page shows every exhibit as an accessible list.
- **Languages**: French (default) and English, at `/fr` and `/en`.
- Keyboard-only navigation, semantic HTML and visible focus.

## Getting started

### Prerequisites

- Node.js **22.18 or newer** (see `engines` in `package.json`)
- npm
- A MongoDB Atlas account (the free tier is enough). Without a database the app still runs on the bundled seed data.

### Install

```bash
git clone https://github.com/khalil-chouchen/nuitdinfodefi.git
cd nuitdinfodefi
npm install
```

### Configure the database

```bash
cp .env.example .env.local
```

Then set `MONGODB_URI` in `.env.local`:

1. In [MongoDB Atlas](https://www.mongodb.com/atlas), create a free cluster.
2. Under **Database Access**, create a database user with a password.
3. Under **Network Access**, add your current IP address.
4. Under **Connect > Drivers**, copy the connection string, put in your username and URL-encoded password, and paste it as `MONGODB_URI`.

Check the connection:

```bash
npm run db:check
```

### Seed the database

```bash
npm run seed
```

This validates every record in `content/seed/` with Zod (nothing is written if one is invalid), then upserts the events into Atlas by slug. Seeding does not refresh a running site: restart the dev server or redeploy afterwards.

### Run

```bash
npm run dev        # development server on http://localhost:3000
npm run build      # production build
npm run start      # serve the production build
npm run lint       # ESLint
npm run typecheck  # TypeScript
```

## Project structure

```
content/seed/        event records, one file per year (FR + EN)
docs/                README screenshots
public/art/          public-domain paintings shown in the gallery
scripts/             seed and database-check scripts
src/
  app/               Next.js App Router: the single /[lang] page, layout, global styles
  components/museum/ DOM layer over the 3D scene: HUD, panels, start and ending screens, voices
  config/            tunable values for the museum, space, story and paintings
  dictionaries/      UI text in French and English
  lib/               pure helpers: layout math, i18n, dates, easing
  scenes/Museum/     React Three Fiber scenes: gallery, street, ship, space, shaders, audio
  schemas/           Zod schemas, the source of truth for event types
  server/            database connection, Mongoose model, cached queries
  proxy.ts           redirects paths without a locale to /fr or /en
```

## Configuration

All tunable values live in `src/config/`:

| File | What it controls |
| --- | --- |
| `museum.ts` | Corridor and lobby size, exhibits, exit door, lighting, post-processing effects, quality thresholds, guide voice, memory bar |
| `space.ts` | Walking and running speed, the ship, warp, space scene, intro, arrival, ending timings, sound |
| `story.ts` | Exit sequence, street, abduction and AI contact timings |
| `paintings.ts` | Which paintings hang in the gallery and where |
| `artifacts.ts` | Which 3D object stands in each exhibit case |

UI text lives in `src/dictionaries/fr.json` and `src/dictionaries/en.json`, which must keep the same keys.

## Deployment

The project deploys on [Vercel](https://vercel.com) with no extra configuration:

1. Import the repository in Vercel.
2. Under **Settings > Environment Variables**, add `MONGODB_URI`.
3. In Atlas **Network Access**, allow `0.0.0.0/0`, because Vercel functions do not have fixed IP addresses.
4. Deploy. After running `npm run seed` against the production database, redeploy so the cached pages pick up the new data.

## Team

| Name | Role |
| --- | --- |
| TODO: member name | TODO: role |
| TODO: member name | TODO: role |
| TODO: member name | TODO: role |
| TODO: member name | TODO: role |
