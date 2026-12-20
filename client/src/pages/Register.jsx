import { useState } from "react";
import { Link, useNavigate, Navigate } from "react-router-dom";
import { Check } from "lucide-react";
import api, { errorText } from "../api.js";
import { useAuth } from "../context/AuthContext.jsx";
import { useToast } from "../context/ToastContext.jsx";
import { SKILLS } from "../constants.js";

export default function Register() {
  const { user, signIn } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const [role, setRole] = useState("student");
  const [form, setForm] = useState({ name: "", email: "", password: "", college: "", company: "", level: "beginner", skills: [] });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (user) return <Navigate to={user.role === "employer" ? "/employer" : "/gigs"} replace />;

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const toggleSkill = (s) =>
    setForm({ ...form, skills: form.skills.includes(s) ? form.skills.filter((x) => x !== s) : [...form.skills, s] });

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    if (role === "student" && form.skills.length === 0) return setError("Pick at least one skill — it's how we match gigs to you.");
    setLoading(true);
    try {
      const { data } = await api.post("/auth/register", { ...form, role });
      signIn(data);
      toast(role === "student" ? "Welcome! Here are gigs picked for you." : "Welcome! Post your first gig.");
      navigate(role === "employer" ? "/employer/post" : "/gigs");
    } catch (err) {
      setError(errorText(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-page flex justify-center py-14">
      <div className="w-full max-w-md rise">
        <h1 className="text-2xl font-bold tracking-tight">Create your account</h1>
        <p className="mt-1 text-sm text-stone-500">No resume needed. Takes 30 seconds.</p>

        <div className="mt-8 grid grid-cols-2 gap-1 rounded-xl bg-stone-100 p-1">
          {[["student", "I'm a student"], ["employer", "I'm hiring"]].map(([r, label]) => (
            <button key={r} type="button" onClick={() => setRole(r)}
              className={`rounded-lg py-2 text-sm font-semibold transition ${role === r ? "bg-white shadow-sm" : "text-stone-500"}`}>
              {label}
            </button>
          ))}
        </div>

        <form onSubmit={submit} className="mt-6 space-y-4">
          <div>
            <label className="label">Your name</label>
            <input className="input" required value={form.name} onChange={set("name")} />
          </div>
          {role === "employer" && (
            <div>
              <label className="label">Business / brand name</label>
              <input className="input" required value={form.company} onChange={set("company")} />
            </div>
          )}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label">Email</label>
              <input className="input" type="email" required value={form.email} onChange={set("email")} />
            </div>
            <div>
              <label className="label">Password</label>
              <input className="input" type="password" required minLength={6} value={form.password} onChange={set("password")} />
            </div>
          </div>

          {role === "student" && (
            <>
              <div>
                <label className="label">College</label>
                <input className="input" placeholder="e.g. BVRIT Narsapur" value={form.college} onChange={set("college")} />
              </div>
              <div>
                <label className="label">What can you do today?</label>
                <div className="flex flex-wrap gap-2">
                  {SKILLS.map((s) => {
                    const on = form.skills.includes(s);
                    return (
                      <button key={s} type="button" onClick={() => toggleSkill(s)}
                        className={`flex items-center gap-1 rounded-full border px-3 py-1.5 text-sm transition ${
                          on ? "border-ink bg-ink text-white" : "border-stone-200 bg-white text-stone-600 hover:border-stone-300"
                        }`}>
                        {on && <Check size={13} />} {s}
                      </button>
                    );
                  })}
                </div>
              </div>
              <div>
                <label className="label">Experience</label>
                <select className="input" value={form.level} onChange={set("level")}>
                  <option value="beginner">Beginner — never been paid for this</option>
                  <option value="intermediate">Done a few projects</option>
                </select>
              </div>
            </>
          )}

          {error && <p className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-600">{error}</p>}
          <button disabled={loading} className="btn-primary w-full py-3">{loading ? "Creating…" : "Create account"}</button>
        </form>

        <p className="mt-6 text-center text-sm text-stone-500">
          Already have an account? <Link to="/login" className="font-semibold text-ink">Log in</Link>
        </p>
      </div>
    </div>
  );
}
