import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Inbox, ShieldCheck, Send } from "lucide-react";
import api, { errorText } from "../../api.js";
import { useAuth } from "../../context/AuthContext.jsx";
import { useToast } from "../../context/ToastContext.jsx";
import { CardSkeleton, EmptyState, ErrorState, PageTitle, StatusPill, Verified } from "../../components/ui.jsx";
import { StepTracker, HistoryList } from "../../components/Timeline.jsx";
import { rupees } from "../../constants.js";

function SubmitWork({ app, onDone }) {
  const [link, setLink] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const toast = useToast();
  const { setUser } = useAuth();

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const { data } = await api.patch(`/applications/${app._id}/status`, { status: "submitted", workLink: link });
      if (data.user) setUser(data.user);
      toast("Work submitted! +30 XP");
      onDone();
    } catch (err) {
      setError(errorText(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} className="mt-5 rounded-xl bg-violet-50/60 p-4">
      <p className="flex items-center gap-1.5 text-sm font-semibold text-violet-800">
        <ShieldCheck size={15} /> {rupees(app.gig.pay)} is secured for you. Submit your work to get paid.
      </p>
      <div className="mt-3 flex gap-2">
        <input className="input" type="url" required placeholder="Link to your work (Drive, Canva, GitHub…)" value={link} onChange={(e) => setLink(e.target.value)} />
        <button disabled={busy} className="btn-primary shrink-0"><Send size={15} /> {busy ? "…" : "Submit"}</button>
      </div>
      {error && <p className="mt-2 text-sm text-rose-600">{error}</p>}
    </form>
  );
}

export default function Applications() {
  const [apps, setApps] = useState([]);
  const [state, setState] = useState("loading");
  const [error, setError] = useState("");
  const { refresh } = useAuth();

  const load = async () => {
    try {
      const { data } = await api.get("/applications/mine");
      setApps(data.filter((a) => a.gig));
      setState("ready");
      refresh();
    } catch (err) {
      setError(errorText(err));
      setState("error");
    }
  };

  useEffect(() => { load(); }, []);

  const active = apps.filter((a) => !["paid", "rejected"].includes(a.status));
  const done = apps.filter((a) => ["paid", "rejected"].includes(a.status));

  const Section = ({ title, list }) =>
    list.length > 0 && (
      <div className="space-y-3">
        <p className="text-sm font-semibold text-stone-500">{title}</p>
        {list.map((a) => (
          <div key={a._id} className="card rise p-5">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="flex items-center gap-1.5 text-xs font-medium text-stone-500">{a.gig.brand} <Verified verified={a.gig.verified} /></p>
                <Link to={`/gigs/${a.gig._id}`} className="mt-0.5 block font-semibold hover:underline">{a.gig.title}</Link>
              </div>
              <div className="flex shrink-0 flex-col items-end gap-1.5">
                <span className="font-bold">{rupees(a.gig.pay)}</span>
                <StatusPill status={a.status} />
              </div>
            </div>

            <div className="mt-5"><StepTracker status={a.status} /></div>
            {a.status === "selected" && <SubmitWork app={a} onDone={load} />}

            <details className="mt-4 text-sm">
              <summary className="cursor-pointer text-stone-500 hover:text-ink">Activity</summary>
              <div className="mt-3"><HistoryList history={a.history} /></div>
            </details>
          </div>
        ))}
      </div>
    );

  return (
    <div className="container-page py-10">
      <PageTitle title="My applications" subtitle="Every step, until the money reaches you." />
      {state === "loading" && <CardSkeleton rows={3} />}
      {state === "error" && <ErrorState message={error} onRetry={load} />}
      {state === "ready" && apps.length === 0 && (
        <EmptyState icon={Inbox} title="No applications yet" text="Starter gigs need no experience — try one today." to="/gigs" cta="Find a gig" />
      )}
      {state === "ready" && apps.length > 0 && (
        <div className="space-y-8">
          <Section title={`In progress · ${active.length}`} list={active} />
          <Section title="Completed" list={done} />
        </div>
      )}
    </div>
  );
}
