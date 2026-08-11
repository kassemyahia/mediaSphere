import {
  Activity,
  Clapperboard,
  Gamepad2,
  Home,
  Library,
  List,
  Menu,
  Search,
  Settings,
  Star,
  User,
} from "lucide-react";
import { NavLink, Outlet } from "react-router-dom";
const nav = [
  ["/", Home, "Home"],
  ["/profile/omar", User, "Profile"],
  ["/activity", Activity, "Activity"],
  ["/library", Library, "Library"],
  ["/library/games", Gamepad2, "Games"],
  ["/library/movies", Clapperboard, "Movies"],
  ["/lists", List, "Lists"],
  ["/search", Search, "Discover"],
  ["/settings", Settings, "Settings"],
] as const;
export function Layout() {
  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <span>◆</span> MediaSphere
        </div>
        <nav>
          {nav.map(([to, I, label], i) => (
            <NavLink
              end={to === "/"}
              key={to}
              to={to}
              className={({ isActive }) =>
                `${isActive ? "active " : ""}${i > 3 && i < 7 ? "sub" : ""}`
              }
            >
              <I /> {label}
            </NavLink>
          ))}
        </nav>
        <div className="user-mini">
          <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&q=80" />
          <div>
            <b>Omar</b>
            <small>View Profile</small>
          </div>
          <Menu />
        </div>
      </aside>
      <main>
        <Outlet />
      </main>
      <nav className="bottom-nav">
        {nav.slice(0, 5).map(([to, I, label]) => (
          <NavLink end={to === "/"} key={to} to={to}>
            <I />
            <small>{label}</small>
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
