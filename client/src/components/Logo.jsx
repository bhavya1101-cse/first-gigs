import { Link } from "react-router-dom";

export default function Logo({ to = "/" }) {
  return (
    <Link to={to} className="flex items-center gap-1.5 text-lg font-extrabold tracking-tight">
      <span>st.</span>
      <span className="font-semibold text-stone-500">gigs</span>
      <span className="h-2 w-2 rounded-full bg-mint" />
    </Link>
  );
}
