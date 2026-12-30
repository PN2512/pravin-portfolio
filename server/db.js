import mongoose from "mongoose";

const globalCache = globalThis;

if (!globalCache.__mongooseCache) {
  globalCache.__mongooseCache = { conn: null, promise: null };
}

export async function connectToDatabase() {
  const uri = process.env.MONGODB_URI || process.env.MONGO_URI;
  if (!uri) {
    return null;
  }

  if (globalCache.__mongooseCache.conn) {
    return globalCache.__mongooseCache.conn;
  }

  if (!globalCache.__mongooseCache.promise) {
    globalCache.__mongooseCache.promise = mongoose
      .connect(uri, {
        bufferCommands: false,
        maxPoolSize: 5,
        serverSelectionTimeoutMS: 5000,
      })
      .then((m) => m)
      .catch((err) => {
        globalCache.__mongooseCache.promise = null;
        throw err;
      });
  }

  globalCache.__mongooseCache.conn = await globalCache.__mongooseCache.promise;
  return globalCache.__mongooseCache.conn;
}
