---
name: humanity-content
description: Content rules for HUMANITY 2050 exhibits — sourcing and accuracy for real events 2006–2026, explicit labeling of speculative future events 2026–2046, museum-label writing style, and the event data schema. Use when researching, writing, editing, or fact-checking any event or era, seed data in content/seed/, or the event schema in src/schemas/.
---

# HUMANITY 2050 — Content

## Two kinds of events, never mixed up
| | `historical` | `speculative` |
|---|---|---|
| Years | 2006 – present (verify the current date; nothing after it) | after present – 2046 |
| Truth | Verifiable fact | Plausible fiction, extrapolated from real trends |
| Sources | ≥ 2 reliable sources required | ≥ 1 real source for the *trend* it extrapolates |
| Label in UI | none needed | always visibly marked "Speculative" |

- A speculative event must never use real living people as actors, invent quotes from real people, or be phrased as fact about the real present.
- If a historical fact can't be verified, leave it out or mark `confidence: "disputed"`; never fill gaps by guessing.

## Reliable sources (in order)
Primary records (official reports, court documents, scientific papers, UN/WHO/IPCC/World Bank data) → established news agencies (Reuters, AP, AFP, BBC) → encyclopedias for orientation only. No blogs, social posts, or AI-generated summaries as sources. Record access dates.

## Selection
Balance regions, domains (science, climate, technology, politics, culture, health, economy) and perspectives. Prefer events with lasting consequences over news spikes. Describe contested topics neutrally and attribute claims.

## Writing style (museum label)
- **Title**: ≤ 8 words, concrete, no clickbait.
- **Summary**: 1 sentence, ≤ 25 words — what happened.
- **Body**: 60–120 words — context, what happened, why it matters. Plain language, active voice, past tense for history.
- Speculative body is written as a 2050 curator looking back, and still reads as clearly imagined.
- No superlatives without evidence, no moralizing, no exclamation marks.

## Schema
Implemented as Zod in `src/schemas/event.ts` (source of truth; types via `z.infer`), mirrored by the Mongoose model in `src/server/models/`. Field shape:
```ts
export type EventKind = "historical" | "speculative";
export type Domain = "science" | "climate" | "technology" | "politics"
  | "culture" | "health" | "economy" | "space" | "society";
type Localized = { fr: string; en: string };   // both required; FR is the default locale

export interface Source { title: string; publisher: string; url: string; date?: string; accessed: string }

export interface MuseumEvent {
  slug: string;               // unique, kebab-case, "2008-global-financial-crisis"; used in URLs
  kind: EventKind;
  status: "draft" | "verified"; // verified = all checks below passed; drafts may have < 2 sources
  date: string;               // ISO "YYYY", "YYYY-MM" or "YYYY-MM-DD"
  title: Localized;           // word limits apply per language
  summary: Localized;
  body: Localized;
  domains: Domain[];
  regions: string[];          // ISO 3166 codes or "global"
  sources: Source[];          // historical ≥ 2; speculative = trend sources
  confidence?: "established" | "disputed";   // historical only
  basedOn?: string[];         // speculative only: slugs of historical events it extrapolates
  media?: { src: string; alt: Localized; credit: string; license: string }[];
}
```
- Encode the rules above in Zod refinements (e.g. verified historical ⇒ `sources.length >= 2`; `basedOn` only on speculative).
- Author content in `content/seed/<year>.ts` (one file per year, reviewed in git); `npm run seed` validates and upserts to MongoDB by `slug`. Don't hand-edit events in Atlas.
- Write FR and EN together; translate meaning, not words. FR typography: `’` apostrophes, « guillemets », non-breaking space before `: ; ? !`.
- Only cite URLs that were actually fetched and confirmed; `accessed` is that date. Promote to `verified` only after the checklist below.

## Before finishing
- [ ] Every historical date and figure checked against its sources
- [ ] Every speculative event has `kind: "speculative"` and is dated after the present
- [ ] Media has alt text, credit and a license that permits use
