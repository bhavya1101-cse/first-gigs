import { NavLink, Outlet, useNavigate } from "react-router-dom";

const APP_NAME = "AppName"; // rename tomorrow

export default function Layout() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const link = ({ isActive }) =>
    `block rounded-lg px-3 py-2 text-sm ${isActive ? "bg-slate-900 text-white" : "hover:bg-slate-100"}`;

  return (
    <div className="flex min-h-screen">
      <aside className="w-56 shrink-0 border-r border-slate-200 bg-white p-4">
        <h1 className="mb-6 text-lg font-semibold">{APP_NAME}</h1>
        <nav className="space-y-1">
          <NavLink to="/" end className={link}>
            Dashboard
          </NavLink>
        </nav>
      </aside>

      <div className="flex-1">
        <header className="flex items-center justify-end gap-4 border-b border-slate-200 bg-white px-6 py-3">
          <span className="text-sm text-slate-500">{user.name}</span>
          <button onClick={logout} className="text-sm text-slate-600 hover:text-slate-900">
            Logout
          </button>
        </header>
        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
