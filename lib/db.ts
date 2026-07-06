import mongoose from "mongoose";

/**
 * Cached mongoose connection for the Next.js server.
 * - The cache lives on `globalThis` so dev hot-reloads reuse one connection.
 * - Failures are remembered briefly so a missing/unreachable database
 *   (e.g. the dummy MONGODB_URI) doesn't add a timeout to every request.
 */
type DbCache = {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
  lastFailureAt: number;
};

const globalForDb = globalThis as unknown as { __dbCache?: DbCache };
const cache: DbCache = (globalForDb.__dbCache ??= {
  conn: null,
  promise: null,
  lastFailureAt: 0,
});

const FAILURE_COOLDOWN_MS = 30_000;

export async function connectDB(): Promise<typeof mongoose> {
  if (cache.conn) return cache.conn;

  if (Date.now() - cache.lastFailureAt < FAILURE_COOLDOWN_MS) {
    throw new Error("Database recently unreachable (cooldown)");
  }

  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is not set");

  cache.promise ??= mongoose.connect(uri, {
    serverSelectionTimeoutMS: 3_000,
  });

  try {
    cache.conn = await cache.promise;
    return cache.conn;
  } catch (err) {
    cache.promise = null;
    cache.lastFailureAt = Date.now();
    throw err;
  }
}

/** True when a database connection can be established right now. */
export async function isDbConnected(): Promise<boolean> {
  try {
    await connectDB();
    return true;
  } catch {
    return false;
  }
}
