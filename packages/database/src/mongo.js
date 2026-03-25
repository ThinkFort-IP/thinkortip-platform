import mongoose from "mongoose";

export const connectDB = async () => {
  const dbName = process.env.MONGO_DB_NAME || "ThinkFortIPDB";
  await mongoose.connect(process.env.MONGO_URI, { dbName });
};
