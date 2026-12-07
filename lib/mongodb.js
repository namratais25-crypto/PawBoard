import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  // The app can still run in demo mode without MongoDB.
  console.warn("MONGODB_URI is not set. Using temporary in-memory demo storage.");
}

let cached = globalThis.mongooseCache;
if (!cached) cached = globalThis.mongooseCache = { conn: null, promise: null };

export async function connectDB() {
  if (!MONGODB_URI) return null;
  if (cached.conn) return cached.conn;
  if (!cached.promise) {
    cached.promise = mongoose.connect(MONGODB_URI, {
      bufferCommands: false,
    });
  }
  try {
    cached.conn = await cached.promise;
  } catch (error) {
    cached.promise = null;
    throw error;
  }
  return cached.conn;
}
