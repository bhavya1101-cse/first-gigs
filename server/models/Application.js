import mongoose from "mongoose";

export const STATUSES = ["applied", "shortlisted", "selected", "submitted", "approved", "paid", "rejected"];

const applicationSchema = new mongoose.Schema(
  {
    gig: { type: mongoose.Schema.Types.ObjectId, ref: "Gig", required: true },
    student: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    proofAnswer: { type: String, required: true },
    pitch: String,
    workLink: String,
    matchScore: Number,
    matchReasons: [String],
    status: { type: String, enum: STATUSES, default: "applied" },
    history: [{ status: String, at: { type: Date, default: Date.now }, note: String }],
  },
  { timestamps: true }
);

applicationSchema.index({ gig: 1, student: 1 }, { unique: true });

export default mongoose.model("Application", applicationSchema);
