import { Router } from "express";
import auth from "../middleware/auth.js";
import Gig from "../models/Gig.js";
import User from "../models/User.js";
import { askAI, aiConfigured } from "../utils/ai.js";

const router = Router();
router.use(auth);

// Honest pitch helper: improves wording, never adds skills or experience
router.post("/pitch", async (req, res) => {
  try {
    const { gigId, proofAnswer, draft } = req.body;
    if (!aiConfigured()) return res.status(503).json({ error: "AI is not configured on the server" });
    if (!draft && !proofAnswer) return res.status(400).json({ error: "Write a few words first" });

    const [gig, student] = await Promise.all([Gig.findById(gigId), User.findById(req.user.id)]);

    const result = await askAI(`You help a beginner college student write a short, honest pitch for a gig.
STRICT RULES: Use ONLY facts in the student's skills, draft and proof answer. Never invent experience, clients, numbers, tools or achievements. Keep it under 70 words, friendly and confident, first person, no emojis.
Also give up to 2 short tips the student could act on (things to add if true, not made up).

Gig: ${gig?.title} for ${gig?.brand}. Needs: ${(gig?.skills || []).join(", ")}
Student skills: ${(student?.skills || []).join(", ")} (level: ${student?.level})
Student's draft: ${draft || "(empty)"}
Student's proof task answer: ${proofAnswer || "(empty)"}

Return JSON: {"pitch": string, "tips": string[]}`);

    res.json(result);
  } catch (err) {
    res.status(500).json({ error: "AI is busy right now, please try again" });
  }
});

export default router;
