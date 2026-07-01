import { BarChart3, BriefcaseBusiness, LogOut, Radar, Search, Settings, Users } from "lucide-react";
import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../features/auth/AuthContext";
import { Button } from "./Button";

const navItems = [
  { to: "/dashboard", label: "Dashboard", icon: BarChart3 },
  { to: "/leads", label: "Leads", icon: BriefcaseBusiness },
  { to: "/search", label: "Buscar Leads", icon: Search },
  { to: "/jobs", label: "Jobs", icon: Radar },
  { to: "/users", label: "Usuarios", icon: Users, admin: true },
  { to: "/settings", label: "Configuracoes", icon: Settings }
];

export function AppShell() {
  const { user, logout } = useAuth();

  return (
    <div style={{ display: "grid", gridTemplateColumns: "248px 1fr", minHeight: "100vh" }}>
      <aside
        style={{
          background: "linear-gradient(180deg, var(--bg-sidebar), #05070d)",
          borderRight: "1px solid var(--border)",
          padding: 16,
          display: "flex",
          flexDirection: "column",
          gap: 22
        }}
      >
        <div style={{ padding: "8px 8px 18px", borderBottom: "1px solid #101a32" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: 9,
                background: "linear-gradient(135deg, var(--blue), var(--blue-electric))",
                boxShadow: "0 0 26px rgba(56,189,248,.32)"
              }}
            />
            <div>
              <div style={{ fontWeight: 900 }}>Prospect</div>
              <div style={{ color: "var(--text-muted)", fontSize: 10, letterSpacing: 1.6 }}>
                LEAD ENGINE
              </div>
            </div>
          </div>
        </div>

        <nav style={{ display: "grid", gap: 7 }}>
          {navItems
            .filter((item) => !item.admin || user?.role === "admin")
            .map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                style={({ isActive }) => ({
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "11px 12px",
                  borderRadius: 8,
                  color: isActive ? "var(--text)" : "var(--text-muted)",
                  background: isActive ? "rgba(29,78,216,.24)" : "transparent",
                  border: isActive ? "1px solid rgba(56,189,248,.34)" : "1px solid transparent",
                  fontSize: 13,
                  fontWeight: isActive ? 800 : 600
                })}
              >
                <item.icon size={16} />
                {item.label}
              </NavLink>
            ))}
        </nav>

        <div style={{ marginTop: "auto", border: "1px solid var(--border)", borderRadius: 10, padding: 12 }}>
          <div style={{ fontSize: 12, fontWeight: 800 }}>{user?.name}</div>
          <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 3 }}>{user?.email}</div>
          <div style={{ fontSize: 11, color: "var(--blue-electric)", marginTop: 6 }}>{user?.role}</div>
          <Button variant="ghost" style={{ marginTop: 12, width: "100%" }} onClick={logout}>
            <LogOut size={14} /> Sair
          </Button>
        </div>
      </aside>

      <main style={{ padding: 28, minWidth: 0 }}>
        <Outlet />
      </main>
    </div>
  );
}
