import { Router } from "express";
import Gig from "../models/Gig.js";
import User from "../models/User.js";
import Application from "../models/Application.js";
import auth, { requireRole } from "../middleware/auth.js";
import { computeMatch } from "../utils/match.js";
import { checkGigTrust } from "../utils/trust.js";

const router = Router();
router.use(auth);

// Student feed — every open, non-blocked gig with a personal match score
router.get("/", async (req, res) => {
  const student = await User.findById(req.user.id);
  const gigs = await Gig.find({ status: "open", "trust.level": { $ne: "blocked" } }).lean();
  const applied = new Set(
    (await Application.find({ student: req.user.id }).select("gig")).map((a) => String(a.gig))
  );

  const withMatch = gigs
    .map((g) => ({ ...g, match: computeMatch(student, g), applied: applied.has(String(g._id)) }))
    .sort((a, b) => b.match.score - a.match.score);
  res.json(withMatch);
});

// Employer — my gigs with applicant counts
router.get("/mine", requireRole("employer"), async (req, res) => {
  const gigs = await Gig.find({ employer: req.user.id }).sort({ createdAt: -1 }).lean();
  const counts = await Application.aggregate([
    { $match: { gig: { $in: gigs.map((g) => g._id) } } },
    { $group: { _id: "$gig", total: { $sum: 1 }, fresh: { $sum: { $cond: [{ $eq: ["$status", "applied"] }, 1, 0] } } } },
  ]);
  const byGig = Object.fromEntries(counts.map((c) => [String(c._id), c]));
  res.json(gigs.map((g) => ({ ...g, applicants: byGig[g._id]?.total || 0, newApplicants: byGig[g._id]?.fresh || 0 })));
});

// Trust check preview (before posting)
router.post("/check", requireRole("employer"), async (req, res) => {
  res.json(await checkGigTrust(req.body));
});

router.post("/", requireRole("employer"), async (req, res) => {
  try {
    const employer = await User.findById(req.user.id);
    const { title, description, pay } = req.body;
    if (!title || !description || !pay) return res.status(400).json({ error: "Title, description and pay are required" });

    const trust = await checkGigTrust(req.body);
    if (trust.level === "blocked")
      return res.status(422).json({ error: "This gig was blocked to protect students", trust });

    const gig = await Gig.create({
      ...req.body,
      employer: employer._id,
      brand: employer.company || employer.name,
      verified: employer.verified,
      trust,
    });
    res.status(201).json(gig);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.get("/:id", async (req, res) => {
  const gig = await Gig.findById(req.params.id).lean();
  if (!gig) return res.status(404).json({ error: "Gig not found" });
  const user = await User.findById(req.user.id);
  const application = await Application.findOne({ gig: gig._id, student: req.user.id }).lean();
  res.json({ ...gig, match: user.role === "student" ? computeMatch(user, gig) : null, application });
});

router.patch("/:id", requireRole("employer"), async (req, res) => {
  const gig = await Gig.findOneAndUpdate({ _id: req.params.id, employer: req.user.id }, { status: req.body.status }, { new: true });
  gig ? res.json(gig) : res.status(404).json({ error: "Gig not found" });
});

export default router;
