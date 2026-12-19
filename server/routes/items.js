import { Router } from "express";
import Item from "../models/Item.js";
import auth from "../middleware/auth.js";

const router = Router();
router.use(auth);

// List (newest first)
router.get("/", async (req, res) => {
  res.json(await Item.find().sort({ createdAt: -1 }));
});

// Stats for dashboard charts
router.get("/stats", async (req, res) => {
  const byStatus = await Item.aggregate([{ $group: { _id: "$status", count: { $sum: 1 } } }]);
  const byCategory = await Item.aggregate([{ $group: { _id: "$category", count: { $sum: 1 } } }]);
  res.json({ byStatus, byCategory, total: await Item.countDocuments() });
});

router.get("/:id", async (req, res) => {
  const item = await Item.findById(req.params.id);
  item ? res.json(item) : res.status(404).json({ error: "Not found" });
});

router.post("/", async (req, res) => {
  try {
    res.status(201).json(await Item.create({ ...req.body, owner: req.user.id }));
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.put("/:id", async (req, res) => {
  res.json(await Item.findByIdAndUpdate(req.params.id, req.body, { new: true }));
});

router.delete("/:id", async (req, res) => {
  await Item.findByIdAndDelete(req.params.id);
  res.json({ ok: true });
});

export default router;
