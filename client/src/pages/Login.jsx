import { useState } from "react";
import { Link, useNavigate, Navigate } from "react-router-dom";
import api, { errorText } from "../api.js";
import { useAuth } from "../context/AuthContext.jsx";
import useDemoLogin from "../hooks/useDemoLogin.js";

export default function Login() {
  const { user, signIn } = useAuth();
  const { demo, loading: demoLoading } = useDemoLogin();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  if (user) return <Navigate to={user.role === "employer" ? "/employer" : "/gigs"} replace />;

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { data } = await api.post("/auth/login", form);
      signIn(data);
      navigate(data.user.role === "employer" ? "/employer" : "/gigs");
    } catch (err) {
      setError(errorText(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-page flex justify-center py-16">
      <div className="w-full max-w-sm rise">
        <h1 className="text-2xl font-bold tracking-tight">Welcome back</h1>
        <p className="mt-1 text-sm text-stone-500">Log in to continue earning.</p>

        <form onSubmit={submit} className="mt-8 space-y-4">
          <div>
            <label className="label">Email</label>
            <input className="input" type="email" required value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </div>
          <div>
            <label className="label">Password</label>
            <input className="input" type="password" required value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })} />
          </div>
          {error && <p className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-600">{error}</p>}
          <button disabled={loading} className="btn-primary w-full py-3">{loading ? "Logging in…" : "Log in"}</button>
        </form>

        <div className="my-6 flex items-center gap-3 text-xs text-stone-400">
          <div className="h-px flex-1 bg-stone-200" /> or try a demo <div className="h-px flex-1 bg-stone-200" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <button onClick={() => demo("student")} disabled={!!demoLoading} className="btn-ghost">
            {demoLoading === "student" ? "Opening…" : "Student"}
          </button>
          <button onClick={() => demo("employer")} disabled={!!demoLoading} className="btn-ghost">
            {demoLoading === "employer" ? "Opening…" : "Brand"}
          </button>
        </div>

        <p className="mt-8 text-center text-sm text-stone-500">
          New here? <Link to="/register" className="font-semibold text-ink">Create an account</Link>
        </p>
      </div>
    </div>
  );
}
