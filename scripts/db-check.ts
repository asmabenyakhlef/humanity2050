/**
 * Safe Atlas connection test: `npm run db:check`.
 * Prints no connection string or password; creates no collections or data.
 */
import { connectToDatabase } from "../src/server/db.ts";

const PLACEHOLDER = "YOUR_NEW_URL_ENCODED_PASSWORD";
const redact = (text: string) =>
  text.replace(/mongodb(\+srv)?:\/\/\S+/g, "mongodb+srv://[redacted]");

function fail(message: string): never {
  console.error(`✗ ${message}`);
  process.exit(1);
}

function hintFor(text: string): string {
  if (/auth/i.test(text)) return "Check the username/password in .env.local and URL-encode special characters.";
  if (/ServerSelection|ETIMEDOUT|ECONNREFUSED|querySrv|ENOTFOUND/i.test(text))
    return "Check your network and that your IP is in Atlas → Network Access.";
  return "See the error above.";
}

async function main() {
  const uri = process.env.MONGODB_URI;
  if (!uri) fail("MONGODB_URI is not set. Create .env.local from .env.example.");
  if (uri.includes(PLACEHOLDER)) fail("MONGODB_URI still contains the password placeholder. Edit .env.local first.");

  try {
    const mongoose = await connectToDatabase();
    const db = mongoose.connection.db;
    if (!db) fail("Connected, but no database handle is available.");
    await db.command({ ping: 1 });
    console.log(`✓ Connected to MongoDB Atlas. Database "${db.databaseName}" responded to ping.`);
    await mongoose.disconnect();
  } catch (error) {
    const cause = error instanceof Error && error.cause instanceof Error ? error.cause : undefined;
    const detail = redact(`${error instanceof Error ? error.message : String(error)} ${cause ? `${cause.name}: ${cause.message}` : ""}`);
    fail(`${detail.trim()}\n  Hint: ${hintFor(detail)}`);
  }
}

void main();
