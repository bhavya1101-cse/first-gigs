import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Briefcase, ChevronRight, Users } from "lucide-react";
import api, { errorText } from "../../api.js";
import { useAuth } from "../../context/AuthContext.jsx";
import { CardSkeleton, EmptyState, ErrorState, PageTitle, Verified } from "../../components/ui.jsx";
import { rupees, daysLeft } from "../../constants.js";

export default function EmployerHome() {
  const { user } = useAuth();
  const [gigs, setGigs] = useState([]);
  const [state, setState] = useState("loading");
  const [error, setError] = useState("");

  const load = async () => {
    setState("loading");
    try {
      const { data } = await api.get("/gigs/mine");
      setGigs(data);
      setState("ready");
    } catch (err) {
      setError(errorText(err));
      setState("error");
    }
  };

  useEffect(() => { load(); }, []);

  const open = gigs.filter((g) => g.status === "open").length;
  const total = gigs.reduce((s, g) => s + g.applicants, 0);
  const fresh = gigs.reduce((s, g) => s + g.newApplicants, 0);

  return (
    <div className="container-page py-10">
      <PageTitle
        title={<span className="flex items-center gap-2">{user?.company} <Verified verified={user?.verified} /></span>}
        subtitle="Find skilled students, fast and safely."
        action={<Link to="/employer/post" className="btn-primary"><Plus size={16} /> Post a gig</Link>}
      />

      <div className="mb-8 grid grid-cols-3 gap-3">
        {[["Open gigs", open], ["Applicants", total], ["New to review", fresh]].map(([l, v]) => (
          <div key={l} className="card p-4">
            <p className="text-xs text-stone-500">{l}</p>
            <p className="mt-1 text-2xl font-bold">{state === "ready" ? v : "–"}</p>
          </div>
        ))}
      </div>

      {state === "loading" && <CardSkeleton rows={3} />}
      {state === "error" && <ErrorState message={error} onRetry={load} />}
      {state === "ready" && gigs.length === 0 && (
        <EmptyState icon={Briefcase} title="No gigs yet" text="Post your first gig — it goes live after a quick trust check." to="/employer/post" cta="Post a gig" />
      )}
      {state === "ready" && gigs.length > 0 && (
        <div className="space-y-3">
          {gigs.map((g, i) => (
            <Link key={g._id} to={`/employer/gigs/${g._id}`} className="card rise flex items-center justify-between gap-4 p-5 transition hover:border-stone-300"
              style={{ animationDelay: `${i * 40}ms` }}>
              <div className="min-w-0">
                <p className="truncate font-semibold">{g.title}</p>
                <p className="mt-1 text-xs text-stone-500">
                  {rupees(g.pay)} · {g.duration} · {g.status === "open" ? daysLeft(g.deadline) || "Open" : "Closed"}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-3">
                {g.newApplicants > 0 && (
                  <span className="rounded-full bg-mint-soft px-2.5 py-1 text-xs font-semibold text-mint-dark">{g.newApplicants} new</span>
                )}
                <span className="flex items-center gap-1 text-sm text-stone-500"><Users size={15} /> {g.applicants}</span>
                <ChevronRight size={18} className="text-stone-400" />
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
