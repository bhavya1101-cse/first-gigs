import { Link, Navigate } from "react-router-dom";
import { ShieldCheck, PenLine, Route, Trophy, BadgeCheck, Sparkles, ArrowRight, Check } from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";
import useDemoLogin from "../hooks/useDemoLogin.js";

const PROBLEMS = [
  { q: "“Every gig wants experience.”", a: "Beginners get filtered out before anyone sees what they can do." },
  { q: "“Is this even real?”", a: "Fake internships ask students to pay a registration fee." },
  { q: "“Did they see my application?”", a: "No updates, no idea when — or if — the money arrives." },
];

const STEPS = [
  { icon: Sparkles, title: "Pick your skills", text: "30 seconds. No resume needed." },
  { icon: Route, title: "See gigs that fit", text: "Each gig shows why it suits you." },
  { icon: PenLine, title: "Prove it in 2 minutes", text: "A tiny real task replaces the resume." },
  { icon: ShieldCheck, title: "Track until paid", text: "Every step, until money reaches you." },
];

const DIFFERENT = [
  { icon: PenLine, title: "Proof over resume", text: "Students are judged on a small real task, so a first-year with zero experience gets a fair shot." },
  { icon: ShieldCheck, title: "Scam check on every gig", text: "Postings asking for fees, upfront payment or Aadhaar/bank details are blocked before students see them." },
  { icon: BadgeCheck, title: "Payment you can see", text: "Once selected, st. secures the payment and releases it when the work is approved." },
  { icon: Trophy, title: "Earning feels like progress", text: "XP, levels and a First ₹500 milestone turn one gig into the next." },
];

export default function Home() {
  const { user } = useAuth();
  const { demo, loading } = useDemoLogin();
  if (user) return <Navigate to={user.role === "employer" ? "/employer" : "/gigs"} replace />;

  return (
    <div>
      {/* Hero */}
      <section className="container-page grid items-center gap-12 pb-20 pt-14 md:grid-cols-2 md:pt-20">
        <div className="rise">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white px-3 py-1 text-xs font-medium text-stone-600">
            <span className="h-1.5 w-1.5 rounded-full bg-mint" /> For first-time student earners
          </p>
          <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight md:text-5xl">
            Your first ₹500.
            <br />
            <span className="text-stone-400">Without the scams.</span>
          </h1>
          <p className="mt-5 max-w-md text-stone-600">
            Find gigs that match what you can do today, prove it with a 2-minute task instead of a resume,
            and track every step until you're paid.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button onClick={() => demo("student")} disabled={!!loading} className="btn-primary px-5 py-3">
              {loading === "student" ? "Opening…" : "Try as a student"} <ArrowRight size={16} />
            </button>
            <button onClick={() => demo("employer")} disabled={!!loading} className="btn-ghost px-5 py-3">
              {loading === "employer" ? "Opening…" : "Try as a brand"}
            </button>
          </div>
          <p className="mt-3 text-xs text-stone-400">Demo accounts, no sign-up needed.</p>
        </div>

        {/* Hero visual: one gig card + journey */}
        <div className="rise relative mx-auto w-full max-w-sm" style={{ animationDelay: "120ms" }}>
          <div className="card p-5 shadow-sm">
            <div className="flex items-start justify-between">
              <div>
                <p className="flex items-center gap-1 text-xs font-medium text-stone-500">
                  Brew & Bloom Café <BadgeCheck size={14} className="text-mint" />
                </p>
                <p className="mt-1 font-semibold">Write 10 Instagram captions</p>
              </div>
              <p className="text-lg font-bold">₹500</p>
            </div>
            <p className="mt-4 flex items-center gap-1.5 text-xs text-stone-600">
              <Sparkles size={13} className="text-mint" /> You already know Content Writing
            </p>
            <div className="mt-5 space-y-2.5 border-t border-stone-100 pt-4">
              {["Applied", "Selected · payment secured", "Paid ₹500"].map((s, i) => (
                <div key={s} className="flex items-center gap-2.5 text-sm">
                  <span className={`flex h-5 w-5 items-center justify-center rounded-full ${i < 2 ? "bg-mint text-white" : "border border-stone-200 text-stone-300"}`}>
                    <Check size={12} strokeWidth={3} />
                  </span>
                  <span className={i < 2 ? "" : "text-stone-400"}>{s}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="card absolute -bottom-12 -right-4 hidden px-4 py-3 shadow-sm sm:block">
            <p className="text-xs text-stone-500">First ₹500</p>
            <div className="mt-1.5 h-1.5 w-32 overflow-hidden rounded-full bg-stone-100">
              <div className="h-full w-3/4 rounded-full bg-mint" />
            </div>
          </div>
        </div>
      </section>

      {/* Problem */}
      <section className="border-y border-stone-200/70 bg-white py-16">
        <div className="container-page">
          <p className="text-sm font-semibold text-mint-dark">The problem</p>
          <h2 className="mt-2 max-w-xl text-2xl font-bold tracking-tight md:text-3xl">
            Students have skills. They don't have a safe way to earn their first rupee.
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {PROBLEMS.map((p) => (
              <div key={p.q}>
                <p className="font-semibold">{p.q}</p>
                <p className="mt-1.5 text-sm text-stone-500">{p.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="container-page scroll-mt-20 py-20">
        <p className="text-sm font-semibold text-mint-dark">How it works</p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight md:text-3xl">From zero to paid, in four steps.</h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 md:grid-cols-4">
          {STEPS.map((s, i) => (
            <div key={s.title} className="card p-5">
              <div className="flex items-center justify-between">
                <s.icon size={20} className="text-mint-dark" />
                <span className="text-xs font-semibold text-stone-300">0{i + 1}</span>
              </div>
              <p className="mt-6 font-semibold">{s.title}</p>
              <p className="mt-1 text-sm text-stone-500">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* What's different */}
      <section id="different" className="scroll-mt-20 bg-ink py-20 text-white">
        <div className="container-page">
          <p className="text-sm font-semibold text-mint">Why st. Gigs is different</p>
          <h2 className="mt-2 max-w-xl text-2xl font-bold tracking-tight md:text-3xl">
            Not another job board. A trusted path to the first payout.
          </h2>
          <div className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2">
            {DIFFERENT.map((d) => (
              <div key={d.title} className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10">
                  <d.icon size={18} className="text-mint" />
                </div>
                <div>
                  <p className="font-semibold">{d.title}</p>
                  <p className="mt-1 text-sm text-stone-400">{d.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Employers */}
      <section id="employers" className="container-page scroll-mt-20 py-20">
        <div className="card grid gap-8 p-8 md:grid-cols-2 md:p-10">
          <div>
            <p className="text-sm font-semibold text-mint-dark">For brands & small businesses</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight">Hire students you can trust — without reading 50 resumes.</h2>
            <p className="mt-3 text-sm text-stone-500">
              Applicants are ranked by skill fit, and every one shows a real proof task. Shortlist, select and
              release payment in one place.
            </p>
            <button onClick={() => demo("employer")} disabled={!!loading} className="btn-primary mt-6">
              See the brand dashboard <ArrowRight size={16} />
            </button>
          </div>
          <ul className="space-y-3 self-center text-sm">
            {["Ranked applicants with proof tasks", "AI trust check before your gig goes live", "Simple pipeline: shortlist → select → approve → pay", "Verified badge for genuine brands"].map((t) => (
              <li key={t} className="flex items-center gap-2.5">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-mint-soft text-mint-dark">
                  <Check size={12} strokeWidth={3} />
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="container-page text-center">
        <h2 className="text-2xl font-bold tracking-tight md:text-3xl">Ready for your first payout?</h2>
        <div className="mt-6 flex justify-center gap-3">
          <Link to="/register" className="btn-primary px-5 py-3">Create free account</Link>
          <button onClick={() => demo("student")} disabled={!!loading} className="btn-ghost px-5 py-3">Explore the demo</button>
        </div>
      </section>
    </div>
  );
}
