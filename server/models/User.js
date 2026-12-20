import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true },
    role: { type: String, enum: ["student", "employer"], default: "student" },

    // Student
    college: String,
    skills: [String],
    level: { type: String, enum: ["beginner", "intermediate"], default: "beginner" },
    xp: { type: Number, default: 0 },
    earnings: { type: Number, default: 0 },
    badges: [String],

    // Employer
    company: String,
    verified: { type: Boolean, default: false },
  },
  { timestamps: true }
);

userSchema.methods.toPublic = function () {
  const u = this.toObject();
  delete u.password;
  return u;
};

export default mongoose.model("User", userSchema);
