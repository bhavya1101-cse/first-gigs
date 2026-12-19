import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import api from "../api.js";

export default function Detail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);

  useEffect(() => {
    api.get(`/items/${id}`).then((r) => setItem(r.data));
  }, [id]);

  const setStatus = async (status) => {
    const { data } = await api.put(`/items/${id}`, { status });
    setItem(data);
  };

  const remove = async () => {
    await api.delete(`/items/${id}`);
    navigate("/");
  };

  if (!item) return <p className="text-sm text-slate-500">Loading...</p>;

  return (
    <div className="max-w-2xl space-y-4">
      <Link to="/" className="text-sm text-slate-500 hover:text-slate-900">← Back</Link>
      <div className="space-y-3 rounded-2xl bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold">{item.title}</h2>
        <p className="text-sm text-slate-600">{item.description}</p>
        {item.aiSummary && (
          <div className="rounded-lg bg-slate-50 p-3 text-sm">
            <span className="font-medium">AI summary: </span>{item.aiSummary}
          </div>
        )}
        <div className="flex gap-2 pt-2">
          {["open", "in-progress", "done"].map((s) => (
            <button key={s} onClick={() => setStatus(s)}
              className={`rounded-lg px-3 py-1.5 text-xs ${item.status === s ? "bg-slate-900 text-white" : "bg-slate-100"}`}>
              {s}
            </button>
          ))}
          <button onClick={remove} className="ml-auto text-xs text-red-600">Delete</button>
        </div>
      </div>
    </div>
  );
}
