import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Lock, Award, Wallet, Zap } from "lucide-react";
import { useAuth } from "../../context/AuthContext.jsx";
import { PageTitle, ProgressBar } from "../../components/ui.jsx";
import { BADGES, XP_PER_LEVEL, rupees } from "../../constants.js";

const XP_WAYS = [
  ["Apply to a gig", 20],
  ["Get shortlisted", 30],
  ["Get selected", 50],
  ["Submit your work", 30],
  ["Get paid", 100],
];

export default function Progress() {
  const { user, refresh } = useAuth();
  useEffect(() => { refresh(); }, []);

  const xp = user?.xp || 0;
  const level = Math.floor(xp / XP_PER_LEVEL) + 1;
  const intoLevel = xp % XP_PER_LEVEL;
  const earned = user?.earnings || 0;
  const badges = new Set(user?.badges || []);

  return (
    <div className="container-page py-10">
      <PageTitle title="Your progress" subtitle="Every gig takes you one step further." />

      <div className="grid gap-4 md:grid-cols-3">
        <div className="card p-5">
          <p className="flex items-center gap-1.5 text-sm text-stone-500"><Wallet size={15} /> Total earned</p>
          <p className="mt-2 text-3xl font-extrabold">{rupees(earned)}</p>
          <div className="mt-4">
            <div className="mb-1.5 flex justify-between text-xs text-stone-500">
              <span>{earned >= 500 ? "First ₹500 unlocked 🎉" : "Towards your first ₹500"}</span>
              <span>{Math.min(100, Math.round((earned / 500) * 100))}%</span>
            </div>
            <ProgressBar value={earned} max={500} />
          </div>
        </div>

        <div className="card p-5">
          <p className="flex items-center gap-1.5 text-sm text-stone-500"><Zap size={15} /> Level</p>
          <p className="mt-2 text-3xl font-extrabold">{level}</p>
          <div className="mt-4">
            <div className="mb-1.5 flex justify-between text-xs text-stone-500">
              <span>{xp} XP</span>
              <span>{XP_PER_LEVEL - intoLevel} XP to level {level + 1}</span>
            </div>
            <ProgressBar value={intoLevel} max={XP_PER_LEVEL} tone="bg-ink" />
          </div>
        </div>

        <div className="card p-5">
          <p className="flex items-center gap-1.5 text-sm text-stone-500"><Award size={15} /> Badges</p>
          <p className="mt-2 text-3xl font-extrabold">{badges.size}<span className="text-lg text-stone-400">/{BADGES.length}</span></p>
          <p className="mt-4 text-xs text-stone-500">Higher levels unlock better-paying gigs.</p>
        </div>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-[1fr_300px]">
        <div>
          <p className="mb-3 text-sm font-semibold text-stone-500">Badges</p>
          <div className="grid gap-3 sm:grid-cols-2">
            {BADGES.map((b) => {
              const got = badges.has(b.name);
              return (
                <div key={b.name} className={`card flex items-center gap-3 p-4 ${got ? "" : "opacity-60"}`}>
                  <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${got ? "bg-mint-soft text-mint-dark" : "bg-stone-100 text-stone-400"}`}>
                    {got ? <Award size={18} /> : <Lock size={16} />}
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{b.name}</p>
                    <p className="text-xs text-stone-500">{got ? "Unlocked" : b.hint}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div>
          <p className="mb-3 text-sm font-semibold text-stone-500">How to earn XP</p>
          <div className="card divide-y divide-stone-100">
            {XP_WAYS.map(([t, x]) => (
              <div key={t} className="flex justify-between px-4 py-3 text-sm">
                <span>{t}</span>
                <span className="font-semibold text-mint-dark">+{x}</span>
              </div>
            ))}
          </div>
          <Link to="/gigs" className="btn-primary mt-4 w-full">Find your next gig</Link>
        </div>
      </div>
    </div>
  );
}
