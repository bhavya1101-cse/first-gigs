import { askAI, aiConfigured } from "./ai.js";

// Layer 1: hard rules (always run, instant). Layer 2: AI review (if a key is set).
const RULES = [
  { re: /(registration|joining|training|security|refundable)\s*(fee|amount|deposit|charge)/i, flag: "Asks students to pay a fee", block: true },
  { re: /\b(pay|deposit|transfer)\s+(us|first|upfront|in advance)\b/i, flag: "Asks for payment upfront", block: true },
  { re: /\b(aadhaar|aadhar|pan card|bank (details|account)|otp|upi pin|password)\b/i, flag: "Asks for sensitive personal or bank details", block: true },
  { re: /\b(telegram|whatsapp)\s*(only|group)\b/i, flag: "Moves the conversation off the platform", block: false },
  { re: /\b(guaranteed|earn\s*₹?\s*\d{4,}\s*(daily|per day))\b/i, flag: "Unrealistic earning promises", block: false },
  { re: /\b(crypto|forex|trading|mlm|refer\s*and\s*earn)\b/i, flag: "Looks like a trading or referral scheme", block: false },
];

export async function checkGigTrust(gig) {
  const text = `${gig.title}\n${gig.description || ""}\n${gig.proofTask || ""}`;
  const flags = [];
  let blocked = false;

  for (const r of RULES) {
    if (r.re.test(text)) {
      flags.push(r.flag);
      if (r.block) blocked = true;
    }
  }
  if (gig.beginnerFriendly && Number(gig.pay) > 8000) flags.push("Unusually high pay for a beginner task");

  if (!blocked && aiConfigured()) {
    try {
      const ai = await askAI(`You protect college students from fake or exploitative gig postings.
Review this gig. Flag only real red flags (fees, upfront payment, personal documents, vague work with high pay, unpaid "trial" work that is the full job, off-platform contact).
Return JSON: {"flags": string[] (short phrases, max 3, empty if none), "verdict": "safe" | "review" | "blocked"}

Gig:
${text}
Pay: ₹${gig.pay}`);
      for (const f of ai.flags || []) if (!flags.includes(f)) flags.push(f);
      if (ai.verdict === "blocked") blocked = true;
    } catch (e) {
      console.warn("AI trust check skipped:", e.message);
    }
  }

  return { level: blocked ? "blocked" : flags.length ? "review" : "safe", flags };
}
