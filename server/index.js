import dns from "dns";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import "dotenv/config";

import authRoutes from "./routes/auth.js";
import gigRoutes from "./routes/gigs.js";
import applicationRoutes from "./routes/applications.js";
import aiRoutes from "./routes/ai.js";
import { seedDatabase } from "./utils/seed.js";
import Gig from "./models/Gig.js";

// Some Indian ISPs block MongoDB SRV lookups — use public DNS
dns.setServers(["8.8.8.8", "1.1.1.1"]);

const app = express();

const allowed = (process.env.CLIENT_URL || "http://localhost:5173").split(",").map((s) => s.trim().replace(/\/+$/, "")).filter(Boolean);
app.use(
  cors({
    // Allow configured URLs, plus localhost and this project's Vercel preview URLs
    origin: (origin, cb) => {
      if (!origin || allowed.includes(origin) || /^http:\/\/localhost:\d+$/.test(origin) || /^https:\/\/hackathon-starter[\w-]*\.vercel\.app$/.test(origin))
        return cb(null, true);
      console.warn("CORS blocked:", origin, "allowed:", allowed);
      cb(null, false);
    },
  })
);
app.use(express.json({ limit: "2mb" }));

// Health check — open this before the demo to wake Render up
app.get("/", (req, res) => res.json({ ok: true, app: "st. Gigs API" }));

app.use("/api/auth", authRoutes);
app.use("/api/gigs", gigRoutes);
app.use("/api/applications", applicationRoutes);
app.use("/api/ai", aiRoutes);

const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("MongoDB connected");
    // First run (or empty DB): load demo data automatically
    if ((await Gig.countDocuments()) === 0) await seedDatabase();
    app.listen(PORT, () => console.log(`st. Gigs API on http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error("MongoDB connection failed:", err.message);
    process.exit(1);
  });
