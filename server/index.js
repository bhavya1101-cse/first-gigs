import dns from "dns";
dns.setServers(["8.8.8.8", "1.1.1.1"]);
const app = express();
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import "dotenv/config";

import authRoutes from "./routes/auth.js";
import itemRoutes from "./routes/items.js";
import aiRoutes from "./routes/ai.js";

// Allow the frontend (local + Vercel) to call this API
const allowed = (process.env.CLIENT_URL || "http://localhost:5173").split(",");
app.use(cors({ origin: allowed }));
app.use(express.json({ limit: "5mb" }));

// Health check — open this URL before the demo to wake Render up
app.get("/", (req, res) => res.json({ ok: true, message: "API running" }));

app.use("/api/auth", authRoutes);
app.use("/api/items", itemRoutes);
app.use("/api/ai", aiRoutes);

const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(PORT, () => console.log(`Server on http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error("MongoDB connection failed:", err.message);
    process.exit(1);
  });
