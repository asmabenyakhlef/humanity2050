import "server-only";
import mongoose, { Schema, type Model } from "mongoose";
import type { LocalizedText } from "@/schemas/common";
import { Exhibition } from "@/schemas/exhibition";

/** Mirrors src/schemas/exhibition.ts; Zod stays the source of truth (see the validate hook). */
const localized = new Schema<LocalizedText>(
  { fr: { type: String, required: true }, en: { type: String, required: true } },
  { _id: false },
);

// Typed with the Zod type: the compiler checks that this model mirrors src/schemas/exhibition.ts.
const exhibitionSchema = new Schema<Exhibition>(
  {
    slug: { type: String, required: true, unique: true, match: /^[a-z0-9]+(-[a-z0-9]+)*$/ },
    title: { type: localized, required: true },
    summary: { type: localized, required: true },
    eventSlugs: {
      type: [String],
      required: true,
      validate: { validator: (v: string[]) => v.length > 0, message: "at least one event" },
    },
    type: { type: String, required: true, enum: ["permanent", "temporary"] },
    status: { type: String, required: true, enum: ["planned", "open"] },
  },
  { collection: "exhibitions", versionKey: false, strict: "throw" },
);

exhibitionSchema.pre("validate", function () {
  const result = Exhibition.safeParse(this.toObject());
  if (!result.success) throw new Error(`Invalid exhibition "${this.get("slug")}": ${result.error.issues[0]?.message}`);
});

export const ExhibitionModel: Model<Exhibition> = mongoose.models.Exhibition ?? mongoose.model<Exhibition>("Exhibition", exhibitionSchema);
