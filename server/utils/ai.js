// One helper, two providers. Set AI_PROVIDER=gemini or groq in .env.
// Always asks for JSON and returns a parsed object.

async function askGemini(prompt) {
  const model = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${process.env.GEMINI_API_KEY}`;
  const r = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { responseMimeType: "application/json", temperature: 0.4 },
    }),
  });
  const data = await r.json();
  if (!r.ok) throw new Error(data.error?.message || "Gemini error");
  return data.candidates[0].content.parts[0].text;
}

async function askGroq(prompt) {
  const r = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${process.env.GROQ_API_KEY}` },
    body: JSON.stringify({
      model: process.env.GROQ_MODEL || "llama-3.3-70b-versatile",
      messages: [{ role: "user", content: prompt }],
      response_format: { type: "json_object" },
      temperature: 0.4,
    }),
  });
  const data = await r.json();
  if (!r.ok) throw new Error(data.error?.message || "Groq error");
  return data.choices[0].message.content;
}

export async function askAI(prompt) {
  const raw = process.env.AI_PROVIDER === "groq" ? await askGroq(prompt) : await askGemini(prompt);
  return JSON.parse(raw);
}

export const aiConfigured = () =>
  process.env.AI_PROVIDER === "groq" ? !!process.env.GROQ_API_KEY : !!process.env.GEMINI_API_KEY;
