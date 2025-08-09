import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI as string;
if (!MONGODB_URI) {
  throw new Error("MONGODB_URI not set in .env.local");
}

let cached = (global as any)._mongoClientPromise as Promise<typeof mongoose> | undefined;

export default async function connectDB() {
  if (mongoose.connection.readyState >= 1) {
    return mongoose;
  }

  if (!cached) {
    cached = mongoose.connect(MONGODB_URI, {
      // options if needed
    });
    (global as any)._mongoClientPromise = cached;
  }

  await cached;
  return mongoose;
}
