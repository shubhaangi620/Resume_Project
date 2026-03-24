import React, { useState, useEffect } from "react";
import { Outlet, Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import useStore from "../store/useStore";
import {
  LayoutDashboard, FileText, Briefcase, Hammer, Map, Mic2,
  Settings, LogOut, Bell, Search, Sun, Moon, Menu, X, ChevronRight, Zap
} from "lucide-react";

const MotionLink = motion(Link);

const NAV_ITEMS = [
  { to: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { to: "/analysis", icon: FileText, label: "Analysis" },
  { to: "/jobs", icon: Briefcase, label: "Jobs" },
  { to: "/builder", icon: Hammer, label: "Resume Builder" },
  { to: "/roadmap", icon: Map, label: "Roadmap" },
  { to: "/interview", icon: Mic2, label: "Interview Prep" },
];

export default function AppLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, theme, toggleTheme, logout, activities } = useStore();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchVal, setSearchVal] = useState("");
  const [showNotifs, setShowNotifs] = useState(false);
  const [isMobile, setIsMobile] = useState(() => window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully");
    navigate("/login");
  };

  const isActive = (path) => {
    if (path === "/dashboard") return location.pathname === path;
    if (path === "/analysis") return location.pathname === "/analysis" || location.pathname.startsWith("/analysis/");
    if (path === "/builder") return location.pathname === "/builder" || location.pathname.startsWith("/builder/");
    return location.pathname.startsWith(path);
  };

  const initials = user?.name
    ? user.name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2)
    : "AC";

  const sidebarWidth = collapsed ? 68 : 240;

  const NavLink = ({ to, icon: Icon, label }) => {
    const active = isActive(to);
    return (
      <MotionLink to={to} onClick={() => setMobileOpen(false)}
        whileHover={{ x: active ? 0 : 4, transition: { type: "spring", stiffness: 500, damping: 25 } }}
        whileTap={{ scale: 0.97 }}
        style={{
          display: "flex", alignItems: "center", gap: 12,
          padding: collapsed ? "10px 14px" : "10px 12px",
          borderRadius: 10, textDecoration: "none",
          background: active ? "rgba(59,130,246,0.15)" : "transparent",
          color: active ? "#3b82f6" : "var(--text-secondary)",
          fontWeight: active ? 600 : 400, fontSize: 14,
          transition: "background 0.15s, color 0.15s", whiteSpace: "nowrap", overflow: "hidden",
          borderLeft: active ? "2px solid #3b82f6" : "2px solid transparent",
          marginBottom: 2,
        }}
      >
        <Icon size={18} style={{ flexShrink: 0 }} />
        {!collapsed && <span style={{ flex: 1 }}>{label}</span>}
        {active && !collapsed && <ChevronRight size={14} />}
      </MotionLink>
    );
  };

  const SidebarInner = ({ isMobile }) => (
    <>
      <div style={{
        display: "flex", alignItems: "center",
        padding: (collapsed && !isMobile) ? "20px 14px" : "20px 20px",
        gap: 10, borderBottom: "1px solid var(--border)", height: 64, flexShrink: 0,
      }}>
        <div style={{
          width: 34, height: 34, borderRadius: 10, flexShrink: 0,
          background: "linear-gradient(135deg,#3b82f6,#6366f1)",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <Zap size={16} color="white" />
        </div>
        {(!collapsed || isMobile) && (
          <span style={{ fontWeight: 800, fontSize: 17, color: "var(--text-primary)", whiteSpace: "nowrap" }}>
            Resume<span style={{ color: "#3b82f6" }}>AI</span>
          </span>
        )}
        {isMobile && (
          <button onClick={() => setMobileOpen(false)} style={{ marginLeft: "auto", background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)" }}>
            <X size={18} />
          </button>
        )}
      </div>

      <nav style={{ flex: 1, padding: "12px 8px", display: "flex", flexDirection: "column" }} aria-label="Main navigation">
        {NAV_ITEMS.map(item => <NavLink key={item.to} {...item} />)}
      </nav>

      <div style={{ padding: "8px 8px 16px", borderTop: "1px solid var(--border)" }}>
        <Link to="/settings" onClick={() => setMobileOpen(false)}
          style={{
            display: "flex", alignItems: "center", gap: 12,
            padding: (collapsed && !isMobile) ? "9px 14px" : "9px 12px",
            borderRadius: 10, textDecoration: "none", marginBottom: 2,
            background: isActive("/settings") ? "rgba(59,130,246,0.15)" : "transparent",
            color: isActive("/settings") ? "#3b82f6" : "var(--text-secondary)", fontSize: 14, whiteSpace: "nowrap",
            borderLeft: isActive("/settings") ? "2px solid #3b82f6" : "2px solid transparent",
          }}
        >
          <Settings size={18} style={{ flexShrink: 0 }} />
          {(!collapsed || isMobile) && <span>Settings</span>}
        </Link>
        {isMobile && (
          <button onClick={toggleTheme}
            style={{
              display: "flex", alignItems: "center", gap: 12,
              padding: "9px 12px", borderRadius: 10, border: "none", cursor: "pointer",
              background: "transparent", color: "var(--text-secondary)",
              fontSize: 14, width: "100%", whiteSpace: "nowrap", marginBottom: 2,
            }}
          >
            {theme === "dark" ? <Sun size={18} style={{ flexShrink: 0 }} /> : <Moon size={18} style={{ flexShrink: 0 }} />}
            <span>{theme === "dark" ? "Light Mode" : "Dark Mode"}</span>
          </button>
        )}
        <button onClick={handleLogout}
          style={{
            display: "flex", alignItems: "center", gap: 12,
            padding: (collapsed && !isMobile) ? "9px 14px" : "9px 12px",
            borderRadius: 10, border: "none", cursor: "pointer",
            background: "transparent", color: "var(--text-secondary)",
            fontSize: 14, width: "100%", whiteSpace: "nowrap", marginBottom: 8,
          }}
        >
          <LogOut size={18} style={{ flexShrink: 0 }} />
          {(!collapsed || isMobile) && <span>Logout</span>}
        </button>
        {(!collapsed || isMobile) && (
          <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 12px", marginTop: 4, borderTop: "1px solid var(--border)" }}>
            <div style={{ width: 32, height: 32, borderRadius: "50%", background: "linear-gradient(135deg,#3b82f6,#6366f1)", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 700, fontSize: 12, flexShrink: 0, overflow: "hidden" }}>
              {user?.avatar ? <img src={user.avatar} style={{ width: 32, height: 32, borderRadius: "50%", objectFit: "cover" }} alt="" /> : initials}
            </div>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontWeight: 600, fontSize: 13, color: "var(--text-primary)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{user?.name || "Alex Chen"}</div>
              <div style={{ fontSize: 11, color: "#3b82f6" }}>{user?.plan || "Pro"} Member</div>
            </div>
          </div>
        )}
      </div>
    </>
  );

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "var(--bg-primary)" }}>
      {/* Desktop Sidebar - hidden on mobile via className */}
      <aside className="desktop-sidebar" style={{
        width: sidebarWidth, minWidth: sidebarWidth,
        background: "var(--bg-sidebar)", borderRight: "1px solid var(--border)",
        display: "flex", flexDirection: "column",
        position: "fixed", left: 0, top: 0, bottom: 0,
        zIndex: 50, transition: "width 0.25s ease", overflow: "hidden",
      }}>
        <SidebarInner isMobile={false} />
        <button
          onClick={() => setCollapsed(c => !c)}
          style={{
            position: "absolute", right: -12, top: 94,
            width: 24, height: 24, borderRadius: "50%",
            background: "var(--bg-topbar)", border: "1px solid var(--border)",
            display: "flex", alignItems: "center", justifyContent: "center",
            cursor: "pointer", color: "var(--text-muted)", zIndex: 10,
          }}
        >
          <ChevronRight size={12} style={{ transform: collapsed ? "none" : "rotate(180deg)", transition: "transform 0.25s" }} />
        </button>
      </aside>

      {/* Mobile overlay + sidebar */}
      {mobileOpen && <div onClick={() => setMobileOpen(false)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 60 }} />}
      <AnimatePresence>
        {mobileOpen && (
          <motion.aside
            initial={{ x: -240 }} animate={{ x: 0 }} exit={{ x: -240 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            style={{ width: 240, background: "var(--bg-sidebar)", position: "fixed", left: 0, top: 0, bottom: 0, zIndex: 70, display: "flex", flexDirection: "column", borderRight: "1px solid var(--border)" }}
          >
            <SidebarInner isMobile={true} />
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main */}
      <div style={{ flex: 1, marginLeft: isMobile ? 0 : sidebarWidth, minHeight: "100vh", display: "flex", flexDirection: "column", transition: "margin-left 0.25s ease" }} role="region" aria-label="Main content">
        {/* Topbar */}
        <header style={{
          height: 64, background: "var(--bg-topbar)",
          borderBottom: "1px solid var(--border)",
          display: "flex", alignItems: "center",
          padding: "0 20px", gap: 12,
          position: "sticky", top: 0, zIndex: 40,
        }}>
          <button className="show-on-mobile" onClick={() => setMobileOpen(true)} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)", flexShrink: 0 }}>
            <Menu size={20} />
          </button>

          <div className="hide-on-mobile" style={{ flex: 1, maxWidth: 380, position: "relative" }}>
            <Search size={14} style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)", pointerEvents: "none" }} />
            <input
              value={searchVal}
              onChange={e => setSearchVal(e.target.value)}
              placeholder="Search jobs, resumes, skills..."
              style={{
                width: "100%", padding: "7px 12px 7px 32px",
                background: "var(--bg-card)", border: "1px solid var(--border)",
                borderRadius: 10, fontSize: 13, color: "var(--text-primary)", outline: "none",
              }}
              onFocus={e => e.target.style.borderColor = "#3b82f6"}
              onBlur={e => e.target.style.borderColor = "var(--border)"}
            />
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 8, marginLeft: "auto" }}>
            <button onClick={toggleTheme}
              style={{ width: 36, height: 36, borderRadius: 10, background: "var(--bg-card)", border: "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "var(--text-secondary)" }}>
              {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
            </button>

            <div style={{ position: "relative" }}>
              <button onClick={() => setShowNotifs(s => !s)}
                style={{ width: 36, height: 36, borderRadius: 10, background: "var(--bg-card)", border: "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "var(--text-secondary)", position: "relative" }}>
                <Bell size={15} />
                <span style={{ position: "absolute", top: 7, right: 7, width: 7, height: 7, background: "#3b82f6", borderRadius: "50%", border: "1.5px solid var(--bg-topbar)" }} />
              </button>
              <AnimatePresence>
                {showNotifs && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                    style={{ position: "absolute", right: 0, top: 44, width: "min(320px, calc(100vw - 24px))", background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 14, boxShadow: "var(--shadow-lg)", zIndex: 100, overflow: "hidden" }}
                  >
                    <div style={{ padding: "12px 16px", borderBottom: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontWeight: 600, fontSize: 14, color: "var(--text-primary)" }}>Notifications</span>
                      <button onClick={() => setShowNotifs(false)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 12, color: "#3b82f6", padding: 0 }}>Mark all read</button>
                    </div>
                    {(activities || []).slice(0, 5).map((a, i) => (
                      <div key={i} style={{ padding: "10px 16px", borderBottom: "1px solid var(--border)", display: "flex", gap: 10 }}>
                        <div style={{ width: 7, height: 7, borderRadius: "50%", background: a.type === "match" ? "#10b981" : a.type === "achievement" ? "#f59e0b" : "#3b82f6", marginTop: 5, flexShrink: 0 }} />
                        <div>
                          <div style={{ fontSize: 13, color: "var(--text-primary)", lineHeight: 1.4 }}>{a.text}</div>
                          <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 2 }}>{a.time}</div>
                        </div>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link to="/settings" style={{ display: "flex", alignItems: "center", gap: 8, textDecoration: "none" }}>
              <div style={{ width: 34, height: 34, borderRadius: "50%", background: "linear-gradient(135deg,#3b82f6,#6366f1)", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 700, fontSize: 13, overflow: "hidden", flexShrink: 0 }}>
                {user?.avatar ? <img src={user.avatar} style={{ width: 34, height: 34, objectFit: "cover" }} alt="" /> : initials}
              </div>
              <div className="hide-on-mobile">
                <div style={{ fontSize: 13, fontWeight: 600, color: "var(--text-primary)", lineHeight: 1.2, whiteSpace: "nowrap" }}>{user?.name || "Alex Chen"}</div>
                <div style={{ fontSize: 11, color: "var(--text-muted)", whiteSpace: "nowrap" }}>{user?.plan || "Pro"} Member</div>
              </div>
            </Link>
          </div>
        </header>

        <main style={{ flex: 1, paddingBottom: isMobile ? 68 : 0 }}>
          <Outlet />
        </main>
      </div>

      {showNotifs && <div onClick={() => setShowNotifs(false)} style={{ position: "fixed", inset: 0, zIndex: 90 }} />}

      {/* Mobile Bottom Navigation */}
      <nav className="mobile-bottom-nav" aria-label="Mobile navigation">
        {NAV_ITEMS.slice(0, 5).map(({ to, icon: Icon, label }) => {
          const active = isActive(to);
          return (
            <Link key={to} to={to} style={{
              flex: 1, display: "flex", flexDirection: "column", alignItems: "center",
              gap: 3, padding: "4px 0", textDecoration: "none",
              color: active ? "#3b82f6" : "var(--text-muted)",
              fontSize: 10, fontWeight: active ? 600 : 400,
              borderTop: active ? "2px solid #3b82f6" : "2px solid transparent",
              transition: "color 0.15s",
            }}>
              <Icon size={20} />
              <span>{label}</span>
            </Link>
          );
        })}
        <Link to="/settings" style={{
          flex: 1, display: "flex", flexDirection: "column", alignItems: "center",
          gap: 3, padding: "4px 0", textDecoration: "none",
          color: isActive("/settings") ? "#3b82f6" : "var(--text-muted)",
          fontSize: 10, fontWeight: isActive("/settings") ? 600 : 400,
          borderTop: isActive("/settings") ? "2px solid #3b82f6" : "2px solid transparent",
          transition: "color 0.15s",
        }}>
          <Settings size={20} />
          <span>Settings</span>
        </Link>
      </nav>
    </div>
  );
}
