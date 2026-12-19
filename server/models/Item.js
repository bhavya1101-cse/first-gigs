import mongoose from "mongoose";

// Generic model — rename/extend tomorrow (Complaint, Expense, Report, ...)
const itemSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: String,
    category: { type: String, default: "general" },
    status: { type: String, enum: ["open", "in-progress", "done"], default: "open" },
    priority: { type: Number, min: 1, max: 5, default: 3 },
    aiSummary: String,
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

export default mongoose.model("Item", itemSchema);
