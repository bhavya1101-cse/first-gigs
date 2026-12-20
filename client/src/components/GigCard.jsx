import { Link } from "react-router-dom";
import { Clock, MapPin, Sparkles } from "lucide-react";
import { MatchPill, Verified } from "./ui.jsx";
import { rupees, daysLeft } from "../constants.js";

export default function GigCard({ gig, index = 0 }) {
  return (
    <Link
      to={`/gigs/${gig._id}`}
      className="card rise group block p-5 transition hover:-translate-y-0.5 hover:border-stone-300 hover:shadow-sm"
      style={{ animationDelay: `${index * 40}ms` }}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="flex items-center gap-1.5 text-xs font-medium text-stone-500">
            <span className="truncate">{gig.brand}</span>
            <Verified verified={gig.verified} />
          </div>
          <h3 className="mt-1 font-semibold leading-snug group-hover:underline">{gig.title}</h3>
        </div>
        <p className="shrink-0 text-lg font-bold">{rupees(gig.pay)}</p>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-stone-500">
        <span className="flex items-center gap-1"><Clock size={13} /> {gig.duration}</span>
        <span className="flex items-center gap-1"><MapPin size={13} /> {gig.location}</span>
        {gig.deadline && <span>{daysLeft(gig.deadline)}</span>}
      </div>

      <div className="mt-4 flex items-center justify-between gap-3 border-t border-stone-100 pt-3">
        {gig.match?.reasons?.[0] ? (
          <p className="flex min-w-0 items-center gap-1.5 text-xs text-stone-600">
            <Sparkles size={13} className="shrink-0 text-mint" />
            <span className="truncate">{gig.match.reasons[0]}</span>
          </p>
        ) : <span />}
        {gig.applied ? (
          <span className="shrink-0 rounded-full bg-stone-100 px-2.5 py-1 text-xs font-semibold text-stone-600">Applied</span>
        ) : (
          gig.match && <MatchPill score={gig.match.score} />
        )}
      </div>
    </Link>
  );
}
