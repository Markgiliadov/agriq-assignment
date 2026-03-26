import { NavLink, Outlet } from "react-router-dom";
import { alerts } from "../data/mockData";
import "./Layout.css";

export default function Layout() {
  const criticalCount = alerts.filter((a) => a.severity === "critical").length;
  const totalAlerts = alerts.filter((a) => !a.acknowledged).length;

  return (
    <div className="layout">
      <header className="topbar">
        <div className="topbar-left">
          <div className="logo">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <rect width="28" height="28" rx="6" fill="#22C55E" />
              <path d="M8 20V12a6 6 0 0 1 12 0v8" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="14" cy="11" r="2" fill="#fff" />
            </svg>
            <span className="logo-text">agriQ</span>
          </div>
          <span className="facility-name">Emek Hefer Industrial Park</span>
        </div>

        <nav className="topbar-nav">
          <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="7" height="7" rx="1" />
              <rect x="14" y="3" width="7" height="7" rx="1" />
              <rect x="3" y="14" width="7" height="7" rx="1" />
              <rect x="14" y="14" width="7" height="7" rx="1" />
            </svg>
            Sites
          </NavLink>
          <NavLink to="/alerts" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
            Alerts
            {totalAlerts > 0 && (
              <span className={`alert-badge ${criticalCount > 0 ? "critical" : "warning"}`}>
                {totalAlerts}
              </span>
            )}
          </NavLink>
        </nav>

        <div className="topbar-right">
          <div className="last-reading">
            <span className="label">Last reading</span>
            <span className="value">Today, 06:00</span>
          </div>
        </div>
      </header>

      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}
