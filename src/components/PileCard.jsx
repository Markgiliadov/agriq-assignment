import StatusBadge from "./StatusBadge";
import "./PileCard.css";

export default function PileCard({ pile, isSelected, onClick }) {
  return (
    <button
      className={`pile-card status-border-${pile.status} ${isSelected ? "selected" : ""}`}
      onClick={onClick}
    >
      <div className="pc-top">
        <div className="pc-name">{pile.name}</div>
        <StatusBadge status={pile.status} size="sm" />
      </div>

      <div className="pc-readings">
        <div className="pc-reading">
          <span className="pc-label">Avg Temp</span>
          <span className={`pc-value mono ${pile.avgTemp >= 45 ? "crit" : pile.avgTemp >= 30 ? "warn" : ""}`}>
            {pile.avgTemp}°C
          </span>
        </div>
        <div className="pc-reading">
          <span className="pc-label">Avg Moisture</span>
          <span className={`pc-value mono ${pile.avgMoisture > 17 ? "crit" : pile.avgMoisture >= 14 ? "warn" : ""}`}>
            {pile.avgMoisture}%
          </span>
        </div>
        <div className="pc-reading">
          <span className="pc-label">Grain</span>
          <span className="pc-value">{pile.grainType}</span>
        </div>
        <div className="pc-reading">
          <span className="pc-label">Weight</span>
          <span className="pc-value">{(pile.weight / 1000).toFixed(0)}K t</span>
        </div>
      </div>

      {pile.problemSummary && (
        <div className="pc-problem">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
            <line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" />
          </svg>
          <span>{pile.problemSummary}</span>
        </div>
      )}

      <div className="pc-footer">
        <span>{isSelected ? "Click to close" : "Click to view sensors"}</span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className={isSelected ? "rotated" : ""}>
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </div>
    </button>
  );
}
