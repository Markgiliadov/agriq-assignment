import { useState } from "react";
import { piles, sensorsByPile, facility } from "../data/mockData";
import PileCard from "../components/PileCard";
import SensorGrid from "../components/SensorGrid";
import StatusBadge from "../components/StatusBadge";
import "./SitesPage.css";

export default function SitesPage() {
  const [selectedPileId, setSelectedPileId] = useState(null);

  const handleSelect = (id) => {
    setSelectedPileId(selectedPileId === id ? null : id);
  };

  const selectedPile = piles.find((p) => p.id === selectedPileId);

  // Summary counts
  const okCount = piles.filter((p) => p.status === "ok").length;
  const warnCount = piles.filter((p) => p.status === "warning").length;
  const critCount = piles.filter((p) => p.status === "critical").length;

  return (
    <div className="sites-page">
      {/* Header */}
      <div className="sp-header">
        <div>
          <h1>Storage Sites</h1>
          <p className="sp-subtitle">{facility.name} — {piles.length} piles monitored</p>
        </div>
        <div className="sp-summary">
          <div className="sp-stat">
            <span className="sp-stat-value sp-ok">{okCount}</span>
            <span className="sp-stat-label">OK</span>
          </div>
          <div className="sp-stat">
            <span className="sp-stat-value sp-warn">{warnCount}</span>
            <span className="sp-stat-label">Warning</span>
          </div>
          <div className="sp-stat">
            <span className="sp-stat-value sp-crit">{critCount}</span>
            <span className="sp-stat-label">Critical</span>
          </div>
        </div>
      </div>

      {/* Pile Cards */}
      <div className="sp-pile-grid">
        {piles.map((pile) => (
          <PileCard
            key={pile.id}
            pile={pile}
            isSelected={selectedPileId === pile.id}
            onClick={() => handleSelect(pile.id)}
          />
        ))}
      </div>

      {/* Sensor Detail Panel */}
      {selectedPile && (
        <div className="sp-sensor-panel">
          <SensorGrid
            sensors={sensorsByPile[selectedPile.id]}
            pileName={selectedPile.name}
          />
        </div>
      )}
    </div>
  );
}
