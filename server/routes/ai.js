import { Router } from "express";

const router = Router();

/*
  One AI route, two providers. Set in .env:
    AI_PROVIDER=gemini   (uses GEMINI_API_KEY, GEMINI_MODEL)
    AI_PROVIDER=groq     (uses GROQ_API_KEY,   GROQ_MODEL)
  Always returns JSON so the frontend can render it as cards/charts.
*/

async function askGemini(prompt) {
  const model = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${process.env.GEMINI_API_KEY}`;
  const r = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { responseMimeType: "application/json" },
    }),
  });
  const data = await r.json();
  if (!r.ok) throw new Error(data.error?.message || "Gemini error");
  return data.candidates[0].content.parts[0].text;
}

async function askGroq(prompt) {
  const r = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
    },
    body: JSON.stringify({
      model: process.env.GROQ_MODEL || "llama-3.3-70b-versatile",
      messages: [{ role: "user", content: prompt }],
      response_format: { type: "json_object" },
    }),
  });
  const data = await r.json();
  if (!r.ok) throw new Error(data.error?.message || "Groq error");
  return data.choices[0].message.content;
}

// POST /api/ai  { "text": "...", "task": "optional instruction" }
router.post("/", async (req, res) => {
  try {
    const { text, task } = req.body;
    if (!text) return res.status(400).json({ error: "text is required" });

    // Change this prompt tomorrow to fit the problem statement
    const prompt = `${task || "Analyse the following input."}
Respond ONLY with JSON in this shape:
{"summary": string, "category": string, "priority": number (1-5), "suggestions": string[]}

Input:
${text}`;

    const raw = process.env.AI_PROVIDER === "groq" ? await askGroq(prompt) : await askGemini(prompt);
    res.json(JSON.parse(raw));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
