import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ShieldCheck, ShieldAlert, ShieldX, Check } from "lucide-react";
import api, { errorText } from "../../api.js";
import { useToast } from "../../context/ToastContext.jsx";
import { PageTitle } from "../../components/ui.jsx";
import { SKILLS, CATEGORIES } from "../../constants.js";

const EMPTY = {
  title: "", description: "", proofTask: "", pay: "", duration: "2 days", location: "Remote",
  category: "Writing", skills: [], beginnerFriendly: true, deadline: "",
};

// For the demo: shows the scam check in action
const SCAM_EXAMPLE = {
  ...EMPTY,
  title: "Work from home data entry — earn daily",
  description: "Simple typing work. Pay a refundable registration fee of ₹499 to start. Share your Aadhaar and bank details on WhatsApp only.",
  proofTask: "Send your details to start.",
  pay: "15000",
  category: "Tech",
  skills: ["Excel"],
};

const TRUST_UI = {
  safe: { icon: ShieldCheck, tone: "border-mint/30 bg-mint-soft text-mint-dark", title: "Looks safe for students" },
  review: { icon: ShieldAlert, tone: "border-amber-200 bg-amber-50 text-amber-800", title: "Posted, but flagged for review" },
  blocked: { icon: ShieldX, tone: "border-rose-200 bg-rose-50 text-rose-700", title: "Blocked to protect students" },
};

export default function PostGig() {
  const [form, setForm] = useState(EMPTY);
  const [trust, setTrust] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const toast = useToast();
  const navigate = useNavigate();

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const toggleSkill = (s) =>
    setForm({ ...form, skills: form.skills.includes(s) ? form.skills.filter((x) => x !== s) : [...form.skills, s] });

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setTrust(null);
    if (form.skills.length === 0) return setError("Pick at least one skill so we can match students.");
    setBusy(true);
    try {
      const { data } = await api.post("/gigs", { ...form, pay: Number(form.pay), deadline: form.deadline || undefined });
      setTrust(data.trust);
      toast(data.trust.level === "review" ? "Gig posted — flagged for a quick review" : "Gig is live!");
      setTimeout(() => navigate(`/employer/gigs/${data._id}`), data.trust.level === "review" ? 1800 : 600);
    } catch (err) {
      if (err.response?.status === 422) setTrust(err.response.data.trust);
      else setError(errorText(err));
    } finally {
      setBusy(false);
    }
  };

  const T = trust && TRUST_UI[trust.level];

  return (
    <div className="container-page max-w-2xl py-10">
      <PageTitle
        title="Post a gig"
        subtitle="Every gig gets an automatic trust check before students see it."
        action={
          <button type="button" onClick={() => { setForm(SCAM_EXAMPLE); setTrust(null); }} className="text-xs font-medium text-stone-400 underline hover:text-ink">
            Fill a scam example
          </button>
        }
      />

      {T && (
        <div className={`rise mb-6 rounded-2xl border p-5 ${T.tone}`}>
          <p className="flex items-center gap-2 font-semibold"><T.icon size={18} /> {T.title}</p>
          {trust.flags.length > 0 && (
            <ul className="mt-2 space-y-1 text-sm">
              {trust.flags.map((f) => <li key={f}>• {f}</li>)}
            </ul>
          )}
          {trust.level === "blocked" && <p className="mt-3 text-sm">Remove these and try again. Genuine gigs never ask students for money or documents.</p>}
        </div>
      )}

      <form onSubmit={submit} className="card space-y-5 p-6">
        <div>
          <label className="label">Gig title</label>
          <input className="input" required placeholder="e.g. Write 10 Instagram captions" value={form.title} onChange={set("title")} />
        </div>
        <div>
          <label className="label">What needs to be done?</label>
          <textarea rows={3} required className="input resize-none" value={form.description} onChange={set("description")} />
        </div>
        <div>
          <label className="label">2-minute proof task <span className="font-normal text-stone-400">(replaces the resume)</span></label>
          <input className="input" required placeholder="e.g. Write 2 sample captions for our new latte" value={form.proofTask} onChange={set("proofTask")} />
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="label">Pay (₹)</label>
            <input className="input" type="number" min="100" required value={form.pay} onChange={set("pay")} />
          </div>
          <div>
            <label className="label">Duration</label>
            <input className="input" value={form.duration} onChange={set("duration")} />
          </div>
          <div>
            <label className="label">Deadline</label>
            <input className="input" type="date" value={form.deadline} onChange={set("deadline")} />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label">Location</label>
            <input className="input" value={form.location} onChange={set("location")} />
          </div>
          <div>
            <label className="label">Category</label>
            <select className="input" value={form.category} onChange={set("category")}>
              {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
        </div>

        <div>
          <label className="label">Skills needed</label>
          <div className="flex flex-wrap gap-2">
            {SKILLS.map((s) => {
              const on = form.skills.includes(s);
              return (
                <button key={s} type="button" onClick={() => toggleSkill(s)}
                  className={`flex items-center gap-1 rounded-full border px-3 py-1.5 text-sm transition ${
                    on ? "border-ink bg-ink text-white" : "border-stone-200 bg-white text-stone-600 hover:border-stone-300"}`}>
                  {on && <Check size={13} />} {s}
                </button>
              );
            })}
          </div>
        </div>

        <label className="flex items-center gap-2.5 text-sm">
          <input type="checkbox" className="h-4 w-4 accent-[#10b981]" checked={form.beginnerFriendly}
            onChange={(e) => setForm({ ...form, beginnerFriendly: e.target.checked })} />
          Beginner-friendly (no experience needed)
        </label>

        {error && <p className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-600">{error}</p>}
        <button disabled={busy} className="btn-primary w-full py-3">{busy ? "Running trust check…" : "Check & post gig"}</button>
      </form>
    </div>
  );
}
