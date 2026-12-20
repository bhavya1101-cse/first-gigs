export const SKILLS = [
  "Canva", "Content Writing", "Instagram", "Video Editing", "Photography",
  "Figma", "React", "Tailwind", "Excel", "Public Speaking",
];

export const CATEGORIES = ["Writing", "Design", "Video", "Photography", "Tech"];

// The payment journey, in order
export const JOURNEY = ["applied", "shortlisted", "selected", "submitted", "approved", "paid"];

export const STATUS = {
  applied: { label: "Applied", tone: "bg-stone-100 text-stone-700" },
  shortlisted: { label: "Shortlisted", tone: "bg-sky-50 text-sky-700" },
  selected: { label: "Selected", tone: "bg-violet-50 text-violet-700" },
  submitted: { label: "Work submitted", tone: "bg-amber-50 text-amber-700" },
  approved: { label: "Approved", tone: "bg-teal-50 text-teal-700" },
  paid: { label: "Paid", tone: "bg-mint-soft text-mint-dark" },
  rejected: { label: "Not selected", tone: "bg-rose-50 text-rose-600" },
};

export const XP_PER_LEVEL = 200;

export const BADGES = [
  { name: "First Step", hint: "Send your first application" },
  { name: "Got Picked", hint: "Get selected for a gig" },
  { name: "First Payout", hint: "Get paid for the first time" },
  { name: "First ₹500", hint: "Earn ₹500 in total" },
  { name: "₹2K Club", hint: "Earn ₹2,000 in total" },
];

export const DEMO = {
  student: { email: "student@stgigs.demo", password: "demo1234" },
  employer: { email: "cafe@stgigs.demo", password: "demo1234" },
};

export const rupees = (n) => "₹" + Number(n || 0).toLocaleString("en-IN");

export const timeAgo = (date) => {
  const s = Math.floor((Date.now() - new Date(date)) / 1000);
  if (s < 60) return "just now";
  if (s < 3600) return `${Math.floor(s / 60)}m ago`;
  if (s < 86400) return `${Math.floor(s / 3600)}h ago`;
  return `${Math.floor(s / 86400)}d ago`;
};

export const daysLeft = (date) => {
  if (!date) return null;
  const d = Math.ceil((new Date(date) - Date.now()) / 86400000);
  return d <= 0 ? "Closes today" : `${d} day${d > 1 ? "s" : ""} left`;
};
