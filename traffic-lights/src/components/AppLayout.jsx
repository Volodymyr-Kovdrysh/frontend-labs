import { NavLink, Outlet } from "react-router";

const links = [
  { to: "/", label: "Головна" },
  { to: "/traffic-light", label: "Світлофор" },
  { to: "/stats", label: "Статистика" },
];

export default function AppLayout() {
  return (
    <div className="min-h-dvh bg-base-200 text-base-content">
      <header className="border-b border-base-300 bg-base-100">
        <div className="navbar mx-auto max-w-6xl flex-wrap gap-x-8 gap-y-2 px-4 sm:px-8">
          <NavLink to="/" className="py-2 text-lg font-bold">Світлофор</NavLink>
          <nav aria-label="Основна навігація" className="flex flex-wrap gap-1">
            {links.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end
                className={({ isActive }) =>
                  `btn btn-sm ${isActive ? "btn-primary" : "btn-ghost"}`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-8 sm:py-12">
        <Outlet />
      </main>
    </div>
  );
}
