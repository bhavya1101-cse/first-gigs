import { Router } from "express";
import Application from "../models/Application.js";
import Gig from "../models/Gig.js";
import User from "../models/User.js";
import auth, { requireRole } from "../middleware/auth.js";
import { computeMatch } from "../utils/match.js";
import { applyProgress } from "../utils/xp.js";

const router = Router();
router.use(auth);

// Who can move an application to which status
const FLOW = {
  employer: { applied: ["shortlisted", "rejected"], shortlisted: ["selected", "rejected"], submitted: ["approved"], approved: ["paid"] },
  student: { selected: ["submitted"] },
};

const NOTES = {
  applied: "Application sent",
  shortlisted: "You're shortlisted!",
  selected: "You're selected — payment is secured by st.",
  submitted: "Work submitted for review",
  approved: "Work approved",
  paid: "Payment released to you",
  rejected: "Not selected this time",
};

// Student applies with a proof task instead of a resume
router.post("/", requireRole("student"), async (req, res) => {
  try {
    const { gigId, proofAnswer, pitch } = req.body;
    if (!proofAnswer || proofAnswer.trim().length < 20)
      return res.status(400).json({ error: "Please complete the proof task (at least a couple of lines)" });

    const [gig, student] = await Promise.all([Gig.findById(gigId), User.findById(req.user.id)]);
    if (!gig || gig.status !== "open") return res.status(404).json({ error: "This gig is no longer open" });
    if (await Application.findOne({ gig: gigId, student: student._id }))
      return res.status(400).json({ error: "You already applied to this gig" });

    const match = computeMatch(student, gig);
    const app = await Application.create({
      gig: gigId,
      student: student._id,
      proofAnswer,
      pitch,
      matchScore: match.score,
      matchReasons: match.reasons,
      history: [{ status: "applied", note: NOTES.applied }],
    });

    applyProgress(student, "applied");
    await student.save();
    res.status(201).json({ application: app, user: student.toPublic() });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/mine", requireRole("student"), async (req, res) => {
  res.json(await Application.find({ student: req.user.id }).populate("gig").sort({ updatedAt: -1 }));
});

// Employer: applicants for one gig, best fit first
router.get("/gig/:gigId", requireRole("employer"), async (req, res) => {
  const gig = await Gig.findOne({ _id: req.params.gigId, employer: req.user.id });
  if (!gig) return res.status(404).json({ error: "Gig not found" });
  const apps = await Application.find({ gig: gig._id })
    .populate("student", "name college skills level xp badges earnings")
    .sort({ matchScore: -1 });
  res.json({ gig, applications: apps });
});

router.patch("/:id/status", async (req, res) => {
  try {
    const { status, workLink } = req.body;
    const app = await Application.findById(req.params.id).populate("gig");
    if (!app) return res.status(404).json({ error: "Application not found" });

    const isEmployer = req.user.role === "employer" && String(app.gig.employer) === req.user.id;
    const isStudent = req.user.role === "student" && String(app.student) === req.user.id;
    const allowed = (isEmployer ? FLOW.employer : isStudent ? FLOW.student : {})[app.status] || [];
    if (!allowed.includes(status)) return res.status(400).json({ error: `Can't move from ${app.status} to ${status}` });

    if (status === "submitted") {
      if (!workLink) return res.status(400).json({ error: "Add a link to your work" });
      app.workLink = workLink;
    }

    app.status = status;
    app.history.push({ status, note: NOTES[status] });
    await app.save();

    const student = await User.findById(app.student);
    applyProgress(student, status, app.gig.pay);
    await student.save();

    res.json({ application: app, user: isStudent ? student.toPublic() : undefined });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
