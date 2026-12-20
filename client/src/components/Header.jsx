import { NavLink, Link, useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";
import { rupees } from "../constants.js";
import Logo from "./Logo.jsx";

const NAV = {
  student: [
    { to: "/gigs", label: "Find gigs" },
    { to: "/applications", label: "My applications" },
    { to: "/progress", label: "Progress" },
  ],
  employer: [
    { to: "/employer", label: "My gigs", end: true },
    { to: "/employer/post", label: "Post a gig" },
  ],
};

export default function Header() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const links = user ? NAV[user.role] : [];

  const signOut = () => {
    logout();
    navigate("/");
  };

  const linkClass = ({ isActive }) =>
    `whitespace-nowrap rounded-lg px-3 py-1.5 text-sm font-medium transition ${
      isActive ? "bg-stone-100 text-ink" : "text-stone-500 hover:text-ink"
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/70 bg-paper/85 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Logo to={user ? (user.role === "employer" ? "/employer" : "/gigs") : "/"} />

        {user ? (
          <nav className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.end} className={linkClass}>{l.label}</NavLink>
            ))}
          </nav>
        ) : (
          <nav className="hidden items-center gap-1 md:flex">
            <a href="/#how" className="rounded-lg px-3 py-1.5 text-sm font-medium text-stone-500 hover:text-ink">How it works</a>
            <a href="/#different" className="rounded-lg px-3 py-1.5 text-sm font-medium text-stone-500 hover:text-ink">Why st. Gigs</a>
            <a href="/#employers" className="rounded-lg px-3 py-1.5 text-sm font-medium text-stone-500 hover:text-ink">For brands</a>
          </nav>
        )}

        <div className="flex items-center gap-2">
          {user ? (
            <>
              {user.role === "student" && (
                <Link to="/progress" className="hidden rounded-lg bg-mint-soft px-2.5 py-1 text-xs font-semibold text-mint-dark sm:block">
                  {rupees(user.earnings)} earned
                </Link>
              )}
              <span className="hidden text-sm text-stone-500 sm:block">{user.role === "employer" ? user.company : user.name.split(" ")[0]}</span>
              <button onClick={signOut} className="rounded-lg p-2 text-stone-500 hover:bg-stone-100 hover:text-ink" title="Log out">
                <LogOut size={18} />
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="px-3 py-1.5 text-sm font-medium text-stone-600 hover:text-ink">Log in</Link>
              <Link to="/register" className="btn-primary py-2">Get started</Link>
            </>
          )}
        </div>
      </div>

      {/* Mobile nav */}
      {user && (
        <nav className="container-page flex gap-1 overflow-x-auto pb-2 md:hidden">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={linkClass}>{l.label}</NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}
