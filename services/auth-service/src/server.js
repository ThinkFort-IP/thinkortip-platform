import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import authRoutes from "./routes/auth.routes.js";
import { connectDB } from "../../../packages/database/src/mongo.js";

dotenv.config({ quiet: true });

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);

const PORT = process.env.PORT || 4003;

if (!process.env.MONGO_URI) {
  console.error("MONGO_URI is missing for auth-service");
  process.exit(1);
}

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Auth Service running on ${PORT}`);
    });
  })
  .catch((err) => console.log(err));
