import "server-only";
import mongoose from "mongoose";

type MongooseCache = { conn: typeof mongoose | null; promise: Promise<typeof mongoose> | null };

declare global {
  var mongooseCache: MongooseCache | undefined;
}

// Survives hot reloads in dev and is reused across requests in the same server instance.
const cache: MongooseCache = (globalThis.mongooseCache ??= { conn: null, promise: null });

/**
 * Returns a shared Mongoose connection, connecting on first use.
 * Errors never include the connection string.
 */
export async function connectToDatabase(): Promise<typeof mongoose> {
  if (cache.conn) return cache.conn;

  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI is not set. Copy .env.example to .env.local and fill it in.");
  }

  cache.promise ??= mongoose.connect(uri, {
    bufferCommands: false, // fail fast instead of queueing queries while disconnected
    serverSelectionTimeoutMS: 10_000,
  });

  try {
    cache.conn = await cache.promise;
  } catch (error) {
    cache.promise = null; // allow a retry on the next call
    const reason = error instanceof Error ? error.name : "UnknownError";
    throw new Error(`MongoDB connection failed (${reason}).`, { cause: error });
  }

  return cache.conn;
}
