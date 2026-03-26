import "./StatusBadge.css";

const labels = {
  ok: "OK",
  warning: "Warning",
  critical: "Critical",
  faulty: "Faulty",
  maintenance: "Maintenance",
};

export default function StatusBadge({ status, size = "md" }) {
  return (
    <span className={`status-badge status-${status} size-${size}`}>
      <span className="status-dot" />
      {labels[status] || status}
    </span>
  );
}
