import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import careerRoutes from "./routes/career.routes.js";
import { connectDB } from "../../../packages/database/src/mongo.js";

dotenv.config({ quiet: true });

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/careers", careerRoutes);

const PORT = process.env.PORT || 4002;

if (!process.env.MONGO_URI) {
  console.error("MONGO_URI is missing for career-service");
  process.exit(1);
}

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Career Service running on ${PORT}`);
    });
  })
  .catch((err) => console.log(err));
