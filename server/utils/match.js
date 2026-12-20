// Skill match is plain JavaScript on purpose: instant, explainable, never fails in a demo.

const norm = (s) => s.trim().toLowerCase();

export function computeMatch(student, gig) {
  const mine = new Set((student.skills || []).map(norm));
  const needed = gig.skills || [];
  const have = needed.filter((s) => mine.has(norm(s)));
  const missing = needed.filter((s) => !mine.has(norm(s)));

  const skillPart = needed.length ? (have.length / needed.length) * 75 : 40;
  const beginnerPart = gig.beginnerFriendly ? (student.level === "beginner" ? 15 : 10) : student.level === "beginner" ? 0 : 10;
  const trustPart = gig.verified ? 9 : 3;
  const score = Math.min(99, Math.round(skillPart + beginnerPart + trustPart));

  const reasons = [];
  if (have.length) reasons.push(`You already know ${have.slice(0, 2).join(" and ")}`);
  if (gig.beginnerFriendly) reasons.push("No experience needed");
  if (gig.verified) reasons.push("Verified brand, payment protected by st.");
  if (missing.length) reasons.push(`Picking up ${missing[0]} would make you a stronger fit`);

  return { score, reasons, have, missing };
}
