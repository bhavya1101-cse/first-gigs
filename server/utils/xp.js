// Progress layer: every step towards getting paid earns XP.
export const XP_FOR = { applied: 20, shortlisted: 30, selected: 50, submitted: 30, paid: 100 };
export const XP_PER_LEVEL = 200;

export function applyProgress(student, status, pay = 0) {
  student.xp = (student.xp || 0) + (XP_FOR[status] || 0);
  const badges = new Set(student.badges || []);

  if (status === "applied") badges.add("First Step");
  if (status === "selected") badges.add("Got Picked");
  if (status === "paid") {
    student.earnings = (student.earnings || 0) + pay;
    badges.add("First Payout");
    if (student.earnings >= 500) badges.add("First ₹500");
    if (student.earnings >= 2000) badges.add("₹2K Club");
  }
  student.badges = [...badges];
}
