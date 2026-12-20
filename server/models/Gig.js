import mongoose from "mongoose";

const gigSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    brand: { type: String, required: true },
    employer: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    verified: { type: Boolean, default: false },
    category: { type: String, default: "Design" },
    pay: { type: Number, required: true },
    duration: { type: String, default: "2 days" },
    location: { type: String, default: "Remote" },
    skills: [String],
    beginnerFriendly: { type: Boolean, default: true },
    description: String,
    proofTask: String, // 2-minute task that replaces a resume
    deadline: Date,
    status: { type: String, enum: ["open", "closed"], default: "open" },
    trust: {
      level: { type: String, enum: ["safe", "review", "blocked"], default: "safe" },
      flags: [String],
    },
  },
  { timestamps: true }
);

export default mongoose.model("Gig", gigSchema);
