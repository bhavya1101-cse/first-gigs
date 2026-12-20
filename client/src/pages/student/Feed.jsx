import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Search, SearchX } from "lucide-react";
import api, { errorText } from "../../api.js";
import { useAuth } from "../../context/AuthContext.jsx";
import GigCard from "../../components/GigCard.jsx";
import { CardSkeleton, EmptyState, ErrorState, ProgressBar } from "../../components/ui.jsx";
import { rupees } from "../../constants.js";

const TABS = [
  { id: "match", label: "Best match" },
  { id: "starter", label: "Starter gigs" },
  { id: "all", label: "All" },
];

export default function Feed() {
  const { user } = useAuth();
  const [gigs, setGigs] = useState([]);
  const [state, setState] = useState("loading");
  const [error, setError] = useState("");
  const [tab, setTab] = useState("match");
  const [q, setQ] = useState("");

  const load = async () => {
    setState("loading");
    try {
      const { data } = await api.get("/gigs");
      setGigs(data);
      setState("ready");
    } catch (err) {
      setError(errorText(err));
      setState("error");
    }
  };

  useEffect(() => { load(); }, []);

  const shown = useMemo(() => {
    let list = gigs;
    if (tab === "match") list = list.filter((g) => g.match.score >= 55);
    if (tab === "starter") list = list.filter((g) => g.beginnerFriendly && g.pay <= 600);
    if (tab === "all") list = [...list].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    if (q.trim()) {
      const s = q.toLowerCase();
      list = list.filter((g) => [g.title, g.brand, g.category, ...(g.skills || [])].join(" ").toLowerCase().includes(s));
    }
    return list;
  }, [gigs, tab, q]);

  const earned = user?.earnings || 0;

  return (
    <div className="container-page py-10">
      {/* Greeting + first ₹500 */}
      <div className="mb-8 grid gap-4 md:grid-cols-[1fr_280px] md:items-end">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Hi {user?.name?.split(" ")[0]} 👋</h1>
          <p className="mt-1 text-sm text-stone-500">Gigs picked for {user?.skills?.slice(0, 3).join(", ") || "your skills"}.</p>
        </div>
        <Link to="/progress" className="card block p-4 transition hover:border-stone-300">
          <div className="mb-2 flex justify-between text-xs">
            <span className="font-semibold">{earned >= 500 ? "First ₹500 unlocked 🎉" : "Your first ₹500"}</span>
            <span className="text-stone-500">{rupees(Math.min(earned, 500))} / ₹500</span>
          </div>
          <ProgressBar value={earned} max={500} />
        </Link>
      </div>

      {/* Filters */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-1 rounded-xl bg-stone-100 p-1">
          {TABS.map((t) => (
            <button key={t.id} onClick={() => setTab(t.id)}
              className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${tab === t.id ? "bg-white shadow-sm" : "text-stone-500"}`}>
              {t.label}
            </button>
          ))}
        </div>
        <div className="relative w-full sm:w-64">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
          <input className="input pl-9" placeholder="Search gigs or skills" value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
      </div>

      {state === "loading" && <CardSkeleton rows={4} />}
      {state === "error" && <ErrorState message={error} onRetry={load} />}
      {state === "ready" && shown.length === 0 && (
        <EmptyState icon={SearchX} title="No gigs here yet"
          text={q ? "Try a different search." : "Try 'All' to see every open gig, or add more skills to get better matches."} />
      )}
      {state === "ready" && shown.length > 0 && (
        <div className="grid gap-3 md:grid-cols-2">
          {shown.map((g, i) => <GigCard key={g._id} gig={g} index={i} />)}
        </div>
      )}
    </div>
  );
}
