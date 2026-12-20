import { Link } from "react-router-dom";
import { BadgeCheck, RefreshCw, WifiOff } from "lucide-react";
import { STATUS } from "../constants.js";

export function PageTitle({ title, subtitle, action }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-stone-500">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

export function StatusPill({ status }) {
  const s = STATUS[status] || STATUS.applied;
  return <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${s.tone}`}>{s.label}</span>;
}

export function Verified({ verified }) {
  if (!verified) return null;
  return <BadgeCheck size={15} className="shrink-0 text-mint" aria-label="Verified brand" />;
}

export function MatchPill({ score }) {
  const tone = score >= 80 ? "bg-mint-soft text-mint-dark" : score >= 55 ? "bg-amber-50 text-amber-700" : "bg-stone-100 text-stone-600";
  return <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${tone}`}>{score}% match</span>;
}

export function ProgressBar({ value, max, tone = "bg-mint" }) {
  const pct = Math.min(100, Math.round(((value || 0) / max) * 100));
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-stone-100">
      <div className={`h-full rounded-full ${tone} transition-all duration-700`} style={{ width: `${pct}%` }} />
    </div>
  );
}

export function CardSkeleton({ rows = 3 }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="card space-y-3 p-5">
          <div className="skeleton h-3 w-1/4" />
          <div className="skeleton h-4 w-2/3" />
          <div className="skeleton h-3 w-1/2" />
        </div>
      ))}
    </div>
  );
}

export function EmptyState({ icon: Icon, title, text, to, cta }) {
  return (
    <div className="card flex flex-col items-center px-6 py-14 text-center">
      {Icon && (
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-stone-100 text-stone-500">
          <Icon size={22} />
        </div>
      )}
      <p className="font-semibold">{title}</p>
      {text && <p className="mt-1 max-w-sm text-sm text-stone-500">{text}</p>}
      {to && <Link to={to} className="btn-primary mt-5">{cta}</Link>}
    </div>
  );
}

export function ErrorState({ message, onRetry }) {
  return (
    <div className="card flex flex-col items-center px-6 py-14 text-center">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-50 text-rose-500">
        <WifiOff size={22} />
      </div>
      <p className="font-semibold">Couldn't load this</p>
      <p className="mt-1 max-w-sm text-sm text-stone-500">{message}</p>
      {onRetry && (
        <button onClick={onRetry} className="btn-ghost mt-5">
          <RefreshCw size={15} /> Try again
        </button>
      )}
    </div>
  );
}
