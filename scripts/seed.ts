/**
 * `npm run seed`: validates content/seed with Zod (no database access if invalid),
 * then upserts events and exhibitions into MongoDB by slug. Idempotent: only new or changed
 * records are written. Prints counts only, never the URI.
 */
import type { mongo } from "mongoose";
import { z } from "zod";
import { connectToDatabase } from "../src/server/db.ts";
import { EventModel } from "../src/server/models/Event.ts";
import { ExhibitionModel } from "../src/server/models/Exhibition.ts";
import { getValidatedSeed } from "../src/server/seedData.ts";

const PLACEHOLDER = "YOUR_NEW_URL_ENCODED_PASSWORD";

function fail(message: string): never {
  console.error(`✗ ${message}`);
  process.exit(1);
}

/** Only messages we produce (or error names) are printed: driver errors can embed connection details. */
const safeReason = (error: unknown) =>
  error instanceof z.ZodError
    ? error.issues.map((i) => `  ${i.path.join(".")}: ${i.message}`).join("\n")
    : error instanceof Error
      ? error.name === "Error" ? error.message : error.name
      : "unknown error";

/**
 * Replaces each new or changed document by slug (the driver keeps the existing _id).
 * MongoDB reports identical replacements as modified, so unchanged records are detected here and skipped.
 */
async function upsertBySlug<T extends { slug: string }>(label: string, collection: mongo.Collection<mongo.Document>, docs: T[]) {
  const stored = new Map(
    (await collection.find({}, { projection: { _id: 0 } }).toArray()).map((doc) => [String(doc.slug), JSON.stringify(doc)]),
  );
  const changed = docs.filter((doc) => stored.get(doc.slug) !== JSON.stringify(doc));
  if (changed.length > 0) {
    await collection.bulkWrite(
      changed.map((doc) => ({ replaceOne: { filter: { slug: doc.slug }, replacement: doc, upsert: true } })),
    );
  }
  const inserted = changed.filter((doc) => !stored.has(doc.slug)).length;
  const seedSlugs = new Set(docs.map((doc) => doc.slug));
  const stale = [...stored.keys()].filter((slug) => !seedSlugs.has(slug)).length;
  console.log(
    `✓ ${label}: ${docs.length} in seed — ${inserted} inserted, ${changed.length - inserted} updated, ${docs.length - changed.length} unchanged` +
      (stale ? ` · ${stale} in database but not in seed (left untouched)` : ""),
  );
}

async function main() {
  let seed;
  try {
    seed = getValidatedSeed();
  } catch (error) {
    fail(`Seed is invalid; nothing was written.\n${safeReason(error)}`);
  }
  console.log(`✓ Seed valid: ${seed.events.length} events, ${seed.exhibitions.length} exhibitions.`);

  const uri = process.env.MONGODB_URI;
  if (!uri) fail("MONGODB_URI is not set. Create .env.local from .env.example.");
  if (uri.includes(PLACEHOLDER)) fail("MONGODB_URI still contains the password placeholder. Edit .env.local first.");

  try {
    const mongoose = await connectToDatabase();
    await Promise.all([EventModel.init(), ExhibitionModel.init()]); // builds the unique slug indexes
    // Every document also passes the Mongoose model (field rules + its Zod hook) before anything is written.
    await Promise.all([
      ...seed.events.map((doc) => new EventModel(doc).validate()),
      ...seed.exhibitions.map((doc) => new ExhibitionModel(doc).validate()),
    ]);
    await upsertBySlug("events", EventModel.collection, seed.events);
    await upsertBySlug("exhibitions", ExhibitionModel.collection, seed.exhibitions);
    await mongoose.disconnect();
  } catch (error) {
    fail(`Seeding failed: ${safeReason(error)}`);
  }
}

void main();
