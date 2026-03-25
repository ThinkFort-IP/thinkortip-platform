import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import blogRoutes from "./routes/blog.routes.js";
import { connectDB } from "../../../packages/database/src/mongo.js";
dotenv.config({ quiet: true });

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/blogs", blogRoutes);

const PORT = process.env.PORT || 4001;

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Blog Service running on ${PORT}`);
    });
  })
  .catch((err) => console.log(err));
