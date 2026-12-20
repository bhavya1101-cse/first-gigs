import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import auth from "../middleware/auth.js";

const router = Router();

const makeToken = (user) =>
  jwt.sign({ id: user._id, name: user.name, role: user.role }, process.env.JWT_SECRET, { expiresIn: "7d" });

router.post("/register", async (req, res) => {
  try {
    const { name, email, password, role, college, skills, level, company } = req.body;
    if (!name || !email || !password) return res.status(400).json({ error: "Name, email and password are required" });
    if (password.length < 6) return res.status(400).json({ error: "Password must be at least 6 characters" });
    if (await User.findOne({ email })) return res.status(400).json({ error: "This email is already registered" });

    const user = await User.create({
      name,
      email,
      password: await bcrypt.hash(password, 10),
      role: role === "employer" ? "employer" : "student",
      college,
      skills: Array.isArray(skills) ? skills : [],
      level,
      company: company || name,
    });
    res.json({ token: makeToken(user), user: user.toPublic() });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email: (email || "").toLowerCase() });
    if (!user || !(await bcrypt.compare(password || "", user.password)))
      return res.status(400).json({ error: "Wrong email or password" });
    res.json({ token: makeToken(user), user: user.toPublic() });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/me", auth, async (req, res) => {
  const user = await User.findById(req.user.id);
  user ? res.json(user.toPublic()) : res.status(404).json({ error: "User not found" });
});

router.put("/me", auth, async (req, res) => {
  const { skills, level, college } = req.body;
  const user = await User.findByIdAndUpdate(req.user.id, { skills, level, college }, { new: true });
  res.json(user.toPublic());
});

export default router;
