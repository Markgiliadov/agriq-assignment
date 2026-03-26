import { useState } from "react";
import { alerts } from "../data/mockData";
import StatusBadge from "../components/StatusBadge";
import "./AlertsPage.css";

const SEVERITY_ORDER = { critical: 0, warning: 1, maintenance: 2 };

export default function AlertsPage() {
  const [acknowledged, setAcknowledged] = useState({});

  const sorted = [...alerts].sort(
    (a, b) => (SEVERITY_ORDER[a.severity] ?? 9) - (SEVERITY_ORDER[b.severity] ?? 9)
  );

  const criticalCount = alerts.filter((a) => a.severity === "critical").length;
  const warningCount = alerts.filter((a) => a.severity === "warning").length;
  const maintenanceCount = alerts.filter((a) => a.severity === "maintenance").length;

  const handleAck = (id) => {
    setAcknowledged((prev) => ({ ...prev, [id]: true }));
  };

  const formatTime = (iso) => {
    const d = new Date(iso);
    return d.toLocaleString("en-GB", {
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="alerts-page">
      <div className="ap-header">
        <div>
          <h1>Active Alerts</h1>
          <p className="ap-subtitle">
            {alerts.length} active alert{alerts.length !== 1 ? "s" : ""} across all piles
          </p>
        </div>
        <div className="ap-counts">
          {criticalCount > 0 && (
            <div className="ap-count critical">
              <span className="ap-count-num">{criticalCount}</span> Critical
            </div>
          )}
          {warningCount > 0 && (
            <div className="ap-count warning">
              <span className="ap-count-num">{warningCount}</span> Warning
            </div>
          )}
          {maintenanceCount > 0 && (
            <div className="ap-count maintenance">
              <span className="ap-count-num">{maintenanceCount}</span> Maintenance
            </div>
          )}
        </div>
      </div>

      <div className="ap-list">
        {sorted.map((alert, i) => (
          <div
            key={alert.id}
            className={`ap-card severity-${alert.severity} ${acknowledged[alert.id] ? "acked" : ""}`}
            style={{ animationDelay: `${i * 0.06}s` }}
          >
            {/* Severity strip */}
            <div className="ap-strip" />

            <div className="ap-content">
              {/* Top row */}
              <div className="ap-top">
                <div className="ap-top-left">
                  <StatusBadge status={alert.severity} />
                  <span className="ap-pile mono">{alert.pileName}</span>
                </div>
                <span className="ap-time">{formatTime(alert.createdAt)}</span>
              </div>

              {/* Sensor info */}
              <div className="ap-sensors">
                <div className="ap-sensor-detail">
                  <span className="ap-detail-label">Sensors</span>
                  <span className="ap-detail-value mono">
                    {alert.sensors.join(", ")}
                  </span>
                </div>
                <div className="ap-sensor-detail">
                  <span className="ap-detail-label">Layer</span>
                  <span className="ap-detail-value">{alert.layer}</span>
                </div>
                <div className="ap-sensor-detail">
                  <span className="ap-detail-label">Reading</span>
                  <span className={`ap-detail-value mono ${alert.severity === "critical" ? "crit" : "warn"}`}>
                    {alert.reading}
                  </span>
                </div>
              </div>

              {/* Description */}
              <p className="ap-desc">{alert.description}</p>

              {/* Action box */}
              <div className={`ap-action-box action-${alert.severity}`}>
                <div className="ap-action-header">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                  </svg>
                  What to do now
                </div>
                <p>{alert.action}</p>
              </div>

              {/* Acknowledge button */}
              <div className="ap-footer">
                {acknowledged[alert.id] ? (
                  <span className="ap-acked-label">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    Acknowledged
                  </span>
                ) : (
                  <button className="ap-ack-btn" onClick={() => handleAck(alert.id)}>
                    Acknowledge Alert
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
