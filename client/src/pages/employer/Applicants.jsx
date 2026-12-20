import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Users, ExternalLink, GraduationCap } from "lucide-react";
import api, { errorText } from "../../api.js";
import { useToast } from "../../context/ToastContext.jsx";
import { CardSkeleton, EmptyState, ErrorState, MatchPill, StatusPill } from "../../components/ui.jsx";
import { StepTracker } from "../../components/Timeline.jsx";
import { rupees } from "../../constants.js";

// Next actions an employer can take at each stage
const ACTIONS = {
  applied: [{ to: "shortlisted", label: "Shortlist", primary: true }, { to: "rejected", label: "Pass" }],
  shortlisted: [{ to: "selected", label: "Select & secure payment", primary: true }, { to: "rejected", label: "Pass" }],
  submitted: [{ to: "approved", label: "Approve work", primary: true }],
  approved: [{ to: "paid", label: "Release payment", primary: true, mint: true }],
};

const WAITING = {
  selected: "Waiting for the student to submit work",
  paid: "Paid — thank you for hiring a student!",
  rejected: "Not selected",
};

export default function Applicants() {
  const { id } = useParams();
  const toast = useToast();
  const [data, setData] = useState(null);
  const [state, setState] = useState("loading");
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState(null);

  const load = async () => {
    try {
      const res = await api.get(`/applications/gig/${id}`);
      setData(res.data);
      setState("ready");
    } catch (err) {
      setError(errorText(err));
      setState("error");
    }
  };

  useEffect(() => { load(); }, [id]);

  const move = async (app, to) => {
    if (to === "paid" && !confirm(`Release ${rupees(data.gig.pay)} to ${app.student.name}?`)) return;
    setBusyId(app._id);
    try {
      await api.patch(`/applications/${app._id}/status`, { status: to });
      toast(to === "paid" ? `${rupees(data.gig.pay)} released to ${app.student.name.split(" ")[0]} 🎉` : "Updated");
      await load();
    } catch (err) {
      toast(errorText(err), "error");
    } finally {
      setBusyId(null);
    }
  };

  if (state === "loading") return <div className="container-page py-10"><CardSkeleton rows={3} /></div>;
  if (state === "error") return <div className="container-page py-10"><ErrorState message={error} onRetry={load} /></div>;

  const { gig, applications } = data;

  return (
    <div className="container-page py-10">
      <Link to="/employer" className="mb-6 inline-flex items-center gap-1.5 text-sm text-stone-500 hover:text-ink">
        <ArrowLeft size={16} /> My gigs
      </Link>

      <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">{gig.title}</h1>
          <p className="mt-1 text-sm text-stone-500">{rupees(gig.pay)} · {applications.length} applicants · ranked by skill fit</p>
        </div>
        {gig.trust?.level === "review" && (
          <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">Under trust review</span>
        )}
      </div>

      {applications.length === 0 ? (
        <EmptyState icon={Users} title="No applicants yet" text="Students who match your skills will see this gig in their feed." />
      ) : (
        <div className="space-y-4">
          {applications.map((a, i) => (
            <div key={a._id} className="card rise p-5" style={{ animationDelay: `${i * 50}ms` }}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-semibold">{a.student.name}</p>
                  <p className="mt-0.5 flex items-center gap-1 text-xs text-stone-500">
                    <GraduationCap size={13} /> {a.student.college} · {a.student.level === "beginner" ? "First-timer" : "Some experience"}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <MatchPill score={a.matchScore} />
                  <StatusPill status={a.status} />
                </div>
              </div>

              <div className="mt-4 rounded-xl bg-stone-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">Proof task answer</p>
                <p className="mt-1 text-sm leading-relaxed">{a.proofAnswer}</p>
                {a.pitch && <p className="mt-3 border-t border-stone-200 pt-3 text-sm italic text-stone-600">“{a.pitch}”</p>}
              </div>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {a.student.skills.map((s) => (
                  <span key={s} className={`rounded-full px-2.5 py-0.5 text-xs ${gig.skills.includes(s) ? "bg-mint-soft text-mint-dark" : "bg-stone-100 text-stone-500"}`}>{s}</span>
                ))}
              </div>

              {a.workLink && (
                <a href={a.workLink} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-violet-700 hover:underline">
                  <ExternalLink size={14} /> View submitted work
                </a>
              )}

              <div className="mt-5"><StepTracker status={a.status} /></div>

              <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-stone-100 pt-4">
                {(ACTIONS[a.status] || []).map((act) => (
                  <button key={act.to} disabled={busyId === a._id} onClick={() => move(a, act.to)}
                    className={act.mint ? "btn-mint" : act.primary ? "btn-primary" : "btn-ghost"}>
                    {busyId === a._id && act.primary ? "…" : act.to === "paid" ? `${act.label} · ${rupees(gig.pay)}` : act.label}
                  </button>
                ))}
                {WAITING[a.status] && <p className="text-sm text-stone-500">{WAITING[a.status]}</p>}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
