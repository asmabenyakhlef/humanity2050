import type { mongo } from "mongoose";
import { z } from "zod";
import { connectToDatabase } from "../src/server/db.ts";
import { EventModel } from "../src/server/models/Event.ts";
import { getValidatedSeed } from "../src/server/seedData.ts";

const PLACEHOLDER = "YOUR_NEW_URL_ENCODED_PASSWORD";

function fail(message: string): never {
  console.error(`✗ ${message}`);
  process.exit(1);
}

const safeReason = (error: unknown) =>
  error instanceof z.ZodError
    ? error.issues.map((i) => `  ${i.path.join(".")}: ${i.message}`).join("\n")
    : error instanceof Error
      ? error.name === "Error" ? error.message : error.name
      : "unknown error";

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
  let events;
  try {
    events = getValidatedSeed();
  } catch (error) {
    fail(`Seed is invalid; nothing was written.\n${safeReason(error)}`);
  }
  console.log(`✓ Seed valid: ${events.length} events.`);

  const uri = process.env.MONGODB_URI;
  if (!uri) fail("MONGODB_URI is not set. Create .env.local from .env.example.");
  if (uri.includes(PLACEHOLDER)) fail("MONGODB_URI still contains the password placeholder. Edit .env.local first.");

  try {
    const mongoose = await connectToDatabase();
    await EventModel.init();
    await Promise.all(events.map((doc) => new EventModel(doc).validate()));
    await upsertBySlug("events", EventModel.collection, events);
    await mongoose.disconnect();
  } catch (error) {
    fail(`Seeding failed: ${safeReason(error)}`);
  }
}

void main();
