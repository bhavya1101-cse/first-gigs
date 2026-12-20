import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Clock, MapPin, Sparkles, ShieldCheck, Wand2, PartyPopper, Lightbulb } from "lucide-react";
import api, { errorText } from "../../api.js";
import { useAuth } from "../../context/AuthContext.jsx";
import { useToast } from "../../context/ToastContext.jsx";
import { CardSkeleton, ErrorState, MatchPill, StatusPill, Verified } from "../../components/ui.jsx";
import { StepTracker } from "../../components/Timeline.jsx";
import { rupees, daysLeft } from "../../constants.js";

export default function GigDetail() {
  const { id } = useParams();
  const { setUser } = useAuth();
  const toast = useToast();
  const [gig, setGig] = useState(null);
  const [state, setState] = useState("loading");
  const [error, setError] = useState("");

  const [proof, setProof] = useState("");
  const [pitch, setPitch] = useState("");
  const [tips, setTips] = useState([]);
  const [aiBusy, setAiBusy] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const [justApplied, setJustApplied] = useState(false);

  const load = async () => {
    setState("loading");
    try {
      const { data } = await api.get(`/gigs/${id}`);
      setGig(data);
      setState("ready");
    } catch (err) {
      setError(errorText(err));
      setState("error");
    }
  };

  useEffect(() => { load(); }, [id]);

  const improvePitch = async () => {
    setAiBusy(true);
    setFormError("");
    try {
      const { data } = await api.post("/ai/pitch", { gigId: id, proofAnswer: proof, draft: pitch });
      setPitch(data.pitch || pitch);
      setTips(data.tips || []);
    } catch (err) {
      setFormError(errorText(err, "AI couldn't help right now — your own words work great too."));
    } finally {
      setAiBusy(false);
    }
  };

  const apply = async (e) => {
    e.preventDefault();
    setFormError("");
    setSubmitting(true);
    try {
      const { data } = await api.post("/applications", { gigId: id, proofAnswer: proof, pitch });
      setUser(data.user);
      setGig({ ...gig, application: data.application });
      setJustApplied(true);
      toast("Applied! +20 XP");
    } catch (err) {
      setFormError(errorText(err));
    } finally {
      setSubmitting(false);
    }
  };

  if (state === "loading") return <div className="container-page py-10"><CardSkeleton rows={2} /></div>;
  if (state === "error") return <div className="container-page py-10"><ErrorState message={error} onRetry={load} /></div>;

  const app = gig.application;

  return (
    <div className="container-page py-10">
      <Link to="/gigs" className="mb-6 inline-flex items-center gap-1.5 text-sm text-stone-500 hover:text-ink">
        <ArrowLeft size={16} /> All gigs
      </Link>

      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        {/* Left: gig info */}
        <div className="space-y-6">
          <div className="card p-6">
            <div className="flex items-center gap-1.5 text-sm font-medium text-stone-500">
              {gig.brand} <Verified verified={gig.verified} />
            </div>
            <h1 className="mt-1 text-2xl font-bold tracking-tight">{gig.title}</h1>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-stone-500">
              <span className="flex items-center gap-1"><Clock size={14} /> {gig.duration}</span>
              <span className="flex items-center gap-1"><MapPin size={14} /> {gig.location}</span>
              {gig.deadline && <span>{daysLeft(gig.deadline)}</span>}
            </div>
            <p className="mt-5 leading-relaxed text-stone-700">{gig.description}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {gig.skills.map((s) => (
                <span key={s} className={`rounded-full px-3 py-1 text-xs font-medium ${
                  gig.match?.have.includes(s) ? "bg-mint-soft text-mint-dark" : "bg-stone-100 text-stone-600"}`}>{s}</span>
              ))}
            </div>
          </div>

          {/* Apply / status */}
          {app ? (
            <div className="card rise p-6">
              {justApplied && (
                <div className="mb-5 flex items-center gap-3 rounded-xl bg-mint-soft p-4 text-sm text-mint-dark">
                  <PartyPopper size={20} /> <span><b>Application sent!</b> We'll update you at every step.</span>
                </div>
              )}
              <div className="mb-5 flex items-center justify-between">
                <p className="font-semibold">Your application</p>
                <StatusPill status={app.status} />
              </div>
              <StepTracker status={app.status} />
              <Link to="/applications" className="btn-ghost mt-6">Track in My applications</Link>
            </div>
          ) : (
            <form onSubmit={apply} className="card space-y-5 p-6">
              <div>
                <p className="font-semibold">Apply with proof, not a resume</p>
                <p className="mt-1 text-sm text-stone-500">Show what you can do in about 2 minutes.</p>
              </div>

              <div className="rounded-xl bg-stone-50 p-4 text-sm">
                <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">Proof task</p>
                <p className="mt-1 font-medium">{gig.proofTask}</p>
              </div>
              <textarea rows={4} className="input resize-none" placeholder="Your answer…" value={proof} onChange={(e) => setProof(e.target.value)} />

              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label className="text-sm font-medium text-stone-700">Short pitch <span className="font-normal text-stone-400">(optional)</span></label>
                  <button type="button" onClick={improvePitch} disabled={aiBusy || (!proof && !pitch)}
                    className="flex items-center gap-1 text-xs font-semibold text-mint-dark disabled:opacity-40">
                    <Wand2 size={13} /> {aiBusy ? "Polishing…" : "Polish with AI"}
                  </button>
                </div>
                <textarea rows={3} className="input resize-none" placeholder="Why you'd love to do this…" value={pitch} onChange={(e) => setPitch(e.target.value)} />
                <p className="mt-1.5 text-xs text-stone-400">AI only rewrites what you wrote. It never adds skills you don't have.</p>
                {tips.length > 0 && (
                  <div className="mt-3 space-y-1.5 rounded-xl border border-amber-100 bg-amber-50/60 p-3">
                    {tips.map((t) => (
                      <p key={t} className="flex gap-2 text-xs text-amber-800"><Lightbulb size={13} className="mt-0.5 shrink-0" /> {t}</p>
                    ))}
                  </div>
                )}
              </div>

              {formError && <p className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-600">{formError}</p>}
              <button disabled={submitting} className="btn-primary w-full py-3">
                {submitting ? "Sending…" : `Apply for ${rupees(gig.pay)}`}
              </button>
            </form>
          )}
        </div>

        {/* Right: why it fits + trust */}
        <aside className="space-y-4">
          <div className="card p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-stone-500">You'll earn</p>
              {gig.match && <MatchPill score={gig.match.score} />}
            </div>
            <p className="mt-1 text-3xl font-extrabold">{rupees(gig.pay)}</p>
          </div>

          {gig.match && (
            <div className="card p-5">
              <p className="mb-3 flex items-center gap-1.5 text-sm font-semibold"><Sparkles size={15} className="text-mint" /> Why this fits you</p>
              <ul className="space-y-2">
                {gig.match.reasons.map((r) => (
                  <li key={r} className="flex gap-2 text-sm text-stone-600">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-stone-400" /> {r}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="card p-5">
            <p className="flex items-center gap-1.5 text-sm font-semibold"><ShieldCheck size={15} className="text-mint" /> Payment protected</p>
            <p className="mt-2 text-sm text-stone-500">
              When you're selected, st. secures {rupees(gig.pay)} and releases it once your work is approved.
              You'll never be asked to pay anything.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
