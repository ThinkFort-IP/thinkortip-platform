import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import gatewayRoutes from "./routes/gateway.routes.js";

dotenv.config({ quiet: true });

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", gatewayRoutes);

app.get("/health", (req, res) => {
  res.json({ gateway: "running" });
});

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`API Gateway running on port ${PORT}`);
});