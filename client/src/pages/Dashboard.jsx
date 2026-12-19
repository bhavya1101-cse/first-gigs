import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import api from "../api.js";

export default function Dashboard() {
  const [items, setItems] = useState([]);
  const [stats, setStats] = useState({ byCategory: [], total: 0 });
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);

  const load = async () => {
    const [list, s] = await Promise.all([api.get("/items"), api.get("/items/stats")]);
    setItems(list.data);
    setStats(s.data);
  };

  useEffect(() => {
    load();
  }, []);

  // Send text to AI, then save the analysed result as a new item
  const analyseAndSave = async () => {
    if (!text.trim()) return;
    setBusy(true);
    try {
      const { data: ai } = await api.post("/ai", { text });
      await api.post("/items", {
        title: text.slice(0, 60),
        description: text,
        category: ai.category,
        priority: ai.priority,
        aiSummary: ai.summary,
      });
      setText("");
      load();
    } catch (err) {
      alert(err.response?.data?.error || "AI request failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold">Dashboard</h2>

      {/* AI input */}
      <div className="rounded-2xl bg-white p-5 shadow-sm">
        <textarea rows={3} value={text} onChange={(e) => setText(e.target.value)}
          placeholder="Describe something for the AI to analyse..."
          className="w-full resize-none rounded-lg border border-slate-300 p-3 text-sm outline-none focus:border-slate-900" />
        <button onClick={analyseAndSave} disabled={busy}
          className="mt-3 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white disabled:opacity-50">
          {busy ? "Analysing..." : "Analyse with AI"}
        </button>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {/* Stat + chart */}
        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Total</p>
          <p className="text-3xl font-semibold">{stats.total}</p>
        </div>
        <div className="rounded-2xl bg-white p-5 shadow-sm md:col-span-2">
          <p className="mb-2 text-sm text-slate-500">By category</p>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={stats.byCategory}>
              <XAxis dataKey="_id" fontSize={12} />
              <YAxis allowDecimals={false} fontSize={12} />
              <Tooltip />
              <Bar dataKey="count" fill="#0f172a" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* List */}
      <div className="rounded-2xl bg-white shadow-sm">
        {items.length === 0 && <p className="p-5 text-sm text-slate-500">Nothing yet.</p>}
        {items.map((it) => (
          <Link key={it._id} to={`/items/${it._id}`}
            className="flex items-center justify-between border-b border-slate-100 p-4 last:border-0 hover:bg-slate-50">
            <div>
              <p className="text-sm font-medium">{it.title}</p>
              <p className="text-xs text-slate-500">{it.category}</p>
            </div>
            <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs">P{it.priority}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
