import "server-only";
import mongoose, { Schema, type Model } from "mongoose";
import type { LocalizedText } from "@/schemas/common";
import { domains, MuseumEvent } from "@/schemas/event";

type Source = MuseumEvent["sources"][number];
type Media = NonNullable<MuseumEvent["media"]>[number];

/** Mirrors src/schemas/event.ts. Field constraints are repeated for the database; Zod stays the source of truth (see the validate hook). */
const localized = new Schema<LocalizedText>(
  { fr: { type: String, required: true }, en: { type: String, required: true } },
  { _id: false },
);

const source = new Schema<Source>(
  {
    title: { type: String, required: true },
    publisher: { type: String, required: true },
    url: { type: String, required: true },
    date: String,
    accessed: { type: String, required: true, match: /^\d{4}-\d{2}-\d{2}$/ },
  },
  { _id: false },
);

const media = new Schema<Media>(
  {
    src: { type: String, required: true },
    alt: { type: localized, required: true },
    credit: { type: String, required: true },
    license: { type: String, required: true },
  },
  { _id: false },
);

// Typed with the Zod type: the compiler checks that this model mirrors src/schemas/event.ts.
const eventSchema = new Schema<MuseumEvent>(
  {
    slug: { type: String, required: true, unique: true, match: /^[a-z0-9]+(-[a-z0-9]+)*$/ },
    kind: { type: String, required: true, enum: ["historical", "speculative"] },
    status: { type: String, required: true, enum: ["draft", "verified"] },
    date: { type: String, required: true, match: /^\d{4}(-\d{2}(-\d{2})?)?$/ },
    title: { type: localized, required: true },
    summary: { type: localized, required: true },
    body: { type: localized, required: true },
    domains: { type: [{ type: String, enum: domains }], required: true },
    regions: { type: [String], required: true },
    sources: { type: [source], required: true },
    confidence: { type: String, enum: ["established", "disputed"] },
    // Optional arrays stay absent (not []) so the Zod era rules keep their meaning.
    basedOn: { type: [String], default: undefined },
    media: { type: [media], default: undefined },
  },
  { collection: "events", versionKey: false, strict: "throw" },
);

eventSchema.index({ date: 1 });

// Word limits and era rules (superRefine) live in Zod only: run the full schema before any document write.
eventSchema.pre("validate", function () {
  const result = MuseumEvent.safeParse(this.toObject());
  if (!result.success) throw new Error(`Invalid event "${this.get("slug")}": ${result.error.issues[0]?.message}`);
});

export const EventModel: Model<MuseumEvent> = mongoose.models.Event ?? mongoose.model<MuseumEvent>("Event", eventSchema);
